#!/usr/bin/env python3
"""
web-api.py v5 — service d'aide pour tracker-autovisit (127.0.0.1:8099, exposé via Nginx, LAN).
Flux "tester puis confirmer" : un test écrit le fichier (avec sauvegarde) mais ne l'affiche pas ;
seul /confirm le valide (régénère status.json). /cancel nettoie (rien enregistré).

  GET  /sites              liste détaillée
  GET  /site?slug=xxx      un site (mot de passe masqué)
  GET  /settings           réglages dashboard (nom, url, accent, dark, cron, favicon)
  POST /test    {site, original_slug?}          -> écrit (backup si existant), teste
  POST /confirm {slug, original_slug?}          -> valide (renomme si besoin) + régénère
  POST /cancel  {slug, original_slug?, created} -> supprime (si créé) ou restaure le backup
  POST /delete  {slug}                          -> supprime + régénère
  POST /toggle  {slug}                          -> bascule enabled + régénère
  POST /settings {name,url,accent,dark,cron_hours} -> écrit settings.json (+ maj cron)
  POST /favicon  {data}                         -> écrit favicon.png (+ .ico si Pillow)
"""
import base64, hmac, json, os, re, shutil, subprocess, sys, threading, glob, io
from urllib.parse import urlparse, parse_qs
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BASE = "/opt/tracker-autovisit"
SITES_DIR = os.path.join(BASE, "data", "sites.d")
BAK_DIR = os.path.join(BASE, "data", ".sitebak")
STATUS = os.path.join(BASE, "data", "status.json")
HISTORY_DB = os.path.join(BASE, "data", "history.db")   # v161 : ecrit par autovisit.py (stat_snapshots)
HIST_FIELDS = ("upload", "download", "ratio", "bonus", "seeding", "rang", "class", "bufferBytes")
# v164 : un echec « site injoignable » (reseau, delai, 5xx, 429/403, DNS, Cloudflare) se distingue d'un echec
# de connexion au compte ou de lecture. Memes motifs que is_retryable_error() d'autovisit.py, plus les erreurs
# reseau de Playwright (net::ERR_…) et Cloudflare / FlareSolverr. Garder en phase avec mlDown() (addsite.js).
DOWN_RE = re.compile(r"\bhttp\s+(5\d\d|429|403)\b|timeout|timed out|connection (refused|reset|aborted)|max retries exceeded"
                     r"|name or service not known|temporary failure in name resolution|net::err_|cloudflare|flaresolverr", re.I)
SCRIPT = os.path.join(BASE, "autovisit.py")
COLLECT_LOCK = os.path.join(BASE, "data", ".collecte.lock")   # v226 : une visite a la fois, service ET collecte planifiee
CRON_FLOCK = "flock -w 7200 " + COLLECT_LOCK + " "            # prefixe de la ligne du crontab
ALERTS_LOCK = os.path.join(BASE, "data", ".alertes.lock")     # v226 : ecriture de alerts.json
ALERTS_RUN_LOCK = os.path.join(BASE, "data", ".alertes-envoi.lock")   # v226 : une evaluation des alertes a la fois
WEBAPI = os.path.join(BASE, "web-api.py")
HOST, PORT = "127.0.0.1", 8099

WEBROOT = os.environ.get("MAL_WEBROOT", "/var/www/autovisit")
ICONDIR = os.path.join(WEBROOT, "icones")
LOGODIR = os.path.join(WEBROOT, ".logos")
SETTINGS = os.path.join(BASE, "data", "settings.json")
ALERTS_FILE = os.path.join(BASE, "data", "alerts.json")
LOGFILE = os.path.join(BASE, "data", "logs", "cron.log")
DEFAULTS = {"name": "MALINOIS", "url": "", "accent": "#e0892b",
            "dark": False, "cron_hours": 24, "favicon": False, "css": "", "cron": {},
            "api_key": "", "ui": {}}
UI_MAX = 524288   # v218 : 512 Ko (64 Ko ne suffisait plus : pages, mise en page de chaque site, notifications lues)

# --- HTTPS / TLS ---
CT_IP    = os.environ.get("MAL_CT_IP", "127.0.0.1")
LAN_CIDR = os.environ.get("MAL_LAN_CIDR", "127.0.0.0/8")
# v227 : valeurs ecrites telles quelles dans la configuration nginx : une valeur invalide ne doit rien y injecter
try:
    # v232 : plusieurs plages possibles (espaces ou virgules), chacune verifiee ; elles deviennent « allow a; allow b »
    # dans la configuration nginx (image Docker : les reseaux prives par defaut)
    import ipaddress as _ipa
    _nets = [str(_ipa.ip_network(x, strict=False)) for x in re.split(r"[\s,;]+", LAN_CIDR.strip()) if x]
    LAN_CIDR = "; allow ".join(_nets) if _nets else "127.0.0.0/8"
except Exception:
    LAN_CIDR = "127.0.0.0/8"
if not re.match(r"^[A-Za-z0-9.:-]{1,253}$", CT_IP or ""):
    CT_IP = "127.0.0.1"
NGINX_SITE = "/etc/nginx/sites-available/autovisit"
TLS_DIR   = os.path.join(BASE, "data", "tls")
TLS_CERT  = os.path.join(TLS_DIR, "cert.pem")
TLS_KEY   = os.path.join(TLS_DIR, "key.pem")
TLS_STATE = os.path.join(BASE, "data", "tls.json")

AUTH = os.path.join(BASE, "data", "auth.json")
COOKIE = "av_session"
TTL_REMEMBER = 30 * 24 * 3600   # « se souvenir » : 30 jours
TTL_SESSION = 12 * 3600         # sinon : 12 h (et cookie de session)
PENDING_2FA = {}   # token -> secret en cours d'activation


class LockBusy(Exception):
    pass


import contextlib as _ctxl


@_ctxl.contextmanager
def _flock(path, timeout):
    """v226 : verrou de fichier (fcntl) partage entre processus (service, collecte planifiee, --check-alerts).
    Attend au plus `timeout` secondes, puis LockBusy."""
    import fcntl, time as _tm
    os.makedirs(os.path.dirname(path), exist_ok=True)
    f = open(path, "a")
    t0 = _tm.time()
    try:
        while True:
            try:
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except (BlockingIOError, PermissionError):
                if _tm.time() - t0 >= timeout:
                    raise LockBusy(path)
                _tm.sleep(0.5)
        yield
    finally:
        try:
            fcntl.flock(f, fcntl.LOCK_UN)
        except Exception:
            pass
        f.close()


def atomic_write_text(path, text, mode=0o600):
    """v226 : ecriture sure : fichier temporaire unique dans le meme dossier, fsync, droits, puis remplacement atomique.
    Un lecteur (collecte, autre requete) ne voit jamais un fichier a moitie ecrit, et une coupure laisse l'ancien."""
    import tempfile
    d = os.path.dirname(path) or "."
    os.makedirs(d, exist_ok=True)
    fd, tmp = tempfile.mkstemp(prefix="." + os.path.basename(path) + ".", suffix=".tmp", dir=d)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
        os.chmod(tmp, mode)
        os.replace(tmp, path)
    except Exception:
        try:
            os.remove(tmp)
        except Exception:
            pass
        raise


def atomic_write_bytes(path, data, mode=0o644):
    """v227 : comme atomic_write_text, pour une image du dossier web (il appartient a www-data : un lien symbolique
    pose la ne doit pas faire ecrire root ailleurs ; os.replace remplace le lien, il ne le suit pas)."""
    import tempfile
    d = os.path.dirname(path) or "."
    os.makedirs(d, exist_ok=True)
    fd, tmp = tempfile.mkstemp(prefix="." + os.path.basename(path) + ".", suffix=".tmp", dir=d)
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)
        os.chmod(tmp, mode)
        os.replace(tmp, path)
    except Exception:
        try:
            os.remove(tmp)
        except Exception:
            pass
        raise


def _pil_bytes(im, fmt, **kw):
    import io as _io
    b = _io.BytesIO(); im.save(b, fmt, **kw); return b.getvalue()


def atomic_write_json(path, obj, mode=0o600, indent=None):
    atomic_write_text(path, json.dumps(obj, ensure_ascii=False, indent=indent), mode)


def load_auth():
    """v225 : absent = pas encore configure ({}). Present mais illisible (ecriture interrompue, disque plein) :
    {"_broken": True} -> le tableau de bord reste FERME (aucune connexion possible) au lieu de s'ouvrir sans mot
    de passe ; secours documente : supprimer data/auth.json puis redemarrer le service."""
    try:
        with open(AUTH, encoding="utf-8") as f:
            d = json.load(f)
        return d if isinstance(d, dict) else {"_broken": True}
    except FileNotFoundError:
        return {}
    except Exception:
        return {"_broken": True}


def save_auth(a):
    """v225 : ecriture sure (fichier temporaire, fsync, remplacement atomique) ; jamais par-dessus un fichier illisible."""
    import tempfile
    if a.get("_broken"):
        raise RuntimeError("data/auth.json illisible : rien n'est ecrit (secours : le supprimer puis redemarrer le service)")
    fd, tmp = tempfile.mkstemp(prefix=".auth.", dir=os.path.dirname(AUTH))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(a, f)
            f.flush()
            os.fsync(f.fileno())
        os.chmod(tmp, 0o600)
        os.replace(tmp, AUTH)
    except Exception:
        try:
            os.remove(tmp)
        except Exception:
            pass
        raise


def is_configured():
    a = load_auth()
    return bool(a.get("pwd_hash") or a.get("_broken"))


def _hash(pw, salt):
    import hashlib
    return hashlib.pbkdf2_hmac("sha256", (pw or "").encode(), bytes.fromhex(salt), 120000).hex()


def set_password(new):
    import secrets
    a = load_auth()
    salt = secrets.token_hex(16)
    a["pwd_salt"] = salt
    a["pwd_hash"] = _hash(new, salt)
    a["server_secret"] = secrets.token_hex(32)   # rotation -> invalide toutes les sessions existantes
    save_auth(a)


# --- Anti-bruteforce : throttle global du login ---
LOGIN_MAX_FAILS = 5
LOGIN_WINDOW = 300
_login_fails = {}   # v202 : par adresse (X-Real-IP pose par nginx), plus un plafond global
_login_lock = threading.Lock()
LOGIN_GLOBAL_MAX = 30

def _login_prune(now):
    for k in list(_login_fails):
        _login_fails[k] = [t for t in _login_fails[k] if now - t < LOGIN_WINDOW]
        if not _login_fails[k]:
            del _login_fails[k]

def login_blocked(ip=""):
    import time
    with _login_lock:
        _login_prune(time.time())
        mine = len(_login_fails.get(ip, []))
        # v227 : le plafond global ne bloque que les adresses qui ont deja echoue : un autre poste du reseau local
        # ne peut plus empecher le proprietaire de se connecter en multipliant les essais
        return mine >= LOGIN_MAX_FAILS or (mine > 0 and sum(len(v) for v in _login_fails.values()) >= LOGIN_GLOBAL_MAX)

def login_record_fail(ip=""):
    import time
    with _login_lock:
        _login_fails.setdefault(ip, []).append(time.time())

def login_reset(ip=""):
    with _login_lock:
        _login_fails.pop(ip, None)


def check_password(pw):
    import hmac
    a = load_auth()
    if not a.get("pwd_hash"):
        return False
    return hmac.compare_digest(_hash(pw, a.get("pwd_salt", "")), a["pwd_hash"])


def check_totp(code):
    a = load_auth()
    sec = a.get("totp_secret")
    if not (a.get("twofa") and sec):
        return True  # 2FA non activé -> rien à vérifier
    try:
        import pyotp
        return pyotp.TOTP(sec).verify((code or "").strip(), valid_window=1)
    except Exception:
        return False


def _server_secret():
    import secrets
    a = load_auth()
    if a.get("_broken"):
        return "illisible-" + secrets.token_hex(16)   # v225 : aucune session ne se valide, rien n'est ecrit
    s = a.get("server_secret")
    if not s:
        s = secrets.token_hex(32)
        a["server_secret"] = s
        save_auth(a)
    return s


def new_session(ttl=TTL_REMEMBER):
    """Jeton signé sans état (survit à un redémarrage du service)."""
    import hmac, hashlib, time
    exp = int(time.time()) + int(ttl)
    sig = hmac.new(_server_secret().encode(), str(exp).encode(), hashlib.sha256).hexdigest()
    return "%d.%s" % (exp, sig)


def valid_session(tok):
    import hmac, hashlib, time
    if not tok or "." not in tok:
        return False
    exp_s, _, sig = tok.partition(".")
    try:
        exp = int(exp_s)
    except ValueError:
        return False
    if exp < time.time():
        return False
    good = hmac.new(_server_secret().encode(), exp_s.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(good, sig)


def cookie_token(handler):
    raw = handler.headers.get("Cookie", "") or ""
    for part in raw.split(";"):
        if "=" in part:
            k, v = part.strip().split("=", 1)
            if k == COOKIE:
                return v
    return ""


def read_settings():
    s = dict(DEFAULTS)
    try:
        s.update(json.load(open(SETTINGS, encoding="utf-8")))
    except Exception:
        pass
    return s


def public_settings(s):
    """v159 : reglages tels que renvoyes au navigateur. La cle API (addon Panda) n'en sort
    jamais : seulement un indicateur. Le navigateur ne la renvoie pas a l'enregistrement
    (write_settings ne touche qu'aux cles presentes dans la requete)."""
    out = dict(s)
    out["api_key_set"] = bool((out.pop("api_key", "") or "").strip())
    return out


def write_settings(s):
    if "ui" in s and s["ui"] is not None:
        if not isinstance(s["ui"], dict):
            raise ValueError("ui : objet attendu")
        if len(json.dumps(s["ui"], ensure_ascii=False)) > UI_MAX:
            raise ValueError("ui : configuration trop volumineuse")
    cur = read_settings()
    for k in DEFAULTS:
        if k in s and s[k] is not None:
            cur[k] = s[k]
    atomic_write_json(SETTINGS, cur, 0o600, indent=2)   # v201 : 0600 (la cle d'API y est) ; v226 : fichier temporaire unique
    return cur


def _write_cron(line):
    """Remplace la ligne autovisit du crontab (sans toucher au reste). line='' => supprime."""
    # v226 : un crontab illisible n'est jamais remplace (seul « pas de crontab » vaut vide) ; seule la ligne de la
    # collecte (autovisit.py --json-output, hors commentaire) est remplacee ; commentaires, lignes vides et autres
    # lignes de l'utilisateur sont gardes tels quels
    try:
        cur = subprocess.run(["crontab", "-l"], capture_output=True, text=True)
    except Exception:
        return False
    if cur.returncode == 0:
        existing = cur.stdout or ""
    elif "no crontab" in (cur.stderr or "").lower():
        existing = ""
    else:
        return False
    def _ours(l):
        t = l.strip()
        return bool(t) and not t.startswith("#") and "autovisit.py" in t and "--json-output" in t
    kept = [l for l in existing.splitlines() if not _ours(l)]
    while kept and not kept[-1].strip():
        kept.pop()
    if line:
        kept.append(line)
    payload = ("\n".join(kept) + "\n").encode("utf-8") if kept else b""
    try:
        p = subprocess.run(["crontab", "-"], input=payload, capture_output=True)
        return p.returncode == 0
    except Exception:
        return False


def update_cron(hours):
    """Planifie autovisit tous les N jours (N = hours/24) à 6h, sans toucher au reste du crontab."""
    n = max(1, int(hours) // 24)
    return _write_cron("0 6 */%d * * %s%s --json-output >> %s 2>&1 ; /usr/bin/python3 %s --check-alerts >> %s 2>&1" % (n, CRON_FLOCK, SCRIPT, LOGFILE, WEBAPI, LOGFILE))


def cron_schedule(opts):
    """Construit les 5 champs cron à partir d'options structurées (heure/minute + mode)."""
    mn = max(0, min(59, int(opts.get("minute", 0) or 0)))
    hr = max(0, min(23, int(opts.get("hour", 6) or 0)))
    mode = opts.get("mode", "interval")
    if mode == "weekdays":
        wd = [str(d) for d in (opts.get("weekdays") or []) if str(d) in ("0", "1", "2", "3", "4", "5", "6")]
        dow = ",".join(wd) if wd else "*"
        return "%d %d * * %s" % (mn, hr, dow)
    if mode == "daily":
        return "%d %d * * *" % (mn, hr)
    if mode == "hours":   # v169 : toutes les N heures (a la minute choisie)
        nh = int(opts.get("interval_hours", 6) or 6)
        nh = nh if nh in (2, 3, 4, 6, 8, 12) else 6
        return "%d */%d * * *" % (mn, nh)
    n = max(1, min(60, int(opts.get("interval_days", 1) or 1)))
    return "%d %d */%d * *" % (mn, hr, n)


def set_cron(opts):
    """Écrit la ligne autovisit selon une planification structurée."""
    line = "%s %s%s --json-output >> %s 2>&1 ; /usr/bin/python3 %s --check-alerts >> %s 2>&1" % (cron_schedule(opts), CRON_FLOCK, SCRIPT, LOGFILE, WEBAPI, LOGFILE)
    return _write_cron(line)


def current_cron():
    """Retourne la ligne cron autovisit active (ou '')."""
    try:
        cur = subprocess.run(["crontab", "-l"], capture_output=True, text=True)
        for l in (cur.stdout or "").splitlines():
            s = l.strip()
            if s and not s.startswith("#") and "autovisit.py" in s:
                return s
    except Exception:
        pass
    return ""


def save_favicon(data_url):
    """Accepte un dataURL base64 (image), écrit favicon.png (+ .ico si Pillow dispo)."""
    raw = data_url.split(",", 1)[1] if "," in data_url else data_url
    img = base64.b64decode(raw)
    if len(img) > 2 * 1024 * 1024:
        raise ValueError("Image trop volumineuse (max 2 Mo)")
    os.makedirs(WEBROOT, exist_ok=True)
    png = os.path.join(WEBROOT, "favicon.png")
    atomic_write_bytes(png, img, 0o644)   # v227
    try:
        from PIL import Image
        Image.MAX_IMAGE_PIXELS = 16 * 1024 * 1024   # ~16 Mpx : rejette les bombes de decompression
        import io
        im = Image.open(io.BytesIO(img)).convert("RGBA")
        atomic_write_bytes(os.path.join(WEBROOT, "favicon.ico"), _pil_bytes(im, "ICO", sizes=[(16, 16), (32, 32), (48, 48)]))   # v227
        atomic_write_bytes(os.path.join(WEBROOT, "apple-touch-icon.png"), _pil_bytes(im.resize((180, 180)), "PNG"))
    except Exception:
        pass
    return True


def delete_favicon():
    """Supprime le logo personnalise (favicon.png/.ico + apple-touch-icon)."""
    for fn in ("favicon.png", "favicon.ico", "apple-touch-icon.png"):
        try:
            os.remove(os.path.join(WEBROOT, fn))
        except Exception:
            pass
    return True


_UA = "Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0"


def fetch_favicon(domain, dest, proxies=None):
    """Recupere le favicon d'un domaine -> PNG 64px dans dest. Best-effort, le conteneur a Internet.
    v201 : par le proxy du site s'il en a un ; reponses plafonnees a 1 Mo ; domaine valide seulement."""
    try:
        import requests
        from PIL import Image
        Image.MAX_IMAGE_PIXELS = 16 * 1024 * 1024
    except Exception:
        return False
    dom = (domain or "").strip().lower()
    if not dom or not re.match(r"^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$", dom):
        return False

    class _R(object):
        pass

    def _get(url):
        r = requests.get(url, timeout=12, headers={"User-Agent": _UA}, allow_redirects=True, stream=True, proxies=proxies)
        b = b""
        for ch in r.iter_content(65536):
            b += ch
            if len(b) > 1024 * 1024:
                r.close()
                raise ValueError("trop gros")
        x = _R(); x.ok = r.ok; x.content = b; x.text = b.decode(r.encoding or "utf-8", "replace")
        return x

    def _save(b):
        im = Image.open(io.BytesIO(b)).convert("RGBA")
        im.thumbnail((64, 64))
        atomic_write_bytes(dest, _pil_bytes(im, "PNG"))   # v227
        return True

    for url in ("https://%s/favicon.ico" % dom, "https://%s/favicon.png" % dom,
                ):   # v227 : plus de repli en http
        try:
            r = _get(url)
            if r.ok and r.content and len(r.content) >= 70 and b"<html" not in r.content[:200].lower():
                return _save(r.content)
        except Exception:
            pass
    # secours : lien <link rel=icon> de la page d'accueil
    try:
        r = _get("https://%s/" % dom)
        m = re.search(r'<link[^>]+rel=["\'][^"\']*icon[^"\']*["\'][^>]*>', r.text, re.I)
        if m:
            h = re.search(r'href=["\']([^"\']+)["\']', m.group(0))
            if h:
                href = h.group(1)
                if href.startswith("//"):
                    href = "https:" + href
                elif href.startswith("/"):
                    href = "https://%s%s" % (dom, href)
                elif not href.lower().startswith("http"):
                    href = "https://%s/%s" % (dom, href)
                if not _same_site(href, "https://" + dom + "/"):   # v227 : pas d'appel vers un autre hote (reseau local compris)
                    return False
                rr = _get(href)
                if rr.ok and rr.content and len(rr.content) >= 70:
                    return _save(rr.content)
    except Exception:
        pass
    return False


# Etat de la reactualisation globale des stats (run en arriere-plan)
_refreshing = {"on": False}
_REFRESH_LOCK = threading.Lock()

# Revisites individuelles en cours (par slug) : permet de rendre /revisit non
# bloquant (le subprocess de reconnexion peut durer ~180 s) tout en laissant le
# navigateur interroger l'avancement via /revisitstate, sans garder de connexion
# HTTP ouverte (ce qui saturerait son pool de connexions).
_revisiting = set()
_revisiting_lock = threading.Lock()


def _bg_revisit(slug, name):
    try:
        regenerate_one(name)
        check_and_alert(summary=False)   # evalue les alertes comme _bg_refresh ; v226 : sans recapitulatif pour un seul site
    finally:
        with _revisiting_lock:
            _revisiting.discard(slug)


def _bg_refresh():
    try:
        regenerate_status()
        check_and_alert()
    finally:
        _refreshing["on"] = False


def slugify(name):
    return re.sub(r"[^a-z0-9_-]", "", (name or "").strip().lower().replace(" ", "-"))


def resolve_slug(raw):
    """v175 : nom de fichier reel d'un site (data/sites.d/<slug>.json). Le slug canonique d'abord ;
    sinon un fichier existant dont le nom correspond a la casse ou aux caracteres pres (fichiers
    crees a la main ou par une ancienne version) : desactiver ou supprimer ne doit pas echouer pour ca."""
    s = slugify(raw)
    if s and os.path.exists(site_path(s)):
        return s
    r = (raw or "").strip()
    try:
        for f in sorted(os.listdir(SITES_DIR)):
            if f.endswith(".json") and r and (f[:-5] == r or f[:-5].lower() == r.lower() or slugify(f[:-5]) == s):
                return f[:-5]
    except FileNotFoundError:
        pass
    return s


def site_path(slug):
    p = os.path.join(SITES_DIR, slug + ".json")
    if os.path.dirname(os.path.realpath(p)) != os.path.realpath(SITES_DIR):
        raise ValueError("Chemin invalide")
    return p


def _abs_url(site, u):
    """Resout une URL de page de stats : absolue telle quelle, sinon collee sur
    la racine (scheme+host) du site."""
    u = (u or "").strip()
    if not u:
        return ""
    if u.startswith("http://") or u.startswith("https://"):
        return u
    base = site.get("url") or site.get("verify_url") or site.get("login_url") or ""
    m = re.match(r"^(https?://[^/]+)", base or "")
    root = m.group(1) if m else ""
    if not u.startswith("/"):
        u = "/" + u
    return root + u


def bak_path(slug):
    return os.path.join(BAK_DIR, slug + ".json")


def write_site(site):
    slug = slugify(site.get("name", ""))
    if not slug:
        raise ValueError("Nom de site invalide")
    # Auth par cookies de session : on écrit les cookies dans un fichier dédié
    cookie_auth = ("session_cookies" in site) or site.get("session_cookies_file") or site.get("cf_solver")
    sc = site.pop("session_cookies", None)
    if sc is not None:
        cdir = os.path.join(BASE, "data", "cookies")
        os.makedirs(cdir, exist_ok=True)
        cf = os.path.join(cdir, slug + ".json")
        atomic_write_json(cf, sc, 0o600)   # v201 : 0600 d'emblee ; v226 : ecriture sure
        site["session_cookies_file"] = cf
    if not site.get("name") or not site.get("url"):
        raise ValueError("Champ manquant : name/url")
    if site["name"].lstrip().startswith("-"):
        raise ValueError("Le nom ne peut pas commencer par « - ».")
    if cookie_auth:
        if not (site.get("session_cookies_file") or site.get("cf_solver")):
            raise ValueError("Cookies de session manquants")
    else:
        if not site.get("post_url"):
            raise ValueError("Champ manquant : post_url")
        if site.get("username_field") and not site.get("username"):
            raise ValueError("Champ manquant : username")
        if not site.get("password"):
            raise ValueError("Mot de passe manquant")
    # v155 : solveur Cloudflare et curl_cffi sont exclusifs. Un site avec cf_solver passe par
    # visit_site_session(), qui tient son identité complète (User-Agent + cf_clearance) du
    # solveur ; use_curl_cffi n'y a aucun effet et laissait croire à une empreinte TLS Firefox
    # qui n'existait pas — c'est ce qui a orienté à tort le diagnostic de YGGReborn.
    if site.get("cf_solver"):
        site.pop("use_curl_cffi", None)
    os.makedirs(SITES_DIR, exist_ok=True)
    p = site_path(slug)
    atomic_write_json(p, site, 0o600, indent=2)   # v226
    return slug, p


def read_site(slug):
    return json.load(open(site_path(slug), encoding="utf-8"))


# v170 : regle 8 de la passation -- aucun secret de site ne sort vers le navigateur. /site efface le
# mot de passe (deja le cas), le secret 2FA et les valeurs des en-tetes supplementaires ; /test remet
# les vraies valeurs depuis le disque quand elles reviennent vides ou masquees (comme le mot de passe).
SECRET_MASK = "__malinois_masque__"


def site_public(d):
    out = dict(d)
    out["password"] = ""
    totp_set = bool(out.get("totp_secret"))
    if "totp_secret" in out:
        out["totp_secret"] = ""
    eh = out.get("extra_headers")
    if isinstance(eh, dict):
        out["extra_headers"] = {k: SECRET_MASK for k in eh}
    return out, totp_set


def restore_site_secrets(site, prev):
    """Remet dans la config envoyee par le navigateur les secrets qu'il n'a jamais vus."""
    prev = prev if isinstance(prev, dict) else {}
    if site.pop("totp_remove", False):
        site.pop("totp_secret", None)
    elif not site.get("totp_secret") and prev.get("totp_secret"):
        site["totp_secret"] = prev["totp_secret"]
    elif "totp_secret" in site and not site.get("totp_secret"):
        site.pop("totp_secret", None)
    if "proxy_id" not in site and prev.get("proxy_id"):   # v198 : la fenetre ne connait pas le proxy, il est garde
        site["proxy_id"] = prev["proxy_id"]
    eh = site.get("extra_headers")
    if isinstance(eh, dict):
        old = prev.get("extra_headers") if isinstance(prev.get("extra_headers"), dict) else {}
        site["extra_headers"] = {k: (old.get(k) if v == SECRET_MASK else v) for k, v in eh.items()
                                 if not (v == SECRET_MASK and k not in old)}
    return site


def _cookies_mtime(slug):
    """Date du dernier import de cookies = mtime de data/cookies/<slug>.json.

    Renvoie un epoch (secondes, entier) ou 0 si le site n'est pas en auth-cookies.
    On renvoie volontairement l'epoch brut plutot qu'une chaine formatee : le serveur et
    le navigateur de l'utilisateur peuvent etre sur des fuseaux differents, c'est donc
    au client de formater en heure locale.
    """
    try:
        p = os.path.join(BASE, "data", "cookies", (slug or "") + ".json")
        if not slug or not os.path.exists(p):
            return 0
        return int(os.path.getmtime(p))
    except Exception:
        return 0


def _cookies_count(slug):
    """Nombre de cookies enregistres dans data/cookies/<slug>.json (0 si absent/illisible).

    On ne renvoie QUE le compte : les noms et surtout les valeurs sont des secrets et ne
    doivent jamais sortir de l'API (v154).
    """
    try:
        p = os.path.join(BASE, "data", "cookies", (slug or "") + ".json")
        if not slug or not os.path.exists(p):
            return 0
        with open(p, encoding="utf-8") as f:
            d = json.load(f)
        return len(d) if isinstance(d, list) else 0
    except Exception:
        return 0


def _auth_kind(d):
    """Mode d'authentification reel d'une config : cookie / key / form (v154)."""
    if d.get("session_cookies_file"):
        return "cookie"
    if d.get("playwright_password_selector"):
        return "key"
    return "form"


def _last_status_msg(name):
    """Motif du dernier echec de ce site dans status.json (cf. MALINOIS-STATUS-MSG).

    Chaine vide si le site va bien, s'il est inconnu, ou si status.json date d'avant
    le patch status-msg (pas de cle "msg") -- l'UI doit traiter ce cas comme "pas
    d'information", jamais comme "tout va bien".
    """
    try:
        want = slugify(name or "")
        for s in (_load_status() or {}).get("sites", []):
            if slugify(s.get("name", "")) == want:
                return "" if s.get("ok") else str(s.get("msg") or "")
    except Exception:
        pass
    return ""


def test_site(name):
    # Une seule connexion : on teste ET on met a jour le tableau, pour eviter une
    # deuxieme connexion a l'enregistrement (qui reutiliserait le meme code 2FA).
    try:
        out = regenerate_one(name)
    except Exception as e:
        return False, "Erreur : %s" % e
    if not out:
        return False, "Aucune sortie du test."
    resume = out.split("=== Resume")[-1] if "=== Resume" in out else out
    fail = ("ECHEC" in resume) or ("echec(s)" in resume)
    win = ("reussie" in resume.lower()) or ("succes" in resume.lower())
    ok = win and not fail
    lines = [l for l in out.splitlines() if l.strip()]
    return ok, _redact("\n".join(lines[-14:]))   # v227 : plus de code 2FA ni de jeton dans le journal du test


_regen_lock = threading.Lock()   # v201 : une visite lancee depuis l'interface a la fois (status.json n'est plus ecrase)


def regenerate_status():
    with _regen_lock:
        return _regenerate_status()


def _regenerate_status():
    # v225 : une collecte complete ecrit status.json a la fin ; 120 s la coupaient avant (une cinquantaine de sites,
    # connexions, navigateur) : le delai suit le nombre de sites (3 min chacun, 10 min au moins), et une coupure se lit
    # dans le journal de la collecte
    try:
        n = len([f for f in os.listdir(SITES_DIR) if f.endswith(".json")])
    except Exception:
        n = 0
    lim = max(600, 180 * n)
    try:
        with _flock(COLLECT_LOCK, 60):   # v226 : pas deux collectes completes en meme temps (crontab)
            p = subprocess.run([sys.executable, SCRIPT, "--json-output"],
                               cwd=BASE, capture_output=True, text=True, timeout=lim)
        out = (p.stdout or "") + (p.stderr or "")
        if "Aucun site" in out:
            atomic_write_json(STATUS, {}, 0o644)
    except LockBusy:
        _log_line("cron.log", "collecte complete demandee depuis l'interface : une collecte planifiee est deja en cours")
    except subprocess.TimeoutExpired:
        try:
            import datetime as _d
            with open(LOGFILE, "a", encoding="utf-8") as f:
                f.write("%s collecte complete lancee depuis l'interface : interrompue apres %d s\n" % (_d.datetime.now().isoformat(timespec="seconds"), lim))
        except Exception:
            pass
    except Exception:
        pass


def _cron_running():
    """v226 : le verrou de collecte est tenu par un autre processus (la collecte planifiee) et pas par ce service."""
    if _regen_lock.locked():
        return False
    try:
        with _flock(COLLECT_LOCK, 0):
            return False
    except LockBusy:
        return True
    except Exception:
        return False


def regenerate_one(name):
    """Visite UNIQUEMENT ce site puis fusionne son resultat dans status.json,
    sans revisiter tous les autres. Retourne la sortie du run."""
    with _regen_lock:
        return _regenerate_one(name)


def _regenerate_one(name):
    if not name:
        regenerate_status()
        return ""
    # v226 : verrou commun avec la collecte planifiee (crontab : flock sur le meme fichier). Le statut complet est lu
    # SOUS le verrou : une collecte qui vient de finir n'est plus ecrasee par un etat lu avant elle.
    try:
        with _flock(COLLECT_LOCK, 150):
            return _regenerate_one_locked(name)
    except LockBusy:
        return "ECHEC [%s] une collecte planifiee est en cours : visite non lancee (reessaie quand elle sera finie)" % name


def _regenerate_one_locked(name):
    full = _load_status()
    if not isinstance(full, dict):
        full = {}
    full_sites = full.get("sites", []) or []
    out = ""
    try:
        p = subprocess.run([sys.executable, SCRIPT, "--site", name, "--json-output"],
                           cwd=BASE, capture_output=True, text=True, timeout=180)
        out = (p.stdout or "") + (p.stderr or "")
    except Exception as e:
        out = "ECHEC subprocess : %s" % e
    one = _load_status()
    one_sites = one.get("sites", []) if isinstance(one, dict) else []
    nl = (name or "").lower()
    fresh = [s for s in one_sites if (s.get("name") or "").lower() == nl]
    merged = [s for s in full_sites if (s.get("name") or "").lower() != nl] + fresh
    full["sites"] = merged
    if isinstance(one, dict) and one.get("updated"):
        full["updated"] = one["updated"]
    _save_status(full)
    return out


def list_sites():
    res = []
    try:
        files = sorted(f for f in os.listdir(SITES_DIR) if f.endswith(".json"))
    except FileNotFoundError:
        files = []
    for f in files:
        try:
            d = json.load(open(os.path.join(SITES_DIR, f), encoding="utf-8"))
        except Exception:
            continue
        # v154 : mode d'auth + date du dernier import de cookies -> info-bulle du tableau.
        # Un simple os.path.getmtime par site : pas de lecture du fichier de cookies ici
        # (cette route est rappelee toutes les 30 s par le dashboard).
        res.append({"slug": f[:-5], "name": d.get("name", f[:-5]),
                    "url": d.get("url", ""), "enabled": d.get("enabled", True),
                    "auth": _auth_kind(d), "cookies_at": _cookies_mtime(f[:-5]), "proxy_id": d.get("proxy_id", "")})
    return res


def clear_bak(slug):
    b = bak_path(slug)
    if os.path.exists(b):
        os.remove(b)


def _safe_key(n):
    n = (n or "").strip().lower().replace("/", "").replace("\\", "").replace("..", "")
    return n


def assign_logo(key, logo):
    """Copie .logos/<logo>.png -> icones/<key>.png (idempotent, n'écrase pas un icône existant)."""
    key = _safe_key(key); logo = _safe_key(logo)
    if not key or not logo:
        return False
    src = os.path.join(LOGODIR, logo + ".png")
    if not os.path.exists(src):
        return False
    os.makedirs(ICONDIR, exist_ok=True)
    dst = os.path.join(ICONDIR, key + ".png")
    if os.path.exists(dst):
        return True
    _fd = os.open(src, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0))   # v227 : ni la source ni la cible ne suivent un lien
    with os.fdopen(_fd, "rb") as _f:
        atomic_write_bytes(dst, _f.read(2 * 1024 * 1024), 0o644)
    try:
        os.chmod(dst, 0o644)
    except Exception:
        pass
    return True


def _hist_extra(k, v):
    """v191 : les autres statistiques choisies (invitations, jetons…) sortent aussi, pour leurs courbes :
    nom simple, valeur courte contenant un chiffre ; jamais les signaux (sig_*)."""
    return (isinstance(k, str) and not k.startswith("sig_") and re.match(r"^[A-Za-z0-9_][A-Za-z0-9_ .-]{0,39}$", k) is not None
            and isinstance(v, (str, int, float)) and len(str(v)) <= 40 and re.search(r"\d", str(v)) is not None)


HIST_DETAIL_DAYS = 90   # v229


def read_history(site=None, since=None):
    """v161 : releves de history.db pour les graphiques, en LECTURE SEULE. Seuls l'etat (ok ou non)
    et les champs de HIST_FIELDS sortent : ni message d'erreur, ni autre compteur."""
    if not os.path.exists(HISTORY_DB):
        return []
    import sqlite3
    con = sqlite3.connect("file:%s?mode=ro" % HISTORY_DB, uri=True, timeout=5)
    try:
        q, cond, args = "SELECT site, status, fields_json, captured_at, error FROM stat_snapshots", [], []
        if site:
            cond.append("site = ?"); args.append(site)
        if since:
            cond.append("captured_at >= ?"); args.append(since)
        if cond:
            q += " WHERE " + " AND ".join(cond)
        # v229 : l'historique est relu toutes les 30 s par l'interface et grossit a chaque collecte : tout le detail des
        # 90 derniers jours, puis un releve par site et par jour (le dernier, ou le dernier reussi s'il y en a un) au-dela
        import datetime as _dth
        _cut = (_dth.datetime.now() - _dth.timedelta(days=HIST_DETAIL_DAYS)).strftime("%Y-%m-%d")
        out, _day = [], {}
        for s_, st, fj, t, err in con.execute(q + " ORDER BY captured_at, id", args):
            try:
                f = json.loads(fj or "{}")
            except Exception:
                f = {}
            if not isinstance(f, dict):
                f = {}
            row = {"s": s_, "t": t, "ok": st == "ok",
                   "f": {k: v for k, v in f.items() if (k in HIST_FIELDS or _hist_extra(k, v)) and v not in (None, "")}}
            if st != "ok":
                row["down"] = bool(DOWN_RE.search(err or ""))   # le message lui-meme ne sort pas
            if str(t or "")[:10] < _cut:
                _k = (s_, str(t or "")[:10]); _o = _day.get(_k)
                if _o is None or row["ok"] or not _o["ok"]:
                    _day[_k] = row
                continue
            out.append(row)
        old = sorted(_day.values(), key=lambda r: (r["t"] or ""))
        return old + out
    finally:
        con.close()


def _load_status():
    try:
        return json.load(open(STATUS, encoding="utf-8"))
    except Exception:
        return {}


def _save_status(d):
    atomic_write_json(STATUS, d, 0o644)   # v201 : ecriture atomique ; v226 : fichier temporaire unique


def prune_status(name):
    d = _load_status()
    if isinstance(d.get("sites"), list):
        low = (name or "").lower()
        d["sites"] = [s for s in d["sites"] if s.get("name", "").lower() != low]
        _save_status(d)


def set_status_disabled(name, disabled):
    d = _load_status()
    low = (name or "").lower()
    for s in d.get("sites", []) or []:
        if s.get("name", "").lower() == low:
            s["disabled"] = bool(disabled)
    _save_status(d)


# ===================== HTTPS / TLS =====================
def _tls_run(args, **kw):
    # v226 : un delai depasse ou une commande absente devient un echec explique (avant : exception, connexion coupee)
    try:
        return subprocess.run(args, capture_output=True, text=True, **kw)
    except subprocess.TimeoutExpired:
        return subprocess.CompletedProcess(args, 124, "", "delai depasse (%s s) : %s" % (kw.get("timeout"), " ".join(args[:2])))
    except FileNotFoundError:
        return subprocess.CompletedProcess(args, 127, "", "commande introuvable : %s" % args[0])

def read_tls_state():
    s = {"enabled": False, "mode": "none"}
    try:
        s.update(json.load(open(TLS_STATE, encoding="utf-8")))
    except Exception:
        pass
    return s

def write_tls_state(s):
    atomic_write_json(TLS_STATE, s, 0o644, indent=2)   # v226

def _log_line(fname, msg):
    """Ecrit une ligne horodatee dans data/logs/<fname> (visible dans l'onglet Logs)."""
    try:
        import time
        ld = os.path.join(BASE, "data", "logs")
        os.makedirs(ld, exist_ok=True)
        with open(os.path.join(ld, fname), "a", encoding="utf-8") as f:
            f.write(time.strftime("%Y-%m-%d %H:%M:%S  ") + str(msg).strip() + "\n")
    except Exception:
        pass


def _tls_log(msg):
    """Journalise les operations TLS/cert dans data/logs/tls.log (visible dans l'onglet Logs)."""
    _log_line("tls.log", msg)


def _inspect_log(msg):
    """Journalise les inspections dans data/logs/inspect.log (visible dans l'onglet Logs)."""
    _log_line("inspect.log", _redact(msg))   # v227 : la sortie brute d'autovisit peut contenir un code 2FA ou un jeton


def _alert_log(msg):
    """Journalise les envois d'alertes dans data/logs/alerts.log (visible dans l'onglet Logs)."""
    _log_line("alerts.log", msg)


# ===== Alertes / notifications (email SMTP, Telegram, webhook/ntfy) =====
def read_alerts():
    base = {"email": {}, "telegram": {}, "webhook": {}, "browser": {"enabled": False},
            "on_failure": False, "on_recovery": False, "on_each_run": False, "on_stats_na": False,
            "stats_na_fields": ["upload"], "template": "", "header": "", "footer": "", "events": {}}
    try:
        d = json.load(open(ALERTS_FILE, encoding="utf-8"))
        if isinstance(d, dict):
            base.update(d)
    except Exception:
        pass
    return base


def write_alerts(cfg):
    atomic_write_json(ALERTS_FILE, cfg, 0o600, indent=2)   # v226
    return cfg


def _alerts_masked():
    """Config pour le frontend : secrets remplaces par un booleen <champ>_set."""
    c = read_alerts()
    out = json.loads(json.dumps(c))
    for ch, key in (("email", "password"), ("telegram", "token"), ("webhook", "auth")):
        d = out.get(ch) or {}
        d[key + "_set"] = bool((c.get(ch) or {}).get(key))
        d.pop(key, None)
        out[ch] = d
    for k in [k for k in out if k.startswith("_")]:   # v165 : memoires anti-repetition (privees)
        out.pop(k, None)
    return out


def _update_alerts(incoming):
    with _flock(ALERTS_LOCK, 30):   # v226 : pas de croisement avec la memoire des alertes
        return _update_alerts_locked(incoming)


def _update_alerts_locked(incoming):
    """Mise a jour CIBLEE : ne touche que ce qui est fourni (un canal, les conditions, ou le navigateur),
    sans ecraser les autres reglages. Preserve les secrets si le champ est vide."""
    cur = read_alerts()
    ch = incoming.get("channel")
    secrets = {"email": "password", "telegram": "token", "webhook": "auth"}
    if ch in secrets:
        key = secrets[ch]
        new = dict(incoming.get(ch) or {})
        new.pop(key + "_set", None)
        if ch == "webhook" and new.get("url") and _url_bad(new.get("url")):   # v227
            raise ValueError("adresse du webhook invalide : http(s) attendu, sans espace, antislash ni identifiant")
        _dk = {"email": "host", "webhook": "url"}.get(ch)
        _mv = bool(_dk) and _moved((cur.get(ch) or {}).get(_dk), new.get(_dk))   # v201 : pas vers une autre destination
        if not new.get(key):
            old = None if _mv else (cur.get(ch) or {}).get(key)
            if old:
                new[key] = old
            else:
                new.pop(key, None)
        cur[ch] = new
    if incoming.get("types"):
        cur["on_failure"] = bool(incoming.get("on_failure"))
        cur["on_recovery"] = bool(incoming.get("on_recovery"))
        cur["on_each_run"] = bool(incoming.get("on_each_run"))
        cur["on_stats_na"] = bool(incoming.get("on_stats_na"))
        if "stats_na_fields" in incoming:
            _allowed = ("upload", "download", "ratio", "bonus", "seeding", "class")
            _f = incoming.get("stats_na_fields") or []
            cur["stats_na_fields"] = [k for k in _f if k in _allowed] or ["upload"]
    if "browser" in incoming:
        cur["browser"] = {"enabled": bool((incoming.get("browser") or {}).get("enabled"))}
    if "events" in incoming:   # v165 : matrice evenement -> canaux ; v172 : aussi les quatre conditions historiques
        ev = incoming.get("events") or {}
        if not isinstance(ev, dict):
            raise ValueError("events : objet attendu")
        cur["events"] = {e: [c for c in (ev.get(e) or []) if c in _SENDERS] for e in ALERT_EVENTS + tuple(LEGACY_EVENTS) if isinstance(ev.get(e), list)}
        for e, flag in LEGACY_EVENTS.items():   # la case historique suit la ligne de la matrice
            if e in cur["events"]:
                cur[flag] = bool(cur["events"][e])
    if incoming.get("tpl"):
        cur["template"] = incoming.get("template", "") or ""
        cur["header"] = incoming.get("header", "") or ""
        cur["footer"] = incoming.get("footer", "") or ""
    write_alerts(cur)
    return cur


def _send_email(em, subject, body):
    if not (em.get("host") and em.get("to")):
        return (False, "serveur ou destinataire manquant")
    try:
        import smtplib, ssl
        from email.mime.text import MIMEText
        msg = MIMEText(body, "plain", "utf-8")
        msg["Subject"] = subject
        sender = em.get("from") or em.get("user") or "malinois@localhost"
        msg["From"] = sender; msg["To"] = em["to"]
        port = int(em.get("port") or 587)
        sec = (em.get("security") or "starttls").lower()
        if sec == "ssl":
            srv = smtplib.SMTP_SSL(em["host"], port, timeout=15)
        else:
            srv = smtplib.SMTP(em["host"], port, timeout=15)
            if sec == "starttls":
                srv.starttls(context=ssl.create_default_context())
        if em.get("user"):
            srv.login(em["user"], em.get("password", ""))
        rcpts = [a.strip() for a in str(em["to"]).replace(";", ",").split(",") if a.strip()]
        srv.sendmail(sender, rcpts, msg.as_string()); srv.quit()
        return (True, "")
    except Exception as e:
        return (False, str(e))


def _send_telegram(tg, subject, body):
    if not (tg.get("token") and tg.get("chat_id")):
        return (False, "token ou chat_id manquant")
    try:
        import urllib.request, urllib.parse
        url = "https://api.telegram.org/bot%s/sendMessage" % tg["token"]
        payload = urllib.parse.urlencode({"chat_id": tg["chat_id"],
                                          "text": subject + "\n\n" + body}).encode("utf-8")
        _SAFE_OPENER.open(urllib.request.Request(url, data=payload), timeout=15).read()
        return (True, "")
    except Exception as e:
        return (False, str(e))


def _send_webhook(wh, subject, body):
    if not wh.get("url"):
        return (False, "URL manquante")
    try:
        import urllib.request
        req = urllib.request.Request(wh["url"], data=(subject + "\n\n" + body).encode("utf-8"), method="POST")
        req.add_header("Title", subject)
        req.add_header("Content-Type", "text/plain; charset=utf-8")
        if wh.get("auth"):
            req.add_header("Authorization", wh["auth"])
        _SAFE_OPENER.open(req, timeout=15).read()
        return (True, "")
    except Exception as e:
        return (False, str(e))


_SENDERS = {"email": _send_email, "telegram": _send_telegram, "webhook": _send_webhook}


def _fmt_stats(st):
    """Formate les stats d'un site en chaine lisible pour la variable {stats}."""
    if isinstance(st, dict):
        st = {k: v for k, v in st.items() if not str(k).startswith("_malinois")}
        if not st:
            return "N/A"
        return " | ".join("%s: %s" % (k, v) for k, v in st.items())
    if isinstance(st, str):
        return st.strip() or "N/A"
    return "N/A"


def _render_tpl(tpl, ctx):
    """Remplace les variables {cle} du gabarit par les valeurs de ctx (remplacement
    simple, n'echoue pas sur une accolade isolee, contrairement a str.format)."""
    out = tpl
    for k, v in (ctx or {}).items():
        out = out.replace("{" + k + "}", str(v))
    return out


def send_alert(subject, body, ctx=None, channels=None):
    """Envoie via tous les canaux actives. UN SEUL modele commun (entete + corps +
    pied, au niveau racine de la config) est rendu avec ctx puis envoye tel quel a
    tous les canaux. Corps = gabarit si defini, sinon le message par defaut.
    Retourne [(canal, ok, erreur)]."""
    cfg = read_alerts()
    tpl = (cfg.get("template") or "").strip()
    core = _render_tpl(tpl, ctx) if tpl else body
    hdr = _render_tpl(cfg.get("header") or "", ctx).strip()
    ftr = _render_tpl(cfg.get("footer") or "", ctx).strip()
    parts = [p for p in (hdr, core, ftr) if p]
    msg = "\n\n".join(parts) if parts else body
    res = []
    for ch in ("email", "telegram", "webhook"):
        c = cfg.get(ch) or {}
        if c.get("enabled") and (channels is None or ch in channels):
            ok, err = _SENDERS[ch](c, subject, msg)
            res.append((ch, ok, err))
            _alert_log("envoi %s [%s] : %s" % (ch, subject, "OK" if ok else ("ECHEC — " + err)))
    return res


def test_channel(channel):
    """Teste un seul canal depuis la config sauvegardee (ignore le flag 'enabled')."""
    fn = _SENDERS.get(channel)
    if not fn:
        return (False, "canal inconnu")
    cfg = read_alerts()
    ok, err = fn(cfg.get(channel) or {}, "Malinois : test de notification",
                 "Ceci est un message de test (canal %s) envoye depuis le dashboard Malinois." % channel)
    _alert_log("test %s : %s" % (channel, "OK" if ok else ("ECHEC — " + err)))
    return (ok, err)


# v165 : evenements de la refonte, envoyes seulement aux canaux coches dans la matrice (events), donc
# desactives tant que rien n'est coche. Les quatre conditions historiques (on_failure...) ne changent pas.
ALERT_EVENTS = ("down", "ratio", "mp", "grade", "fl", "invit", "arrimp", "tcdone", "ixfail", "disk")   # v190 : freeleech et invitations ; v221 : outils *arr et clients torrent
# v172 : les quatre conditions historiques entrent dans la matrice. Sans ligne explicite dans « events »,
# elles gardent leur comportement d'origine : envoi vers TOUS les canaux actifs.
LEGACY_EVENTS = {"echec": "on_failure", "recovery": "on_recovery", "summary": "on_each_run", "na": "on_stats_na"}
_RANG_KEYS = ("class", "classe", "rang", "rank", "role")


def _num(v):
    t = re.sub(r"[\s\u00a0\u202f]", "", str(v if v is not None else ""))
    if not t or t.upper() in ("N/A", "NA", "-", "\u2014"):
        return None
    if t == "\u221e":
        return float("inf")
    if "." in t and "," in t:
        t = t.replace(",", "")
    elif "," in t:
        a = t.split(",")
        t = (a[0] + "." + a[1]) if (len(a) == 2 and len(a[1]) <= 2) else t.replace(",", "")
    t = re.sub(r"[^0-9.\-]", "", t)
    try:
        return float(t)
    except ValueError:
        return None


def _bytes(v):
    """'12.3 TiB' -> octets (To/Go = 1e12/1e9, Tio/Gio = 2^40/2^30), comme mlBytes() d'addsite.js."""
    m = re.search(r"(-?\d[\d.,\s\u00a0]*)\s*([kmgtpe]?)(i?)\s*(?:b|o)\b", str(v or ""), re.I)
    if not m:
        return None
    n = _num(m.group(1))
    if n is None:
        return None
    p = ("kmgtpe".find(m.group(2).lower()) + 1) if m.group(2) else 0
    return n * (1024 if m.group(3) else 1000) ** p


def _stats_dict(st):
    if isinstance(st, dict):
        return {str(k).lower(): v for k, v in st.items()}
    out = {}
    for part in str(st or "").split("|"):
        k, sep, v = part.partition(":")
        if sep:
            out[k.strip().lower()] = v.strip()
    return out


def _site_ratio(d):
    r = _num(d.get("ratio"))
    if r is None:
        up, dn = _bytes(d.get("upload")), _bytes(d.get("download"))
        if up is not None and dn:
            r = up / dn
    return r


def _site_rang(d):
    for k, v in d.items():
        if any(c in k for c in _RANG_KEYS) and v and str(v).strip().upper() != "N/A":
            return str(v).strip()
    return None


def _ui_tracker(name):
    t = ((read_settings().get("ui") or {}).get("trackers") or {}).get(name) or {}
    try:
        mn = max(0.0, min(50.0, float(t.get("min", 1))))
    except (TypeError, ValueError):
        mn = 1.0
    return {"min": mn, "ratioAlert": t.get("ratioAlert", True) is not False, "downAlert": t.get("downAlert", True) is not False,
            "fl": t.get("fl") is True, "invit": t.get("invit") is True}


EDITS = os.path.join(BASE, "data", "edits.json")   # v197 : moments ou un site a ete edite (aucun secret)
EDIT_QUIET = 600   # 10 min apres une edition : pas d'alerte « de retour a la normale »


def mark_edit(name):
    """v197 : note qu'un site vient d'etre edite (test de connexion, statistiques, capture, validation)."""
    if not name:
        return
    import time
    with _edits_lock:
        try:
            d = json.load(open(EDITS, encoding="utf-8"))
            if not isinstance(d, dict):
                d = {}
        except Exception:
            d = {}
        now = time.time()
        d[name] = [t for t in (d.get(name) or []) if isinstance(t, (int, float)) and now - t < 30 * 86400][-19:] + [now]
        tmp = EDITS + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(d, f)
        os.replace(tmp, EDITS)


def read_edits():
    try:
        d = json.load(open(EDITS, encoding="utf-8"))
        return d if isinstance(d, dict) else {}
    except Exception:
        return {}


def edited_recently(name, quiet=EDIT_QUIET):
    import time
    now = time.time()
    return any(isinstance(t, (int, float)) and 0 <= now - t < quiet for t in (read_edits().get(name) or []))


_edits_lock = threading.Lock()


_ALERTS_RUN = threading.Lock()


def _live_sites():
    """v226 : sites reellement configures (sites.d) -> actif ou non, par nom en minuscules. Un site supprime ou
    desactive pendant une collecte n'est ni « en echec » ni « revenu »."""
    out = {}
    try:
        for f in os.listdir(SITES_DIR):
            if f.endswith(".json"):
                try:
                    d = json.load(open(os.path.join(SITES_DIR, f), encoding="utf-8"))
                    if isinstance(d, dict) and d.get("name"):
                        out[str(d["name"]).lower()] = d.get("enabled", True) is not False
                except Exception:
                    pass
    except Exception:
        pass
    return out


def _alerts_merge_mem(upd):
    """v226 : la memoire anti-repetition (cles « _… ») est fusionnee dans alerts.json relu sous verrou : un reglage
    modifie pendant les envois (canal coupe, seuil) n'est plus remplace par l'etat lu avant."""
    with _flock(ALERTS_LOCK, 30):
        cur = read_alerts()
        if any(cur.get(k) != v for k, v in upd.items()):
            cur.update(upd)
            write_alerts(cur)


def check_and_alert(summary=True):
    """v226 : une evaluation a la fois (service, visites, collecte planifiee : verrou de fichier) -> pas de doublon.
    summary=False : pas de recapitulatif « a chaque collecte » (visite d'un seul site depuis l'interface)."""
    with _ALERTS_RUN:
        try:
            with _flock(ALERTS_RUN_LOCK, 600):
                _check_and_alert(summary)
        except LockBusy:
            _alert_log("evaluation des alertes ignoree : une autre est en cours depuis plus de 10 min")


def _check_and_alert(summary=True):
    """Apres un refresh : envoie les alertes selon les types actives (anti-spam memorise)."""
    try:
        cfg = read_alerts()
        ev = cfg.get("events") or {}
        def _chs(e):
            return [c for c in (ev.get(e) or []) if (cfg.get(c) or {}).get("enabled")]
        def _lch(e):   # condition historique : canaux de sa ligne si elle existe, sinon tous (None)
            return _chs(e) if e in ev else None
        new_events = [e for e in ALERT_EVENTS if _chs(e)]
        if not (cfg.get("on_failure") or cfg.get("on_recovery") or cfg.get("on_each_run") or cfg.get("on_stats_na") or new_events):
            return
        st = _load_status()
        sites = st.get("sites") or [] if isinstance(st, dict) else []
        _live = _live_sites()   # v226 : seulement les sites configures et actifs
        if _live:
            sites = [s for s in sites if _live.get(str(s.get("name", "")).lower())]
        # v225 : un site desactive (ok: None, disabled) n'est pas un echec
        failed = sorted(s.get("name", s.get("slug", "?")) for s in sites if s.get("ok") is False and not s.get("disabled"))
        total = len(sites)
        prev = cfg.get("_last_failed") or []
        new_fail = [f for f in failed if f not in prev]
        _by = {s.get("name", s.get("slug", "?")): s for s in sites}
        down = sorted(f for f in failed if DOWN_RE.search((_by.get(f) or {}).get("msg") or "") and _ui_tracker(f)["downAlert"])
        if "down" in new_events:   # un site injoignable est signale par son evenement, pas une 2e fois en « echec »
            new_fail = [f for f in new_fail if f not in down]
        recovered = [f for f in prev if f not in failed and f in _by]   # v201 : un site absent du releve n'est pas « revenu »
        # v197 : un site qui vient d'etre edite revient a la normale sans alerte (seul un echec final est signale)
        recovered = [f for f in recovered if not edited_recently(f)]
        import datetime as _dtmod
        _now = _dtmod.datetime.now()
        _date = _now.strftime("%d/%m/%Y"); _heure = _now.strftime("%H:%M")
        by_name = {s.get("name", s.get("slug", "?")): s for s in sites}
        def _stats_of(nm):
            s = by_name.get(nm) or {}
            return _fmt_stats(s.get("stats") or s.get("stats_json") or s.get("extra_stats") or {})
        def _emit(default_body, extra, channels=None):
            ctx = {"date": _date, "heure": _heure, "total": total, "nb_echec": len(failed),
                   "sites": (", ".join(failed) or "aucun"), "message": default_body}
            ctx.update(extra)
            send_alert("Malinois : alerte visite", default_body, ctx, channels)
        if cfg.get("on_each_run") and summary:
            resume = "Resume visite : %d site(s), %d en echec." % (total, len(failed))
            if failed:
                resume += " En echec : " + ", ".join(failed) + "."
            _emit(resume, {"site": "(tous)", "statut": "résumé", "stats": ""}, _lch("summary"))
        if cfg.get("on_failure") and new_fail:
            for _nm in new_fail:
                _emit("Site en echec : %s." % _nm,
                      {"site": _nm, "statut": "en échec", "stats": _stats_of(_nm)}, _lch("echec"))
        if cfg.get("on_recovery") and recovered:
            for _nm in recovered:
                _emit("Site retabli (de nouveau OK) : %s." % _nm,
                      {"site": _nm, "statut": "rétabli", "stats": _stats_of(_nm)}, _lch("recovery"))
        na_sites = []
        if cfg.get("on_stats_na"):
            _MISS = object()
            _fields = cfg.get("stats_na_fields") or ["upload"]
            def _na(v):
                return v is None or (isinstance(v, str) and (v.strip() == "" or v.strip().upper() == "N/A"))
            def _field_of(st, f):
                # status stocke stats soit en dict, soit en chaine "upload: X | download: Y | ..."
                if isinstance(st, dict):
                    return st.get(f, _MISS)
                if isinstance(st, str):
                    for part in st.split("|"):
                        k, sep, v = part.partition(":")
                        if sep and k.strip().lower() == f.lower():
                            return v.strip()
                    return _MISS
                return _MISS
            _detail = {}
            for s in sites:
                if not s.get("ok", True):
                    continue  # echec de visite : deja couvert par on_failure
                st = s.get("stats") or s.get("stats_json") or s.get("extra_stats") or {}
                na_here = []
                for f in _fields:
                    v = _field_of(st, f)
                    if v is not _MISS and _na(v):
                        na_here.append(f)
                if na_here:
                    nm = s.get("name", s.get("slug", "?"))
                    _detail[nm] = na_here
                    na_sites.append(nm)
            na_sites = sorted(na_sites)
            new_na = [n for n in na_sites if n not in (cfg.get("_last_stats_na") or [])]
            if new_na:
                for _nm in new_na:
                    _emit("Statistiques non recuperees sur %s (%s). Probablement une erreur de recuperation/renouvellement de cookie -- verifie ou reimporte les cookies de session." % (_nm, ", ".join(_detail[_nm])),
                          {"site": _nm, "statut": "stats N/A", "stats": _stats_of(_nm)}, _lch("na"))
        # v165 : nouveaux evenements (matrice), chacun avec sa memoire anti-repetition
        mem = {}
        if "down" in new_events:
            for _nm in [n for n in down if n not in (cfg.get("_last_down") or [])]:
                _emit("Site injoignable : %s (le site ne repond pas : reseau, delai, erreur serveur ou Cloudflare)." % _nm,
                      {"site": _nm, "statut": "injoignable", "stats": _stats_of(_nm)}, _chs("down"))
            mem["_last_down"] = down
        if "fl" in new_events or "invit" in new_events:   # v190 : signal releve par la collecte (sig_*) ou case cochee a la main
            sig = {"fl": [], "invit": []}
            for s in sites:
                if not s.get("ok", True):
                    continue
                nm = s.get("name", s.get("slug", "?")); d = _stats_dict(s.get("stats") or s.get("stats_json") or {}); t = _ui_tracker(nm)
                for _ev in ("fl", "invit"):
                    v = d.get("sig_" + _ev)
                    if t[_ev] or (isinstance(v, str) and v.strip() and v.strip().upper() not in ("N/A", "FALSE", "0", "NON", "NO", "NONE", "NULL")):
                        sig[_ev].append(nm)
            for _ev, lab in (("fl", "Freeleech actif"), ("invit", "Invitations ouvertes")):
                if _ev not in new_events:
                    continue
                for _nm in [n for n in sorted(sig[_ev]) if n not in (cfg.get("_last_" + _ev) or [])]:
                    _emit("%s sur %s." % (lab, _nm), {"site": _nm, "statut": lab.lower(), "stats": _stats_of(_nm)}, _chs(_ev))
                mem["_last_" + _ev] = sorted(set(sig[_ev]) | {n for n in (cfg.get("_last_" + _ev) or []) if n in failed})   # v226
        if "ratio" in new_events or "mp" in new_events or "grade" in new_events:
            low, mps, ranks = [], [], {}
            for s in sites:
                if not s.get("ok", True):
                    continue
                nm = s.get("name", s.get("slug", "?")); d = _stats_dict(s.get("stats") or s.get("stats_json") or {})
                t = _ui_tracker(nm); r = _site_ratio(d)
                if t["ratioAlert"] and r is not None and r != float("inf") and r < t["min"]:
                    low.append(nm)
                if s.get("alert"):
                    mps.append(nm)
                rg = _site_rang(d)
                if rg:
                    ranks[nm] = rg
            if "ratio" in new_events:
                for _nm in [n for n in sorted(low) if n not in (cfg.get("_last_ratio_low") or [])]:
                    t = _ui_tracker(_nm); r = _site_ratio(_stats_dict((_by.get(_nm) or {}).get("stats")))
                    _emit("Ratio sous le minimum sur %s : %.2f (minimum %.1f)." % (_nm, r, t["min"]),
                          {"site": _nm, "statut": "ratio bas", "stats": _stats_of(_nm)}, _chs("ratio"))
                mem["_last_ratio_low"] = sorted(set(low) | {n for n in (cfg.get("_last_ratio_low") or []) if n in failed})   # v226
            if "mp" in new_events:
                for _nm in [n for n in sorted(mps) if n not in (cfg.get("_last_mp") or [])]:
                    _emit("Message prive non lu sur %s." % _nm, {"site": _nm, "statut": "message prive", "stats": _stats_of(_nm)}, _chs("mp"))
                mem["_last_mp"] = sorted(set(mps) | {n for n in (cfg.get("_last_mp") or []) if n in failed})   # v226
            if "grade" in new_events:
                old = cfg.get("_last_ranks")
                if isinstance(old, dict):   # premier passage : on memorise seulement
                    for _nm, rg in sorted(ranks.items()):
                        if old.get(_nm) and old[_nm] != rg:
                            _emit("Changement de grade sur %s : %s -> %s." % (_nm, old[_nm], rg),
                                  {"site": _nm, "statut": "grade", "stats": _stats_of(_nm)}, _chs("grade"))
                merged = dict(old) if isinstance(old, dict) else {}
                merged.update(ranks)
                mem["_last_ranks"] = merged
        # (les envois sont faits au fil de l'eau par _emit ci-dessus, par site)
        upd = dict(mem)
        upd["_last_failed"] = failed
        if cfg.get("on_stats_na"):
            upd["_last_stats_na"] = na_sites
        _alerts_merge_mem(upd)
    except Exception as e:   # v226 : plus de panne silencieuse
        _alert_log("evaluation des alertes : erreur %s : %s" % (e.__class__.__name__, str(e)[:200]))


# ===================== v166 : INTEGRATIONS RADARR / SONARR =====================
# Adresse + cle API stockees cote serveur (data/integrations.json, 0600). La cle ne sort JAMAIS :
# le navigateur ne recoit qu'un indicateur key_set. Toutes les requetes (recherche, ajout, file)
# passent par ici, en API v3 (Radarr v3+, Sonarr v3 et v4).
INTEG_FILE = os.path.join(BASE, "data", "integrations.json")
INTEG_KINDS = ("radarr", "sonarr", "lidarr", "readarr", "whisparr", "prowlarr", "bazarr")   # v211 : tous les outils *arr
ARR_SEARCH = ("radarr", "sonarr")   # recherche et ajout depuis l'en-tete
ARR_API = {"radarr": "v3", "sonarr": "v3", "whisparr": "v3", "lidarr": "v1", "readarr": "v1", "prowlarr": "v1", "bazarr": ""}


def _kcfg(kind, c):
    return dict(c or {}, api=ARR_API.get(kind, "v3"))


class IntegError(Exception):
    pass


def read_integ():
    try:
        d = json.load(open(INTEG_FILE, encoding="utf-8"))
        return d if isinstance(d, dict) else {}
    except Exception:
        return {}


def write_integ(d):
    atomic_write_json(INTEG_FILE, d, 0o600, indent=2)   # v226
    try:
        os.chmod(INTEG_FILE, 0o600)
    except Exception:
        pass


def integ_public():
    d, out = read_integ(), {}
    for k in INTEG_KINDS:
        c = d.get(k) or {}
        out[k] = {"enabled": bool(c.get("enabled")), "url": c.get("url", ""), "key_set": bool(c.get("key")),
                  "profile": c.get("profile"), "root": c.get("root", ""), "lang": c.get("lang"),
                  "profiles": c.get("profiles") or [], "roots": c.get("roots") or [], "version": c.get("version", "")}
    return out


def _clean_url(u):
    u = (u or "").strip().rstrip("/")
    if u and (not re.match(r"^https?://[^\s/]+", u, re.I) or _url_bad(u)):   # v227 : sans espace, antislash ni identifiants
        raise IntegError("adresse invalide : http:// ou https:// attendu, sans espace, antislash ni identifiant")
    return u


def _arr(cfg, method, path, params=None, body=None, timeout=12):
    import urllib.request, urllib.error
    from urllib.parse import urlencode
    url, key = (cfg.get("url") or "").rstrip("/"), cfg.get("key") or ""
    if not url or not key:
        raise IntegError("adresse ou cle API manquante")
    api = cfg.get("api", "v3")
    full = url + "/api/" + ((api + "/") if api else "") + path + (("?" + urlencode(params)) if params else "")
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(full, data=data, method=method)
    req.add_header("X-Api-Key", key); req.add_header("Accept", "application/json")
    if data is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with _SAFE_OPENER.open(req, timeout=timeout) as r:
            raw = r.read().decode("utf-8", "replace")
            return json.loads(raw) if raw.strip() else None
    except urllib.error.HTTPError as e:
        if e.code == 401:
            raise IntegError("cle API refusee (HTTP 401)")
        detail = ""
        try:
            j = json.loads(e.read().decode("utf-8", "replace"))
            if isinstance(j, list) and j and isinstance(j[0], dict):
                detail = j[0].get("errorMessage") or ""
            elif isinstance(j, dict):
                detail = j.get("message") or ""
        except Exception:
            pass
        raise IntegError("HTTP %d%s" % (e.code, (" : " + str(detail)[:160]) if detail else ""))
    except urllib.error.URLError as e:
        raise IntegError("injoignable (%s)" % str(getattr(e, "reason", e))[:120])
    except Exception as e:
        raise IntegError("erreur %s" % e.__class__.__name__)


def _dest(u):
    """v201 : (hote, port, schema) d'une adresse, pour savoir si un secret enregistre change de destination.
    v227 : port par defaut du schema (https://x et https://x:443 sont la meme destination) ; schema vide sans « :// »."""
    u = str(u or "").strip()
    try:
        has = re.match(r"^[a-z][a-z0-9+.-]*://", u, re.I)
        x = urlparse(u if has else "http://" + u)
        sch = (x.scheme or "").lower() if has else ""
        return ((x.hostname or "").lower(), x.port or {"http": 80, "https": 443}.get(sch), sch)
    except Exception:
        return ("", None, "")


def _moved(old, new):
    """Vrai si la destination change : le secret enregistre ne doit pas la suivre sans etre saisi de nouveau.
    v227 : aussi depuis une adresse vide (vider puis changer l'adresse ne fait plus suivre le secret), et de https a http."""
    o, n = str(old or "").strip(), str(new or "").strip()
    if not o and not n:
        return False
    do, dn = _dest(o), _dest(n)
    if (do[0], do[1] if do[2] and dn[2] else None) != (dn[0], dn[1] if do[2] and dn[2] else None):
        return True
    return do[2] == "https" and dn[2] == "http"


def _url_bad(u):
    """v227 : adresse refusee si elle n'est pas en http(s) ou si un autre analyseur pourrait la lire autrement : espace,
    antislash, caractere de controle, identifiants dans l'adresse (« user@hote »)."""
    u = str(u or "")
    if not u.strip():
        return False
    if re.search(r"[\s\\\x00-\x1f\x7f]", u) or not re.match(r"^https?://", u, re.I):
        return True
    try:
        net = urlparse(u).netloc
    except Exception:
        return True
    return (not net) or "@" in net


def _site_urls(d):
    """v227 : toutes les adresses d'un site (url, …_url, pre_visit_urls) : celles que la collecte peut visiter avec la session."""
    out = []
    for k, v in (d or {}).items():
        if (k == "url" or k.endswith("_url")) and isinstance(v, str) and v.strip():
            out.append((k, v))   # telle quelle : un espace autour de l'adresse est refuse par _url_bad
        elif k == "pre_visit_urls" and isinstance(v, list):
            out += [(k, str(x)) for x in v if str(x).strip()]
    return out


_REDACT = [
    (re.compile(r"((?:TOTP|2FA|MFA|code)[^\n]{0,40}?)\b\d{6,8}\b", re.I), r"\1••••••"),           # codes a usage unique
    (re.compile(r"\b[a-f0-9]{32,}\b", re.I), "••••"),                                                 # passkeys, jetons hexadecimaux
    (re.compile(r"((?:passkey|token|api_?key|apikey|auth|key|sid|session|secret|password|pwd)=)[^&\s\"']+", re.I), r"\1***"),
    (re.compile(r"((?:authorization|x-api-key|cookie)\s*[:=]\s*)[^\n\"']+", re.I), r"\1***"),
    (re.compile(r"(bearer\s+)[A-Za-z0-9._~+/=-]{8,}", re.I), r"\1***"),
]


def _redact(t):
    """v227 : retire d'un texte affiche (journaux, resultat d'un test, message d'echec) les codes 2FA, passkeys, jetons
    et en-tetes d'authentification. Le fichier sur disque n'est pas modifie : seul ce qui sort vers le navigateur."""
    t = str(t or "")
    for rx, rep in _REDACT:
        t = rx.sub(rep, t)
    return t


import urllib.request as _ureq


class _NoCredRedirect(_ureq.HTTPRedirectHandler):
    """v227 : une redirection vers une autre destination (hote, port ou schema) n'emporte ni cle d'API, ni
    Authorization, ni cookie (urllib les recopiait : un outil *arr ou un webhook redirige les envoyait ailleurs)."""
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        new = _ureq.HTTPRedirectHandler.redirect_request(self, req, fp, code, msg, headers, newurl)
        if new is not None and _dest(newurl) != _dest(req.full_url):
            for h in list(new.headers):
                if h.lower() in ("authorization", "x-api-key", "cookie", "proxy-authorization"):
                    del new.headers[h]
            for h in list(new.unredirected_hdrs):
                if h.lower() in ("authorization", "x-api-key", "cookie", "proxy-authorization"):
                    del new.unredirected_hdrs[h]
        return new


_SAFE_OPENER = _ureq.build_opener(_NoCredRedirect)


def _same_site(u, ref):
    """v227 : l'adresse u est sur le site de ref (meme hote, ou un sous-domaine de son domaine)."""
    h, r = _dest(u)[0], _dest(ref)[0]
    if not h or not r:
        return False
    base = ".".join(r.split(".")[-2:])
    return h == r or h == base or h.endswith("." + base)


def integ_save(data):
    kind = data.get("kind")
    if kind not in INTEG_KINDS:
        raise IntegError("integration inconnue")
    d = read_integ(); cur = dict(d.get(kind) or {})
    if "url" in data:
        _nu = _clean_url(data.get("url"))
        if _moved(cur.get("url"), _nu) and not data.get("key"):
            cur.pop("key", None)   # v201 : la cle ne suit pas une nouvelle adresse
        cur["url"] = _nu
    if data.get("key"):
        cur["key"] = str(data["key"]).strip()
    if "enabled" in data:
        cur["enabled"] = bool(data.get("enabled"))
    if "profile" in data:
        cur["profile"] = int(data["profile"]) if str(data.get("profile") or "").isdigit() else None
    if "root" in data:
        cur["root"] = str(data.get("root") or "")[:400]
    if "lang" in data:
        cur["lang"] = int(data["lang"]) if str(data.get("lang") or "").isdigit() else None
    if data.get("forget"):
        cur = {}
    d[kind] = cur
    write_integ(d)
    return integ_public()


_INTEG_LOCK = threading.RLock()


def _integ_locked(fn):
    def w(*a, **k):
        with _INTEG_LOCK:
            return fn(*a, **k)
    w.__name__ = fn.__name__
    return w


def _integ_put(kind, upd):
    """v226 : apres un test (appels reseau de plusieurs secondes), seuls les champs appris sont ecrits, sur le fichier
    relu sous verrou : un reglage d'une autre integration ou d'un client torrent fait entre-temps n'est plus perdu."""
    with _INTEG_LOCK:
        d = read_integ(); x = dict(d.get(kind) or {}); x.update(upd); d[kind] = x; write_integ(d)


def integ_test(data):
    """Teste l'adresse et la cle (fournies, sinon enregistrees), puis memorise version, profils et dossiers."""
    kind = data.get("kind")
    if kind not in INTEG_KINDS:
        raise IntegError("integration inconnue")
    d = read_integ(); cur = dict(d.get(kind) or {})
    cfg = {"url": _clean_url(data.get("url")) if data.get("url") else cur.get("url", ""), "key": (data.get("key") or "").strip() or cur.get("key", "")}
    if not (data.get("key") or "").strip() and _moved(cur.get("url"), cfg["url"]):
        raise IntegError("nouvelle adresse : saisis de nouveau la cle API (elle n'est pas envoyee a une autre adresse)")
    if kind not in ARR_SEARCH:   # v211 : Lidarr, Readarr, Whisparr, Prowlarr, Bazarr : adresse, cle et version
        st = _arr(_kcfg(kind, cfg), "GET", "system/status") or {}
        ver = str(st.get("version") or (st.get("data") or {}).get("bazarr_version") or "")[:40] if isinstance(st, dict) else ""
        _integ_put(kind, dict(cfg, version=ver)); _ARR_FEED["data"] = None
        return {"version": ver, "profiles": [], "roots": [], "langs": []}
    st = _arr(cfg, "GET", "system/status") or {}
    profiles = [{"id": p.get("id"), "name": p.get("name")} for p in (_arr(cfg, "GET", "qualityprofile") or []) if isinstance(p, dict)]
    roots = [{"path": r.get("path"), "free": r.get("freeSpace")} for r in (_arr(cfg, "GET", "rootfolder") or []) if isinstance(r, dict)]
    langs = []
    if kind == "sonarr":
        try:   # Sonarr v3 seulement (supprime en v4)
            langs = [{"id": p.get("id"), "name": p.get("name")} for p in (_arr(cfg, "GET", "languageprofile") or []) if isinstance(p, dict)]
        except IntegError:
            langs = []
    upd = dict(cfg, version=str(st.get("version") or ""), profiles=profiles, roots=roots)
    if not cur.get("profile") and profiles:
        upd["profile"] = profiles[0]["id"]
    if not cur.get("root") and roots:
        upd["root"] = roots[0]["path"]
    if langs and not cur.get("lang"):
        upd["lang"] = langs[0]["id"]
    _integ_put(kind, upd)
    return {"version": upd["version"], "profiles": profiles, "roots": roots, "langs": langs}


def integ_search(kind, q):
    c = (read_integ().get(kind) or {})
    if kind not in ARR_SEARCH or not c.get("enabled"):
        raise IntegError("integration non activee")
    q = (q or "").strip()[:120]
    if len(q) < 2:
        return []
    res = _arr(c, "GET", "movie/lookup" if kind == "radarr" else "series/lookup", {"term": q}) or []
    out = []
    for o in res[:12]:
        if not isinstance(o, dict):
            continue
        ext = o.get("tmdbId") if kind == "radarr" else o.get("tvdbId")
        if not ext:
            continue
        out.append({"title": o.get("title") or "", "year": o.get("year") or None, "id": ext,
                    "have": bool(o.get("id")) or bool(o.get("path")),
                    "overview": (o.get("overview") or "")[:220],
                    "seasons": len(o.get("seasons") or []) if kind == "sonarr" else None})
    return out


def integ_add(kind, ext_id):
    c = (read_integ().get(kind) or {})
    if kind not in ARR_SEARCH or not c.get("enabled"):
        raise IntegError("integration non activee")
    if not str(ext_id or "").isdigit():
        raise IntegError("identifiant invalide")
    if not c.get("profile") or not c.get("root"):
        raise IntegError("profil de qualite ou dossier racine non choisi (Configuration > Integrations)")
    if kind == "radarr":
        m = _arr(c, "GET", "movie/lookup/tmdb", {"tmdbId": ext_id})
        if not isinstance(m, dict) or not m.get("title"):
            raise IntegError("film introuvable")
        if m.get("id"):
            raise IntegError("deja dans Radarr")
        m.update({"qualityProfileId": c["profile"], "rootFolderPath": c["root"], "monitored": True,
                  "minimumAvailability": m.get("minimumAvailability") or "released", "addOptions": {"searchForMovie": True}})
        r = _arr(c, "POST", "movie", body=m)
        return (r or {}).get("title") or m["title"]
    lst = _arr(c, "GET", "series/lookup", {"term": "tvdb:%s" % ext_id}) or []
    s = lst[0] if lst and isinstance(lst[0], dict) else None
    if not s or not s.get("title"):
        raise IntegError("serie introuvable")
    if s.get("id"):
        raise IntegError("deja dans Sonarr")
    s.update({"qualityProfileId": c["profile"], "rootFolderPath": c["root"], "monitored": True, "seasonFolder": True,
              "addOptions": {"monitor": "all", "searchForMissingEpisodes": True}})
    if c.get("lang"):
        s["languageProfileId"] = c["lang"]
    r = _arr(c, "POST", "series", body=s)
    return (r or {}).get("title") or s["title"]


def integ_queue():
    d, out, errs = read_integ(), [], {}
    for kind in INTEG_KINDS:
        c = d.get(kind) or {}
        if not (c.get("enabled") and c.get("url") and c.get("key")):
            continue
        try:
            if kind in ("prowlarr", "bazarr"):
                continue
            p = dict({"page": 1, "pageSize": 20}, **_ARR_INC[kind])
            j = _arr(_kcfg(kind, c), "GET", "queue", p, timeout=8) or {}
            for r in (j.get("records") if isinstance(j, dict) else j) or []:
                if not isinstance(r, dict):
                    continue
                size, left = r.get("size") or 0, r.get("sizeleft") or 0
                _t, _s = _arr_title(kind, r)
                title = (_t + (" " + _s.split(" · ")[0] if _s and kind != "radarr" else "")) or r.get("title") or ""
                out.append({"kind": kind, "title": title, "pct": round((1 - left / size) * 100, 1) if size else None,
                            "status": r.get("trackedDownloadState") or r.get("status") or "", "timeleft": r.get("timeleft") or ""})
        except IntegError as e:
            errs[kind] = str(e)
    return out, errs



# ===================== v207 : RADARR ET SONARR — DERNIERS AJOUTS ET MANQUANTS =====================
_ARR_FEED = {"t": 0.0, "data": None}
_ARR_FEED_LOCK = threading.Lock()


_ARR_INC = {"radarr": {"includeMovie": "true"}, "sonarr": {"includeSeries": "true", "includeEpisode": "true"},
            "whisparr": {"includeSeries": "true", "includeEpisode": "true"}, "lidarr": {"includeArtist": "true", "includeAlbum": "true"},
            "readarr": {"includeAuthor": "true", "includeBook": "true"}}
_ARR_MISS_SORT = {"radarr": "movieMetadata.digitalRelease", "sonarr": "episodes.airDateUtc", "whisparr": "episodes.airDateUtc",
                  "lidarr": "albums.releaseDate", "readarr": "books.releaseDate"}


def _arr_title(kind, r):
    if kind == "radarr":
        m = r.get("movie") or r
        return (m.get("title") or r.get("sourceTitle") or "")[:160], (str(m.get("year")) if m.get("year") else "")
    if kind == "lidarr":
        a, al = r.get("artist") or {}, r.get("album") or (r if r.get("albumType") or r.get("artistId") else {})
        return (a.get("artistName") or (al.get("artist") or {}).get("artistName") or r.get("sourceTitle") or "")[:160], (al.get("title") or "")[:120]
    if kind == "readarr":
        a, b = r.get("author") or {}, r.get("book") or (r if r.get("authorId") else {})
        return (b.get("title") or r.get("sourceTitle") or "")[:160], (a.get("authorName") or (b.get("author") or {}).get("authorName") or "")[:120]
    s, ep = r.get("series") or {}, r.get("episode") or r
    t = (s.get("title") or r.get("sourceTitle") or "")[:160]
    sub = ""
    if ep.get("seasonNumber") is not None and ep.get("episodeNumber") is not None:
        sub = "S%02dE%02d" % (ep["seasonNumber"], ep["episodeNumber"]) + ((" · " + ep["title"][:80]) if ep.get("title") else "")
    return t, sub


def _feed_other(kind, c):
    """v211 : Prowlarr (indexeurs en echec) et Bazarr (sous-titres manquants)."""
    res = {"recent": [], "missing": [], "missingTotal": None, "errors": {}}
    try:
        if kind == "prowlarr":
            idx = {i.get("id"): i.get("name") for i in (_arr(c, "GET", "indexer", None, timeout=10) or []) if isinstance(i, dict)}
            bad = [s for s in (_arr(c, "GET", "indexerstatus", None, timeout=10) or []) if isinstance(s, dict)]
            res["missing"] = [{"title": str(idx.get(s.get("indexerId")) or "indexeur %s" % s.get("indexerId"))[:120],
                               "sub": "en echec depuis le %s" % str(s.get("initialFailure") or s.get("mostRecentFailure") or "")[:10],
                               "date": s.get("disabledTill") or ""} for s in bad][:20]
            res["missingTotal"] = len(bad); res["indexers"] = len(idx)
        else:
            tot = 0
            for path, isep in (("episodes/wanted", True), ("movies/wanted", False)):
                j = _arr(c, "GET", path, {"start": 0, "length": 15}, timeout=10) or {}
                for r in (j.get("data") or [])[:15]:
                    if not isinstance(r, dict):
                        continue
                    langs = ", ".join(str((m or {}).get("name") or (m or {}).get("code2") or "") for m in (r.get("missing_subtitles") or []) if m)[:60]
                    t = (r.get("seriesTitle") or r.get("title") or "")[:160]
                    sub = ((str(r.get("episode_number") or "") + " · " + str(r.get("episodeTitle") or "")).strip(" ·") if isep else "film")[:120]
                    res["missing"].append({"title": t, "sub": sub + (" · manque : " + langs if langs else ""), "date": ""})
                tot += int(j.get("total") or 0)
            res["missingTotal"] = tot
    except IntegError as e:
        res["errors"]["missing"] = str(e)
    return res


def integ_feed(force=False):
    """Derniers ajouts (imports termines) et elements manquants de Radarr et Sonarr. Lecture seule, 2 min de cache."""
    import time as _t
    with _ARR_FEED_LOCK:
        if not force and _ARR_FEED["data"] is not None and _t.time() - _ARR_FEED["t"] < 120:
            return _ARR_FEED["data"]
        d, out = read_integ(), {}
        for kind in INTEG_KINDS:
            c = d.get(kind) or {}
            if not (c.get("enabled") and c.get("url") and c.get("key")):
                continue
            if kind in ("prowlarr", "bazarr"):
                out[kind] = _feed_other(kind, _kcfg(kind, c))
                continue
            c = _kcfg(kind, c)
            inc = _ARR_INC[kind]
            res = {"recent": [], "missing": [], "missingTotal": None, "errors": {}}
            try:
                hp = dict({"page": 1, "pageSize": 50, "sortKey": "date", "sortDirection": "descending"}, **inc)
                if kind in ("radarr", "sonarr", "whisparr"):
                    hp["eventType"] = 3
                j = _arr(c, "GET", "history", hp, timeout=10) or {}
                seen = set()
                for r in (j.get("records") if isinstance(j, dict) else j) or []:
                    if not isinstance(r, dict):
                        continue
                    if isinstance(r.get("eventType"), str) and "imported" not in r["eventType"].lower():
                        continue
                    t, sub = _arr_title(kind, r)
                    if (t, sub) in seen:
                        continue
                    seen.add((t, sub))
                    q = ((r.get("quality") or {}).get("quality") or {}).get("name") or ""
                    res["recent"].append({"title": t, "sub": sub, "date": r.get("date") or "", "quality": q[:40]})
                    if len(res["recent"]) >= 20:
                        break
            except IntegError as e:
                res["errors"]["recent"] = str(e)
            try:
                p = dict({"page": 1, "pageSize": 20, "sortDirection": "descending", "monitored": "true"}, **inc)
                p["sortKey"] = _ARR_MISS_SORT[kind]
                try:
                    j = _arr(c, "GET", "wanted/missing", p, timeout=10) or {}
                    recs, tot = (j.get("records") or []), j.get("totalRecords")
                except IntegError:
                    if kind != "radarr":
                        raise
                    # anciennes versions de Radarr : la liste des films, filtree
                    allm = _arr(c, "GET", "movie", None, timeout=15) or []
                    recs = [m for m in allm if isinstance(m, dict) and m.get("monitored") and not m.get("hasFile") and m.get("isAvailable")]
                    recs.sort(key=lambda m: m.get("digitalRelease") or m.get("physicalRelease") or m.get("inCinemas") or "", reverse=True)
                    tot = len(recs); recs = recs[:20]
                for r in recs:
                    if not isinstance(r, dict):
                        continue
                    t, sub = _arr_title(kind, r)
                    dt = (r.get("airDateUtc") or "") if kind in ("sonarr", "whisparr") else (r.get("releaseDate") or "") if kind in ("lidarr", "readarr") else (r.get("digitalRelease") or r.get("physicalRelease") or r.get("inCinemas") or "")
                    res["missing"].append({"title": t, "sub": sub, "date": dt})
                res["missingTotal"] = tot
            except IntegError as e:
                res["errors"]["missing"] = str(e)
            out[kind] = res
        _ARR_FEED.update(t=_t.time(), data=out)
        return out


# ===================== v185 : VERIFICATION D'UN SITE AVANT SON AJOUT =====================
# Une seule requete GET sur la page d'accueil (aucune connexion, aucun identifiant) : nom de domaine,
# HTTPS, protection anti-robot, formulaire ou lien de connexion, indices de plateforme.
def _probe_via_proxy(host, px, add, checks):
    """v199 : la page d'accueil lue a travers le proxy (requests ; SOCKS par PySocks). Tuple lu, ou dict d'echec."""
    import requests
    u = proxy_url(px)
    try:
        r = requests.get("https://%s/" % host, proxies={"http": u, "https": u}, timeout=20, allow_redirects=True,
                         headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0",
                                  "Accept": "text/html,application/xhtml+xml", "Accept-Language": "fr,en;q=0.8"})
        return r.text[:400000], r.status_code, r.url, {k.lower(): v for k, v in r.headers.items()}, True
    except requests.exceptions.SSLError:
        add("HTTPS valide", False, "certificat refuse (a travers le proxy)")
    except requests.exceptions.ProxyError as e:
        add("Le site repond", False, "refuse par le proxy (identifiants ?)" if "407" in str(e) else "le proxy n'a pas pu joindre le site")
    except Exception as e:
        m = str(e).lower()
        add("Le site repond", False, "module PySocks absent : redeployer Malinois" if "socks" in m and "depend" in m else "injoignable a travers le proxy (%s)" % e.__class__.__name__)
    return {"host": host, "checks": checks, "ok": False}


def _probe_direct(host, add, checks):
    import ssl, urllib.request, urllib.error
    req = urllib.request.Request("https://%s/" % host, headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0",
                                                                 "Accept": "text/html,application/xhtml+xml", "Accept-Language": "fr,en;q=0.8"})
    body, status, final, hdrs, tls = "", 0, "", {}, True
    try:
        with _SAFE_OPENER.open(req, timeout=15) as r:
            status, final, hdrs = r.status, r.geturl(), {k.lower(): v for k, v in r.headers.items()}
            body = r.read(400000).decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        status, final, hdrs = e.code, e.geturl() or "", {k.lower(): v for k, v in (e.headers or {}).items()}
        try:
            body = e.read(200000).decode("utf-8", "replace")
        except Exception:
            body = ""
    except urllib.error.URLError as e:
        reason = getattr(e, "reason", e)
        if isinstance(reason, ssl.SSLError) or "CERTIFICATE" in str(reason).upper():
            tls = False; add("HTTPS valide", False, "certificat refuse : %s" % str(reason)[:100])
        else:
            add("Le site repond", False, "injoignable : %s" % str(reason)[:100])
        return None, 0, "", {}, False
    except Exception as e:
        add("Le site repond", False, "erreur %s" % e.__class__.__name__)
        return None, 0, "", {}, False
    return body, status, final, hdrs, tls


def site_probe(raw, proxy_id=""):
    import socket, ssl, urllib.request, urllib.error
    u = (raw or "").strip()
    if not re.match(r"^https?://", u, re.I):
        u = "https://" + u
    host = (urlparse(u).hostname or "").lower()
    if not host or "." not in host or not re.match(r"^[a-z0-9.-]+$", host):
        raise IntegError("adresse invalide : un domaine comme tracker.exemple.org est attendu")
    checks = []
    def add(lab, ok, detail="", warn=False):
        checks.append({"label": lab, "ok": ok, "detail": detail, "warn": warn})
    px = None
    if not proxy_id and proxies_required():
        raise IntegError(_NO_DIRECT)
    if proxy_id:   # v199 : verification a travers le proxy choisi ; s'il ne repond pas, rien ne part vers le site
        px = next((x for x in read_proxies() if x["id"] == proxy_id), None)
        if not px:
            raise IntegError("proxy introuvable (supprime ?)")
        try:
            socket.create_connection((px["host"], int(px["port"])), 8).close()
            add("Le proxy repond", True, "%s (%s:%s)" % (px.get("name", ""), px["host"], px["port"]))
        except Exception as e:
            add("Le proxy repond", False, "%s ne repond pas (%s) : rien n'a ete envoye au site" % (px.get("name", ""), e.__class__.__name__))
            return {"host": host, "checks": checks, "ok": False}
    try:
        ips = sorted({a[4][0] for a in socket.getaddrinfo(host, 443, proto=socket.IPPROTO_TCP)})
        add("Le nom de domaine repond", True, host)
    except Exception:
        if not px:
            add("Le nom de domaine repond", False, "domaine introuvable (%s)" % host)
            return {"host": host, "checks": checks, "ok": False}
        add("Le nom de domaine repond", True, "resolu par le proxy")
    if px:
        got = _probe_via_proxy(host, px, add, checks)
        if isinstance(got, dict):
            return got
        body, status, final, hdrs, tls = got
    elif proxies_required():
        raise IntegError(_NO_DIRECT)
    else:
        body, status, final, hdrs, tls = _probe_direct(host, add, checks)
        if body is None:
            return {"host": host, "checks": checks, "ok": False}
    add("HTTPS valide", tls, "certificat valide")
    low = body.lower()
    cf = "cf-ray" in hdrs or "cloudflare" in (hdrs.get("server", "")).lower()
    chall = cf and (status in (403, 503) or "just a moment" in low or "cf-chl" in low or "challenge-platform" in low)
    ddg = "ddos-guard" in (hdrs.get("server", "")).lower()
    add("Protection anti-robot", True, ("Cloudflare avec defi : connexion par cookies conseillee" if chall else ("Cloudflare (sans defi visible)" if cf else ("DDoS-Guard" if ddg else "aucune detectee"))))
    login = ""
    if re.search(r"<input[^>]+type=[\"']?password", low):
        login = urlparse(final).path or "/"
    else:
        m = re.search(r"href=[\"']([^\"'#]*(?:login|connexion|signin|sign-in|account-login)[^\"'#]*)[\"']", body, re.I)
        if m:
            login = m.group(1)[:120]
    add("Page de connexion", True, ("formulaire trouve : %s" % login) if login else ("cachee derriere le defi Cloudflare" if chall else "pas trouvee sur l'accueil : a preciser"), warn=not login and not chall)
    plat = ""
    sc = (hdrs.get("set-cookie", "") or "").lower()
    if "laravel_session" in sc or "unit3d" in low:
        plat = "UNIT3D"
    elif "gazelle" in low or "torrents.php" in low and "ajax.php" in low:
        plat = "Gazelle"
    elif "asp.net" in (hdrs.get("x-powered-by", "") + hdrs.get("x-aspnet-version", "")).lower() or "__requestverificationtoken" in low:
        plat = "ASP.NET"
    elif "xbtit" in low:
        plat = "xbtit"
    elif "tbdev" in low or "takelogin.php" in low:
        plat = "TBDev"
    add("Plateforme", True, plat or "non reconnue : formulaire classique")
    return {"host": host, "checks": checks, "ok": all(c["ok"] for c in checks), "status": status, "cloudflare": bool(chall), "login": login, "platform": plat}


# ===================== v179 : CLIENTS TORRENT (rTorrent/ruTorrent, qBittorrent) =====================
# Affichage seul : Malinois lit la liste des torrents, n'en ajoute ni n'en arrete aucun.
# Identifiants dans data/integrations.json (0600) ; le mot de passe ne revient jamais au navigateur.
TC_KINDS = ("rtorrent", "qbittorrent")
TC_RT_PATH = "/rutorrent/plugins/httprpc/action.php"
_TC_CACHE = {"t": 0.0, "data": None}
_TC_LOCK = threading.Lock()


def tc_public():
    d, out = read_integ(), {}
    for k in TC_KINDS:
        c = d.get(k) or {}
        out[k] = {"enabled": bool(c.get("enabled")), "url": c.get("url", ""), "user": c.get("user", ""),
                  "path": c.get("path") or (TC_RT_PATH if k == "rtorrent" else ""), "pass_set": bool(c.get("pass")),
                  "version": c.get("version", ""), "count": c.get("count")}
    return out


def tc_save(data):
    kind = data.get("kind")
    if kind not in TC_KINDS:
        raise IntegError("client inconnu")
    d = read_integ(); cur = dict(d.get(kind) or {})
    if data.get("forget"):
        d.pop(kind, None); write_integ(d); _TC_CACHE["data"] = None
        return tc_public()
    if "url" in data:
        _nu = _clean_url(data.get("url"))
        if _moved(cur.get("url"), _nu) and not data.get("pass"):
            cur.pop("pass", None)   # v201 : le mot de passe ne suit pas une nouvelle adresse
        cur["url"] = _nu
    if "user" in data:
        cur["user"] = str(data.get("user") or "").strip()[:200]
    if data.get("pass"):
        cur["pass"] = str(data.get("pass"))[:500]
    if "path" in data and kind == "rtorrent":
        p = str(data.get("path") or "").strip() or TC_RT_PATH
        if not p.startswith("/") or re.search(r"\s", p):
            raise IntegError("chemin XML-RPC invalide : il commence par /")
        cur["path"] = p[:300]
    if "enabled" in data:
        cur["enabled"] = bool(data.get("enabled"))
    d[kind] = cur; write_integ(d); _TC_CACHE["data"] = None
    return tc_public()




# v226 : enregistrements d'integrations et de clients torrent : un a la fois (meme fichier integrations.json)
integ_save = _integ_locked(integ_save)
tc_save = _integ_locked(tc_save)

def _tc_http(req, timeout, what):
    import urllib.request, urllib.error
    try:
        with _SAFE_OPENER.open(req, timeout=timeout) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            raise IntegError("identifiants refuses (HTTP %d)" % e.code)
        if e.code == 404:
            raise IntegError("%s introuvable a cette adresse (HTTP 404)" % what)
        raise IntegError("HTTP %d" % e.code)
    except urllib.error.URLError as e:
        raise IntegError("injoignable (%s)" % str(getattr(e, "reason", e))[:120])
    except IntegError:
        raise
    except Exception as e:
        raise IntegError("erreur %s" % e.__class__.__name__)


def _rt_call(cfg, method, *params, timeout=20):
    import urllib.request, xmlrpc.client
    if not cfg.get("url"):
        raise IntegError("adresse manquante")
    url = cfg["url"].rstrip("/") + (cfg.get("path") or TC_RT_PATH)
    req = urllib.request.Request(url, data=xmlrpc.client.dumps(tuple(params), method).encode("utf-8"), method="POST")
    req.add_header("Content-Type", "text/xml")
    if cfg.get("user"):
        tok = base64.b64encode(("%s:%s" % (cfg["user"], cfg.get("pass", ""))).encode("utf-8")).decode("ascii")
        req.add_header("Authorization", "Basic " + tok)
    raw = _tc_http(req, timeout, "point XML-RPC")
    try:
        return xmlrpc.client.loads(raw)[0][0]
    except xmlrpc.client.Fault as f:
        raise IntegError("rTorrent : %s" % str(f.faultString)[:160])
    except Exception:
        raise IntegError("reponse inattendue : ce chemin ne repond pas en XML-RPC (verifie le greffon httprpc de ruTorrent)")


_RT_FIELDS = ["d.hash=", "d.name=", "d.size_bytes=", "d.completed_bytes=", "d.up.rate=", "d.down.rate=", "d.ratio=",
              "d.up.total=", "d.state=", "d.is_active=", "d.complete=", "d.custom1=", "d.message="]
_RT_EXTRA = ["d.timestamp.finished=", "d.timestamp.started=", "d.tracker_domain="]


def _rt_torrents(cfg):
    try:
        rows, extra = _rt_call(cfg, "d.multicall2", "", "main", *(_RT_FIELDS + _RT_EXTRA)), True
    except IntegError as e:
        if "rTorrent :" not in str(e):
            raise
        rows, extra = _rt_call(cfg, "d.multicall2", "", "main", *_RT_FIELDS), False   # rTorrent < 0.9.7
    out = []
    for r in rows or []:
        try:
            sz, done, act, comp = int(r[2]), int(r[3]), int(r[9]), int(r[10])
            st = "err" if r[12] and not act else ("seed" if comp and act else ("down" if act else "pause"))
            out.append({"c": "rtorrent", "n": str(r[1])[:300], "sz": sz, "dn": done, "pct": round(done * 100.0 / sz, 1) if sz else 0,
                        "up": int(r[4]), "dl": int(r[5]), "ra": round(int(r[6]) / 1000.0, 3), "ut": int(r[7]), "st": st,
                        "lb": str(r[11])[:60], "fin": int(r[13]) if extra else 0, "add": int(r[14]) if extra else 0,
                        "tr": str(r[15])[:120] if extra else ""})
        except Exception:
            continue
    return out


def _qb_open(cfg, timeout=15):
    import urllib.request, urllib.error, http.cookiejar, http.client
    from urllib.parse import urlencode
    if not cfg.get("url"):
        raise IntegError("adresse manquante")
    base = cfg["url"].rstrip("/")
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()), _NoCredRedirect)   # v227
    def go(path, data=None):
        req = urllib.request.Request(base + path, data=urlencode(data).encode() if data is not None else None)
        req.add_header("Referer", base + "/"); req.add_header("Origin", base)
        try:
            with op.open(req, timeout=timeout) as r:
                return r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                raise IntegError("acces refuse (HTTP %d)" % e.code)
            if e.code == 404:
                raise IntegError("interface web de qBittorrent introuvable (HTTP 404)")
            raise IntegError("HTTP %d" % e.code)
        except urllib.error.URLError as e:
            raise IntegError("injoignable (%s)" % str(getattr(e, "reason", e))[:120])
        except (OSError, http.client.HTTPException) as e:   # v226 : delai de lecture, connexion coupee
            raise IntegError("injoignable (%s)" % (e.__class__.__name__.replace("Error", "") or "reseau"))
    if cfg.get("user") or cfg.get("pass"):
        if go("/api/v2/auth/login", {"username": cfg.get("user", ""), "password": cfg.get("pass", "")}).strip() != "Ok.":
            raise IntegError("identifiants refuses par qBittorrent")
    return go


_QB_ST = {"downloading": "down", "forcedDL": "down", "metaDL": "down", "stalledDL": "down", "queuedDL": "down",
          "uploading": "seed", "forcedUP": "seed", "stalledUP": "seed", "queuedUP": "seed",
          "pausedDL": "pause", "pausedUP": "pause", "stoppedDL": "pause", "stoppedUP": "pause",
          "checkingDL": "check", "checkingUP": "check", "checkingResumeData": "check", "moving": "check", "error": "err", "missingFiles": "err"}


def _qb_torrents(cfg):
    go = _qb_open(cfg)
    try:
        lst = json.loads(go("/api/v2/torrents/info"))
    except IntegError:
        raise
    except Exception:
        raise IntegError("reponse inattendue de qBittorrent")
    out = []
    for t in lst or []:
        try:
            tr = urlparse(t.get("tracker") or "").hostname or ""
            out.append({"c": "qbittorrent", "n": str(t.get("name", ""))[:300], "sz": int(t.get("size") or 0), "dn": int(t.get("completed") or 0),
                        "pct": round(float(t.get("progress") or 0) * 100, 1), "up": int(t.get("upspeed") or 0), "dl": int(t.get("dlspeed") or 0),
                        "ra": round(float(t.get("ratio") or 0), 3), "ut": int(t.get("uploaded") or 0), "st": _QB_ST.get(t.get("state"), "pause"),
                        "lb": str(t.get("category") or "")[:60], "fin": max(0, int(t.get("completion_on") or 0)), "add": int(t.get("added_on") or 0), "tr": tr[:120]})
        except Exception:
            continue
    return out


def tc_test(data):
    tc_save(dict(data, enabled=True) if data.get("kind") in TC_KINDS else data)
    kind = data.get("kind"); cfg = read_integ().get(kind) or {}
    try:
        if kind == "rtorrent":
            ver = str(_rt_call(cfg, "system.client_version"))[:40]; n = len(_rt_torrents(cfg))
        else:
            ver = (_qb_open(cfg)("/api/v2/app/version") or "").strip()[:40]; n = len(_qb_torrents(cfg))
    except IntegError:
        d = read_integ(); c = dict(d.get(kind) or {}); c["enabled"] = False; d[kind] = c; write_integ(d)
        raise
    d = read_integ(); c = dict(d.get(kind) or {}); c.update({"enabled": True, "version": ver, "count": n}); d[kind] = c; write_integ(d)
    _TC_CACHE["data"] = None
    return {"version": ver, "count": n}


def tc_torrents(force=False):
    import time as _t
    with _TC_LOCK:
        if not force and _TC_CACHE["data"] is not None and _t.time() - _TC_CACHE["t"] < 15:
            return _TC_CACHE["data"]
        d, allt, errs, on = read_integ(), [], {}, []
        for k in TC_KINDS:
            cfg = d.get(k) or {}
            if not cfg.get("enabled") or not cfg.get("url"):
                continue
            on.append(k)
            try:
                allt += _rt_torrents(cfg) if k == "rtorrent" else _qb_torrents(cfg)
            except IntegError as e:
                errs[k] = str(e)
        trk, per = {}, {}
        for t in allt:
            if t["tr"]:
                a = trk.setdefault(t["tr"], {"n": 0, "ut": 0, "sz": 0, "seed": 0, "down": 0, "up": 0}); a["n"] += 1; a["ut"] += t["ut"]; a["sz"] += t["sz"]
                a["up"] += t["up"]; a["seed"] += t["st"] == "seed"; a["down"] += t["st"] == "down"; per.setdefault(t["tr"], []).append(t)
        for tr, lst in per.items():   # v180 : les torrents les plus seedes de chaque tracker (page d'un site)
            trk[tr]["top"] = [{k: t[k] for k in ("n", "sz", "ut", "ra", "st", "pct", "fin")} for t in sorted(lst, key=lambda t: -t["ut"])[:10]]
        res = {"clients": on, "errors": errs, "updated": int(_t.time()),
               "totals": {"n": len(allt), "seed": sum(1 for t in allt if t["st"] == "seed"), "down": sum(1 for t in allt if t["st"] == "down"),
                          "up": sum(t["up"] for t in allt), "dl": sum(t["dl"] for t in allt), "ut": sum(t["ut"] for t in allt), "sz": sum(t["sz"] for t in allt)},
               "downloading": sorted([t for t in allt if t["st"] in ("down", "check") or (t["pct"] < 100 and t["st"] != "err")], key=lambda t: (-t["dl"], -t["pct"]))[:30],
               "recent": sorted([t for t in allt if t["fin"]], key=lambda t: -t["fin"])[:60],
               "seeded": sorted(allt, key=lambda t: -t["ut"])[:30],
               "trackers": trk}
        _TC_CACHE.update(t=_t.time(), data=res)
        return res

def _active_paths():
    """Chemins cert/cle actifs selon le mode (certbot -> /etc/letsencrypt, sinon data/tls)."""
    st = read_tls_state()
    if st.get("mode") == "certbot" and st.get("domain"):
        dom = re.sub(r"[^a-zA-Z0-9.-]", "", st["domain"])
        d = "/etc/letsencrypt/live/" + dom
        return os.path.join(d, "fullchain.pem"), os.path.join(d, "privkey.pem")
    return TLS_CERT, TLS_KEY

def https_on():
    c, k = _active_paths()
    return bool(read_tls_state().get("enabled")) and os.path.exists(c) and os.path.exists(k)

def tls_cert_info(path=None):
    import ssl
    if path is None:
        path = _active_paths()[0]
    try:
        d = ssl._ssl._test_decode_cert(path)
    except Exception:
        return None
    subj = dict(x[0] for x in d.get("subject", []))
    iss = dict(x[0] for x in d.get("issuer", []))
    san = [v for (k, v) in d.get("subjectAltName", [])]
    return {"cn": subj.get("commonName", ""), "issuer": iss.get("commonName", ""),
            "san": san, "not_after": d.get("notAfter", ""), "self_signed": (subj == iss)}

def _pubkey_cert(p):
    r = _tls_run(["openssl", "x509", "-in", p, "-noout", "-pubkey"]); return r.stdout if r.returncode == 0 else ""

def _pubkey_key(p):
    r = _tls_run(["openssl", "pkey", "-in", p, "-pubout"]); return r.stdout if r.returncode == 0 else ""

def validate_pair(cert_pem, key_pem):
    import tempfile, shutil
    td = tempfile.mkdtemp()
    cp, kp = os.path.join(td, "c.pem"), os.path.join(td, "k.pem")
    try:
        open(cp, "w").write(cert_pem); open(kp, "w").write(key_pem)
        if _tls_run(["openssl", "x509", "-in", cp, "-noout"]).returncode != 0:
            return False, "Certificat invalide (PEM attendu)"
        if _tls_run(["openssl", "pkey", "-in", kp, "-noout"]).returncode != 0:
            return False, "Cle privee invalide (PEM attendu)"
        cpub, kpub = _pubkey_cert(cp), _pubkey_key(kp)
        if not cpub or cpub != kpub:
            return False, "La cle privee ne correspond pas au certificat"
        return True, "ok"
    finally:
        shutil.rmtree(td, ignore_errors=True)

def install_pair(cert_pem, key_pem):
    ok, msg = validate_pair(cert_pem, key_pem)
    if not ok:
        return False, msg
    os.makedirs(TLS_DIR, exist_ok=True)
    open(TLS_CERT, "w").write(cert_pem)
    fd = os.open(TLS_KEY, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    os.write(fd, key_pem.encode()); os.close(fd)
    os.chmod(TLS_CERT, 0o644)
    return True, "ok"

def gen_selfsigned(opts):
    import tempfile, shutil
    opts = opts or {}
    def _clean(s):
        return re.sub(r"[\r\n\[\]=]", "", str(s or "")).strip()
    cn = _clean(opts.get("cn"))
    san = opts.get("san") or []
    if isinstance(san, str):
        san = san.replace(",", " ").split()
    san = [_clean(s) for s in san]
    san = [s for s in san if s]
    if cn and cn not in san:
        san = [cn] + san
    if not san:
        san = [CT_IP]
    if not cn:
        cn = san[0]
    ips = [h for h in san if h.replace(".", "").isdigit()]
    dns = [h for h in san if h not in ips]
    alt = "".join("IP.%d=%s\n" % (i + 1, v) for i, v in enumerate(ips)) + \
          "".join("DNS.%d=%s\n" % (i + 1, v) for i, v in enumerate(dns))
    dn = "CN=%s\n" % cn
    org = _clean(opts.get("org"))
    if org:
        dn += "O=%s\n" % org
    ou = _clean(opts.get("ou"))
    if ou:
        dn += "OU=%s\n" % ou
    country = re.sub(r"[^A-Za-z]", "", str(opts.get("country") or ""))[:2].upper()
    if len(country) == 2:
        dn += "C=%s\n" % country
    try:
        days = int(opts.get("days") or 825)
    except Exception:
        days = 825
    days = max(1, min(days, 3650))
    cnf = ("[req]\ndistinguished_name=dn\nx509_extensions=v3\nprompt=no\n[dn]\n%s"
           "[v3]\nsubjectAltName=@alt\nbasicConstraints=CA:FALSE\n"
           "keyUsage=digitalSignature,keyEncipherment\nextendedKeyUsage=serverAuth\n[alt]\n%s" % (dn, alt))
    os.makedirs(TLS_DIR, exist_ok=True)
    td = tempfile.mkdtemp(); cfgp = os.path.join(td, "san.cnf")
    try:
        open(cfgp, "w").write(cnf)
        r = _tls_run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes",
                      "-keyout", TLS_KEY, "-out", TLS_CERT, "-days", str(days), "-config", cfgp])
        if r.returncode != 0:
            return False, "openssl a echoue : " + (r.stderr or "")[:200]
        os.chmod(TLS_KEY, 0o600); os.chmod(TLS_CERT, 0o644)
        return True, "ok"
    finally:
        shutil.rmtree(td, ignore_errors=True)

# ---------- v198 : proxys par site ----------
# data/proxies.json (0600) : {"list": [{id, name, type, host, port, user, pass, test}]}. Le mot de passe ne sort
# jamais (pass_set). Un site y renvoie par "proxy_id" dans sites.d ; autovisit (patch MALINOIS-PROXY) lit ce fichier,
# verifie que le proxy repond avant la visite et, sinon, annule la visite : jamais de visite en direct.
PROXIES = os.path.join(BASE, "data", "proxies.json")
PROXY_TYPES = ("http", "https", "socks5")
# v231 : fournisseurs geres par gluetun (VPN_SERVICE_PROVIDER) ; un proxy « VPN » est le proxy HTTP d'un conteneur gluetun
GLUETUN_PROVIDERS = ("airvpn", "cyberghost", "expressvpn", "fastestvpn", "giganews", "hidemyass", "ipvanish", "ivpn", "mullvad",
                     "nordvpn", "perfect privacy", "privado", "private internet access", "privatevpn", "protonvpn", "purevpn",
                     "slickvpn", "surfshark", "torguard", "vpn unlimited", "vyprvpn", "windscribe", "custom")
_proxies_lock = threading.Lock()


def read_proxies():
    try:
        d = json.load(open(PROXIES, encoding="utf-8"))
        lst = d.get("list") if isinstance(d, dict) else None
        return [x for x in (lst or []) if isinstance(x, dict) and x.get("id")]
    except Exception:
        return []


def proxies_required():
    """v200 : « Bloquer les connexions sans proxy » : aucun site n'est visite en direct."""
    try:
        d = json.load(open(PROXIES, encoding="utf-8"))
        return bool(isinstance(d, dict) and d.get("require"))
    except Exception:
        return False


def write_proxies(lst, require=None):
    os.makedirs(os.path.dirname(PROXIES), exist_ok=True)
    if require is None:
        require = proxies_required()
    tmp = PROXIES + ".tmp"
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump({"list": lst, "require": bool(require)}, f, ensure_ascii=False, indent=2)
    os.replace(tmp, PROXIES)


_NO_DIRECT = "connexions directes bloquees (Connexions > Proxys) : choisis un proxy pour ce site"


def _proxy_users():
    out = {}
    try:
        files = sorted(f for f in os.listdir(SITES_DIR) if f.endswith(".json"))
    except FileNotFoundError:
        files = []
    for f in files:
        try:
            d = json.load(open(os.path.join(SITES_DIR, f), encoding="utf-8"))
        except Exception:
            continue
        if d.get("proxy_id"):
            out.setdefault(d["proxy_id"], []).append(d.get("name", f[:-5]))
    return out


def proxies_public():
    us = _proxy_users()
    return [{"id": x["id"], "name": x.get("name", ""), "type": x.get("type", "http"), "host": x.get("host", ""),
             "port": x.get("port", 0), "user": x.get("user", ""), "pass_set": bool(x.get("pass")),
             "test": x.get("test") or None, "sites": us.get(x["id"], []),
             # v231 : VPN gluetun (fournisseur, serveur de controle, etat), et interrupteur active / desactive
             "vpn": x.get("vpn", ""), "ctl": x.get("ctl", ""), "ctlkey_set": bool(x.get("ctlkey")), "vpnstate": x.get("vpnstate") or None,
             "off": bool(x.get("off"))} for x in read_proxies()]


def proxy_url(x, auth=True):
    from urllib.parse import quote
    sch = {"http": "http", "https": "https", "socks5": "socks5h"}.get(x.get("type"), "http")
    cred = ""
    if auth and x.get("user"):
        cred = quote(x["user"], safe="") + ((":" + quote(x.get("pass") or "", safe="")) if x.get("pass") else "") + "@"
    h = x.get("host", "")
    return "%s://%s%s:%s" % (sch, cred, ("[%s]" % h) if ":" in h else h, x.get("port"))


_HOST_RE = re.compile(r"^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*$|^\[?[0-9A-Fa-f:.]+\]?$")


def proxy_save(data):
    pin = data.get("proxy") or {}
    name = str(pin.get("name") or "").strip()[:60]
    typ = str(pin.get("type") or "http").strip().lower()
    host = str(pin.get("host") or "").strip().strip("[]")
    try:
        port = int(pin.get("port"))
    except (TypeError, ValueError):
        port = 0
    if not name:
        raise ValueError("donne un nom au proxy")
    if typ not in PROXY_TYPES:
        raise ValueError("type inconnu : http, https ou socks5")
    if not host or len(host) > 253 or not _HOST_RE.match(host):
        raise ValueError("adresse du proxy invalide (un nom d'hote ou une IP, sans http://)")
    if not (1 <= port <= 65535):
        raise ValueError("port invalide (1 a 65535)")
    user = str(pin.get("user") or "").strip()[:200]
    vpn = str(pin.get("vpn") or "").strip().lower()   # v231
    if vpn and vpn not in GLUETUN_PROVIDERS:
        raise ValueError("fournisseur VPN inconnu de gluetun")
    ctl = str(pin.get("ctl") or "").strip().rstrip("/")
    if ctl and (_url_bad(ctl) or not re.match(r"^https?://[^/]+$", ctl, re.I)):
        raise ValueError("serveur de controle de gluetun : une adresse comme http://192.168.1.20:8000 est attendue")
    with _proxies_lock:
        lst = read_proxies()
        pid = str(pin.get("id") or "")
        cur = next((x for x in lst if x["id"] == pid), None) if pid else None
        if pid and not cur:
            raise ValueError("proxy introuvable (supprime ?)")
        if any(x.get("name", "").lower() == name.lower() and x is not cur for x in lst):
            raise ValueError("un proxy porte deja ce nom")
        if cur is None:
            import secrets as _sec
            cur = {"id": "px_" + _sec.token_hex(5)}
            lst.append(cur)
        changed = (cur.get("host"), cur.get("port"), cur.get("type"), cur.get("user")) != (host, port, typ, user)
        if (cur.get("host"), cur.get("port")) != (host, port) and cur.get("host") and not pin.get("pass"):
            cur.pop("pass", None)   # v201 : le mot de passe ne suit pas un autre proxy
        cur.update({"name": name, "type": typ, "host": host, "port": port, "user": user})
        if pin.get("pass_remove"):
            cur.pop("pass", None); changed = True
        elif pin.get("pass"):
            cur["pass"] = str(pin["pass"])[:500]; changed = True
        # v231 : VPN gluetun ; la cle du serveur de controle ne suit pas une autre adresse
        if vpn:
            cur["vpn"] = vpn
        else:
            for _k in ("vpn", "ctl", "ctlkey", "vpnstate"):
                cur.pop(_k, None)
        if vpn:
            if _moved(cur.get("ctl"), ctl) and not pin.get("ctlkey"):
                cur.pop("ctlkey", None)
            if ctl:
                cur["ctl"] = ctl
            else:
                cur.pop("ctl", None); cur.pop("ctlkey", None)
            if pin.get("ctlkey"):
                cur["ctlkey"] = str(pin["ctlkey"])[:300]
            cur.pop("vpnstate", None)
        if changed:
            cur.pop("test", None)
        write_proxies(lst)
        return cur["id"]


def vpn_state(pid):
    """v231 : etat du VPN et IP publique, lus aupres du serveur de controle de gluetun (port 8000 par defaut).
    Routes : /v1/vpn/status (gluetun recent) ou /v1/openvpn/status (ancien), /v1/publicip/ip. Cle facultative
    (X-API-Key) si le serveur de controle en demande une."""
    import datetime as _dv
    with _proxies_lock:
        x = next((p for p in read_proxies() if p["id"] == pid), None)
    if not x or not x.get("vpn"):
        raise ValueError("VPN introuvable")
    if not x.get("ctl"):
        raise ValueError("serveur de controle de gluetun non renseigne (Modifier : adresse comme http://hote:8000)")
    def _get(path):
        req = _ureq.Request(x["ctl"] + path, headers={"User-Agent": "Malinois"})
        if x.get("ctlkey"):
            req.add_header("X-API-Key", x["ctlkey"])
        with _SAFE_OPENER.open(req, timeout=6) as r:
            return json.loads(r.read(65536).decode("utf-8", "replace") or "{}")
    st = {"at": _dv.datetime.now().isoformat(timespec="seconds")}
    try:
        try:
            s = _get("/v1/vpn/status")
        except Exception:
            s = _get("/v1/openvpn/status")
        st["status"] = str((s or {}).get("status") or "")[:30]
        try:
            ip = _get("/v1/publicip/ip") or {}
            st["ip"] = str(ip.get("public_ip") or ip.get("ip") or "")[:64]
            st["country"] = str(ip.get("country") or "")[:60]
        except Exception:
            pass
        st["ok"] = st["status"] == "running"
    except Exception as e:
        code = getattr(e, "code", None)
        st["ok"] = False
        st["error"] = ("le serveur de controle demande une cle (HTTP %d)" % code) if code in (401, 403) else ("serveur de controle injoignable (%s)" % (e.__class__.__name__.replace("Error", "") or "reseau"))
    with _proxies_lock:
        lst = read_proxies()
        for p in lst:
            if p["id"] == pid:
                p["vpnstate"] = st
        write_proxies(lst)
    return st


def proxy_set_off(pid, off):
    """v231 : un proxy ou un VPN desactive : les sites qui passent par lui ne sont plus visites (jamais en direct)."""
    with _proxies_lock:
        lst = read_proxies()
        x = next((p for p in lst if p["id"] == pid), None)
        if not x:
            raise ValueError("proxy introuvable")
        if off:
            x["off"] = True
        else:
            x.pop("off", None)
        write_proxies(lst)


def proxy_delete(pid):
    us = _proxy_users().get(pid) or []
    if us:
        raise ValueError("utilise par " + ", ".join(us) + " : choisis d'abord une autre connexion pour ces sites")
    with _proxies_lock:
        lst = read_proxies()
        if not any(x["id"] == pid for x in lst):
            raise ValueError("proxy introuvable")
        write_proxies([x for x in lst if x["id"] != pid])


_ECHO_URL = "https://api.ipify.org?format=json"


def proxy_test(pid):
    """Essai : le proxy repond-il (TCP), puis quelle IP de sortie vu d'un service d'echo, et en combien de temps."""
    import socket, time as _t
    x = next((p for p in read_proxies() if p["id"] == pid), None)
    if not x:
        return {"ok": False, "error": "proxy introuvable"}
    res = {"ok": False, "at": __import__("datetime").datetime.now().isoformat(timespec="seconds")}
    t0 = _t.time()
    try:
        socket.create_connection((x["host"], int(x["port"])), 6).close()
    except Exception as e:
        res["error"] = "le proxy ne repond pas (%s)" % e.__class__.__name__
    else:
        res["tcp_ms"] = int((_t.time() - t0) * 1000)
        u = proxy_url(x)
        try:
            import requests
            if x.get("type") == "socks5":
                try:
                    import socks  # noqa: F401  (PySocks)
                except Exception:
                    raise RuntimeError("module PySocks absent : redeploie Malinois (il l'installe)")
            t1 = _t.time()
            r = requests.get(_ECHO_URL, proxies={"http": u, "https": u}, timeout=15, headers={"User-Agent": _UA})
            res["ms"] = int((_t.time() - t1) * 1000)
            if r.status_code == 407:
                res["error"] = "identifiants refuses par le proxy (HTTP 407)"
            elif r.status_code != 200:
                res["error"] = "reponse HTTP %d a travers le proxy" % r.status_code
            else:
                ip = str((r.json() or {}).get("ip") or "")[:64]
                if not re.match(r"^[0-9A-Fa-f:.]+$", ip):
                    raise ValueError("reponse illisible")
                res.update(ok=True, ip=ip)
        except Exception as e:
            m = str(e)
            for sec in (x.get("pass"), x.get("user")):
                if sec:
                    m = m.replace(sec, "***")
            low = m.lower()
            res["error"] = ("identifiants refuses par le proxy" if ("407" in m or "auth" in low) else
                            "PySocks absent : redeploie Malinois" if "pysocks" in low or "missing dependencies for socks" in low else
                            "echec a travers le proxy : " + m[:160])
    with _proxies_lock:
        lst = read_proxies()
        for p in lst:
            if p["id"] == pid:
                p["test"] = {k: v for k, v in res.items() if k in ("ok", "at", "ip", "ms", "tcp_ms", "error")}
        write_proxies(lst)
    return res


def proxy_supported():
    """v201 : la collecte sait-elle passer par un proxy (patch MALINOIS-PROXY applique) ?"""
    try:
        return "_malinois_proxy_enter" in io.open(SCRIPT, encoding="utf-8").read()
    except Exception:
        return False


def site_set_proxy(slug, pid):
    if pid and not any(x["id"] == pid for x in read_proxies()):
        raise ValueError("proxy introuvable")
    if pid and not proxy_supported():
        raise ValueError("la collecte installee ne sait pas passer par un proxy (redeploie Malinois)")
    d = read_site(slug)
    if pid:
        d["proxy_id"] = pid
    else:
        d.pop("proxy_id", None)
    atomic_write_json(site_path(slug), d, 0o600, indent=2)   # v226
    return d.get("name", "")


# ---------- v219 : sauvegarde et restauration de la configuration ----------
# Fichiers : settings, alerts, integrations, proxies, sites.d/*.json (et cookies/*.json avec les secrets).
# Sans secrets : mots de passe, cles, jetons et cookies retires (a la restauration, ceux deja presents sont gardes).
# Avec secrets : le fichier est chiffre par openssl (AES-256-CBC, PBKDF2 200 000 iterations) avec une phrase de passe.
_BK_RE = re.compile(r"^(settings|alerts|integrations|proxies)\.json$|^sites\.d/[a-z0-9_-]{1,80}\.json$|^cookies/[a-z0-9_-]{1,80}\.json$")
_BK_SECRET_KEYS = {"password", "totp_secret", "session_cookies", "token", "auth", "key", "pass", "api_key", "secret", "ctlkey"}   # v231 : cle du serveur de controle gluetun


def _bk_strip(rel, d):
    if isinstance(d, dict):
        out = {}
        for k, v in d.items():
            if k in _BK_SECRET_KEYS or k.startswith("_"):
                continue
            if k == "extra_headers" and isinstance(v, dict):
                out[k] = {h: SECRET_MASK for h in v}
                continue
            if k == "session_cookies_file":
                continue
            out[k] = _bk_strip(rel, v)
        return out
    if isinstance(d, list):
        return [_bk_strip(rel, x) for x in d]
    return d


def backup_build(with_secrets):
    import datetime as _dt
    files = {}
    data = os.path.join(BASE, "data")
    rels = [r for r in ("settings.json", "alerts.json", "integrations.json", "proxies.json") if os.path.exists(os.path.join(data, r))]
    for sub in ("sites.d", "cookies") if with_secrets else ("sites.d",):
        dd = os.path.join(data, sub)
        if os.path.isdir(dd):
            rels += [sub + "/" + f for f in sorted(os.listdir(dd)) if f.endswith(".json")]
    for rel in rels:
        if not _BK_RE.match(rel):
            continue
        try:
            d = json.load(open(os.path.join(data, rel), encoding="utf-8"))
        except Exception:
            continue
        files[rel] = d if with_secrets else _bk_strip(rel, d)
    return {"malinois_backup": 1, "secrets": bool(with_secrets), "created": _dt.datetime.now().isoformat(timespec="seconds"), "files": files}


def _openssl(args, inp, passphrase):
    import tempfile
    if "\n" in (passphrase or "") or "\r" in (passphrase or ""):   # v227 : openssl ne lirait que la premiere ligne
        raise ValueError("la phrase de passe ne doit pas contenir de retour a la ligne")
    _wd = os.path.join(BASE, "data", ".sauvegarde"); os.makedirs(_wd, exist_ok=True); os.chmod(_wd, 0o700)   # v227 : plus dans /tmp
    fd, tmp = tempfile.mkstemp(prefix="mlbk-", dir=_wd); os.close(fd); os.chmod(tmp, 0o600)
    try:
        with open(tmp, "wb") as f:
            f.write(inp)
        p = subprocess.run(["openssl", "enc"] + args + ["-aes-256-cbc", "-pbkdf2", "-iter", "200000", "-a", "-A", "-pass", "stdin", "-in", tmp],
                           input=(passphrase + "\n").encode("utf-8"), capture_output=True, timeout=60)
        if p.returncode != 0:
            raise ValueError("phrase de passe incorrecte ou fichier abime")
        return p.stdout
    finally:
        try:
            os.remove(tmp)
        except Exception:
            pass


def backup_encrypt(passphrase):
    if len(passphrase or "") < 10:
        raise ValueError("phrase de passe trop courte (10 caracteres au moins)")
    raw = json.dumps(backup_build(True), ensure_ascii=False).encode("utf-8")
    return _openssl(["-salt"], raw, passphrase).decode("ascii").strip()


def backup_read(data):
    """Rend la sauvegarde (dict) a partir de ce que le navigateur envoie : JSON en clair, ou texte chiffre + phrase."""
    if data.get("enc"):
        raw = _openssl(["-d"], str(data["enc"]).strip().encode("ascii", "ignore"), str(data.get("passphrase") or ""))
        bk = json.loads(raw.decode("utf-8"))
    else:
        bk = data.get("backup")
    if not isinstance(bk, dict) or bk.get("malinois_backup") != 1 or not isinstance(bk.get("files"), dict):
        raise ValueError("ce fichier n'est pas une sauvegarde de Malinois")
    bad = [r for r in bk["files"] if not _BK_RE.match(str(r))]
    if bad:
        raise ValueError("fichier inattendu dans la sauvegarde : %s" % str(bad[0])[:80])
    return bk


def backup_summary(bk):
    f = bk["files"]
    return {"created": bk.get("created", ""), "secrets": bool(bk.get("secrets")), "sites": sum(1 for r in f if r.startswith("sites.d/")),
            "cookies": sum(1 for r in f if r.startswith("cookies/")), "parts": [r[:-5] for r in f if "/" not in r]}


def backup_restore(bk):
    import datetime as _dt
    data = os.path.join(BASE, "data")
    keep = os.path.join(data, ".avant-restauration-" + _dt.datetime.now().strftime("%Y%m%d-%H%M%S"))
    os.makedirs(keep, exist_ok=True); os.chmod(keep, 0o700)
    for rel in list(bk["files"]) + ["settings.json", "alerts.json", "integrations.json", "proxies.json"]:
        src = os.path.join(data, rel)
        if os.path.isfile(src):
            dst = os.path.join(keep, rel); os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(src, dst)
    if os.path.isdir(SITES_DIR):
        shutil.copytree(SITES_DIR, os.path.join(keep, "sites.d"), dirs_exist_ok=True)
    # v226 : chaque fichier de site doit etre un objet (sinon la collecte s'arreterait) ; tout ou rien : une erreur en
    # cours de route remet l'etat d'avant (copie « keep ») et supprime les fichiers que la sauvegarde avait ajoutes
    for rel, d in bk["files"].items():
        if rel.startswith("sites.d/") and not (isinstance(d, dict) and d.get("name")):
            raise ValueError("sauvegarde invalide : %s n'est pas un site" % rel)
        if rel.startswith("sites.d/"):   # v227 : memes regles qu'un enregistrement depuis l'interface
            if str(d["name"]).lstrip().startswith("-"):
                raise ValueError("sauvegarde invalide : %s (nom)" % rel)
            for _k, _v in _site_urls(d):
                if _url_bad(_v):
                    raise ValueError("sauvegarde invalide : %s (adresse %s)" % (rel, _k))
    n = 0
    added = []
    try:
        for rel, d in bk["files"].items():
            path = os.path.join(data, rel)
            cur = {}
            if os.path.exists(path):
                try:
                    cur = json.load(open(path, encoding="utf-8"))
                except Exception:
                    cur = {}
            else:
                added.append(path)
            if not bk.get("secrets") and isinstance(d, dict) and isinstance(cur, dict):
                d = _bk_merge_secrets(d, cur, rel)
            if rel.startswith("sites.d/") and isinstance(d, dict) and d.get("session_cookies_file"):
                d = dict(d, session_cookies_file=os.path.join(BASE, "data", "cookies", os.path.basename(rel)))   # v227 : jamais un autre chemin
            os.makedirs(os.path.dirname(path), exist_ok=True)
            atomic_write_json(path, d, 0o600, indent=2); n += 1
    except Exception as e:
        for p in added:
            try:
                os.remove(p)
            except Exception:
                pass
        for root, _ds, fs in os.walk(keep):
            for fn in fs:
                src = os.path.join(root, fn); dst = os.path.join(data, os.path.relpath(src, keep))
                try:
                    os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(src, dst)
                except Exception:
                    pass
        raise ValueError("restauration interrompue (%s) : l'etat d'avant est remis" % e.__class__.__name__)
    _ARR_FEED["data"] = None; _TC_CACHE["data"] = None
    return {"written": n, "kept": os.path.basename(keep)}


def _bk_merge_secrets(new, cur, rel=""):
    """Sauvegarde sans secrets : les secrets deja presents sur Malinois sont gardes (meme cle, meme niveau).
    v227 : seulement si la destination ne change pas (meme regle que le test de connexion et les integrations) :
    une sauvegarde qui pointe un site, un outil ou un canal vers une autre adresse n'y emporte pas les secrets."""
    out = dict(new)
    if rel.startswith("sites.d/"):
        _oh = {_dest(v)[0] for k, v in _site_urls(cur)}; _nh = {_dest(v)[0] for k, v in _site_urls(new)}
        if _oh and not _nh <= _oh:
            return out
    else:
        for _dk in ("url", "host"):
            if _dk in new and _dk in cur and (_moved(cur.get(_dk), new.get(_dk)) or str(cur.get("port")) != str(new.get("port", cur.get("port")))):
                return out
    for k, v in cur.items():
        if (k in _BK_SECRET_KEYS or k == "session_cookies_file" or k.startswith("_")) and k not in out:
            out[k] = v
        elif isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = _bk_merge_secrets(out[k], v)
        elif k == "list" and isinstance(v, list) and isinstance(out.get(k), list):   # v227 : proxys, par identifiant
            _byid = {x.get("id"): x for x in v if isinstance(x, dict) and x.get("id")}
            out[k] = [_bk_merge_secrets(x, _byid[x.get("id")]) if isinstance(x, dict) and x.get("id") in _byid else x for x in out[k]]
    if isinstance(out.get("extra_headers"), dict) and isinstance(cur.get("extra_headers"), dict):
        out["extra_headers"] = {h: (cur["extra_headers"].get(h) if v == SECRET_MASK else v) for h, v in out["extra_headers"].items() if not (v == SECRET_MASK and h not in cur["extra_headers"])}
    return out


# ---------- v221 : veille des outils *arr et des clients torrent (toutes les 10 minutes) ----------
# Evenements : arrimp (film, episode, album, livre importe), tcdone (telechargement termine), ixfail (indexeur Prowlarr
# en echec), disk (espace libre sous 10 % ou 20 Go). Journal (cloche) dans data/watch.json, envois selon alerts.json.
WATCH = os.path.join(BASE, "data", "watch.json")
_WATCH_LOCK = threading.Lock()
_ARR_NM = {"radarr": "Radarr", "sonarr": "Sonarr", "lidarr": "Lidarr", "readarr": "Readarr", "whisparr": "Whisparr", "prowlarr": "Prowlarr", "bazarr": "Bazarr", "rtorrent": "rTorrent", "qbittorrent": "qBittorrent"}


def _watch_read():
    try:
        d = json.load(open(WATCH, encoding="utf-8"))
        return d if isinstance(d, dict) else {}
    except Exception:
        return {}


def _watch_write(d):
    tmp = WATCH + ".tmp"
    with os.fdopen(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False)
    os.replace(tmp, WATCH)


def _hsize(n):
    n = float(n or 0)
    for u in ("o", "Ko", "Mo", "Go", "To"):
        if n < 1024 or u == "To":
            return ("%.1f %s" % (n, u)).replace(".", ",")
        n /= 1024


def watch_run():
    """Compare l'etat des outils au dernier passage ; la premiere fois, memorise sans rien envoyer."""
    import datetime as _dt, time as _t
    with _WATCH_LOCK:
        st = _watch_read(); first = not st.get("init")
        seen = st.get("seen") or {}; low = st.get("low") or {}; evs = st.get("events") or []
        new = []   # (type, outil, texte)
        d = read_integ()
        try:
            feed = integ_feed(True)
        except Exception:
            feed = {}
        for kind, f in (feed or {}).items():
            if kind in ("prowlarr", "bazarr"):
                # v226 : outil en panne : on garde ce qu'on savait (sinon tout repartirait a son retour) ;
                # outil active depuis le dernier passage : premier passage silencieux pour lui
                if kind == "prowlarr" and ((f.get("errors") or {}).get("missing") or "ix" not in seen):
                    if "ix" not in seen and not (f.get("errors") or {}).get("missing"):
                        seen["ix"] = ["%s|%s" % (x.get("title"), x.get("sub", "")[:30]) for x in f.get("missing") or []][:100]
                    continue
                cur = ["%s|%s" % (x.get("title"), x.get("sub", "")[:30]) for x in f.get("missing") or []]
                old = set(seen.get("ix") or [])
                for x in (f.get("missing") or [])[:20] if kind == "prowlarr" else []:
                    k = "%s|%s" % (x.get("title"), x.get("sub", "")[:30])
                    if k not in old:
                        new.append(("ixfail", "Prowlarr", "indexeur en échec : %s" % x.get("title")))
                if kind == "prowlarr":
                    seen["ix"] = cur[:100]
                continue
            if (f.get("errors") or {}).get("recent"):   # v226 : outil en panne : memoire gardee
                continue
            fresh = kind not in seen   # v226 : outil active depuis le dernier passage : on memorise sans envoyer
            old = set(seen.get(kind) or []); keys = []
            for x in f.get("recent") or []:
                k = "%s|%s|%s" % (x.get("title"), x.get("sub", ""), x.get("date", ""))
                keys.append(k)
                if k not in old and not fresh:
                    new.append(("arrimp", _ARR_NM.get(kind, kind), "%s%s importé%s" % (x.get("title"), (" " + x["sub"].split(" · ")[0]) if x.get("sub") else "", (" (" + x["quality"] + ")") if x.get("quality") else "")))
            seen[kind] = keys[:100]
        try:
            tcd = tc_torrents(True)
        except Exception:
            tcd = None
        if tcd and tcd.get("clients"):
            old = set(seen.get("tc") or []); keys = []
            errs = tcd.get("errors") or {}
            known = set(seen.get("tc_clients") or ([] if "tc" not in seen else tcd.get("clients")))   # v226 : clients deja suivis
            for t in tcd.get("recent") or []:
                k = "%s|%s|%s" % (t.get("c"), t.get("n"), t.get("fin"))
                keys.append(k)
                if k not in old and t.get("c") in known and t.get("fin") and _t.time() - t["fin"] < 3 * 86400:
                    new.append(("tcdone", _ARR_NM.get(t.get("c"), t.get("c") or ""), "%s terminé (%s)" % (t.get("n"), _hsize(t.get("sz")))))
            keys += [k for k in old if k.split("|", 1)[0] in errs]   # v226 : client en panne : sa memoire est gardee
            seen["tc"] = keys[:240]
            seen["tc_clients"] = sorted((known | set(tcd.get("clients"))) - set(errs) | (known & set(errs)))
        for kind in ("radarr", "sonarr", "lidarr", "readarr", "whisparr"):
            c = d.get(kind) or {}
            if not (c.get("enabled") and c.get("url") and c.get("key")):
                continue
            try:
                ds = _arr(_kcfg(kind, c), "GET", "diskspace", None, timeout=10) or []
            except IntegError:
                continue
            for x in ds if isinstance(ds, list) else []:
                tot, free, path = x.get("totalSpace") or 0, x.get("freeSpace") or 0, str(x.get("path") or "")[:120]
                if not tot:
                    continue
                k = kind + "|" + path; is_low = free < 20 * 1024 ** 3 or free / float(tot) < 0.10
                if is_low and not low.get(k):
                    new.append(("disk", _ARR_NM.get(kind, kind), "disque presque plein : %s (%s libres sur %s)" % (path, _hsize(free), _hsize(tot))))
                low[k] = is_low
        st.update(init=True, seen=seen, low=low)
        if not first and new:
            now = _dt.datetime.now().isoformat(timespec="seconds")
            for typ, tool, txt in new:
                evs.append({"t": now, "type": typ, "tool": tool, "text": txt[:240]})
            st["events"] = evs[-200:]
        _watch_write(st)
    if first or not new:
        return 0
    try:
        cfg = read_alerts(); ev = cfg.get("events") or {}
        for typ in ("arrimp", "tcdone", "ixfail", "disk"):
            items = [x for x in new if x[0] == typ]
            chs = [c for c in (ev.get(typ) or []) if (cfg.get(c) or {}).get("enabled")]
            if not items or not chs:
                continue
            lines = ["%s : %s" % (x[1], x[2]) for x in items[:10]] + (["… et %d autre(s)" % (len(items) - 10)] if len(items) > 10 else [])
            lab = {"arrimp": "nouveaux imports", "tcdone": "téléchargements terminés", "ixfail": "indexeur en échec", "disk": "disque presque plein"}[typ]
            send_alert("Malinois : " + lab, "\n".join(lines), {"site": ", ".join(sorted({x[1] for x in items})), "statut": lab, "stats": "", "message": "\n".join(lines)}, chs)
    except Exception as e:
        _alert_log("veille *arr : erreur d'envoi %s" % e.__class__.__name__)
    return len(new)


def _watch_loop():
    import time as _t
    _t.sleep(60)
    while True:
        try:
            if any((read_integ().get(k) or {}).get("enabled") for k in list(INTEG_KINDS) + list(TC_KINDS)):
                watch_run()
        except Exception:
            pass
        _t.sleep(600)


# v227 : nginx n'herite pas des add_header du bloc server dans une location qui en pose elle-meme (Cache-Control) :
# la page, login.js, addsite.js et le statut partaient sans protection contre l'affichage dans un cadre
_NGX_SEC = ('add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; '
            'add_header Content-Security-Policy "frame-ancestors \'none\'" always; add_header Referrer-Policy same-origin always; ')
_NGX_SEC_SERVER = "".join("    " + x.strip() + ";\n" for x in _NGX_SEC.split(";") if x.strip())


def _nginx_locations():
    api = ("test|confirm|cancel|delete|toggle|sites|site|settings|favicon|logosync|inspect|"
           "logs|logsclear|favsync|refreshall|refreshstate|revisit|revisitstate|sitestats|siterestore|cron|history|integ|integ/test|integ/search|integ/add|integ/queue|integ/feed|integ/events|tc|tc/test|tc/torrents|probe|proxies|proxies/test|proxies/vpn|siteproxy|backup|restore")
    return (
        _NGX_SEC_SERVER +
        "    location = /auth/check { internal; proxy_pass http://127.0.0.1:8099/auth/check; proxy_set_header Host $host; proxy_set_header Cookie $http_cookie; proxy_set_header X-Forwarded-Proto $scheme; proxy_pass_request_body off; proxy_set_header Content-Length \"\"; }\n"
        "    location = /login.js { allow %s; deny all; add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; add_header Content-Security-Policy \"frame-ancestors 'none'\" always; add_header Referrer-Policy same-origin always; add_header Cache-Control \"no-store\"; }\n"
        "    location = /addsite.js { allow %s; deny all; auth_request /auth/check; add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; add_header Content-Security-Policy \"frame-ancestors 'none'\" always; add_header Referrer-Policy same-origin always; add_header Cache-Control \"no-store\"; }\n"
        "    location = /index.html { allow %s; deny all; add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; add_header Content-Security-Policy \"frame-ancestors 'none'\" always; add_header Referrer-Policy same-origin always; add_header Cache-Control \"no-store\"; }\n"
        "    location = / { allow %s; deny all; add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; add_header Content-Security-Policy \"frame-ancestors 'none'\" always; add_header Referrer-Policy same-origin always; add_header Cache-Control \"no-store\"; }\n"
        "    location = /status.json { allow %s; deny all; proxy_pass http://127.0.0.1:8099/status; proxy_set_header Host $host; proxy_set_header Cookie $http_cookie; proxy_set_header X-Forwarded-Proto $scheme; add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; add_header Content-Security-Policy \"frame-ancestors 'none'\" always; add_header Referrer-Policy same-origin always; add_header Cache-Control \"no-store, no-cache, must-revalidate\"; }\n"
        "    location = /api/status { allow %s; deny all; proxy_pass http://127.0.0.1:8099/api/status; proxy_set_header Host $host; proxy_set_header X-API-Key $http_x_api_key; proxy_set_header X-Forwarded-Proto $scheme; add_header X-Frame-Options DENY always; add_header X-Content-Type-Options nosniff always; add_header Content-Security-Policy \"frame-ancestors 'none'\" always; add_header Referrer-Policy same-origin always; add_header Cache-Control \"no-store, no-cache, must-revalidate\"; }\n"
        "    location ~ ^/auth/ { allow %s; deny all; proxy_pass http://127.0.0.1:8099; proxy_set_header Host $host; proxy_set_header Cookie $http_cookie; proxy_set_header X-Forwarded-Proto $scheme; proxy_set_header X-Real-IP $remote_addr; }\n"
        "    location ~ ^/tls/ { allow %s; deny all; proxy_pass http://127.0.0.1:8099; proxy_set_header Host $host; proxy_set_header Cookie $http_cookie; proxy_set_header X-Forwarded-Proto $scheme; client_max_body_size 4m; proxy_read_timeout 150s; }\n"
        "    location ~ ^/alerts { allow %s; deny all; proxy_pass http://127.0.0.1:8099; proxy_set_header Host $host; proxy_set_header Cookie $http_cookie; proxy_set_header X-Forwarded-Proto $scheme; proxy_read_timeout 40s; }\n"
        "    location ~ ^/(%s)$ { allow %s; deny all; proxy_pass http://127.0.0.1:8099; proxy_set_header Host $host; proxy_set_header Cookie $http_cookie; proxy_set_header X-Forwarded-Proto $scheme; client_max_body_size 4m; proxy_connect_timeout 20s; proxy_send_timeout 200s; proxy_read_timeout 200s; }\n"
        % (LAN_CIDR, LAN_CIDR, LAN_CIDR, LAN_CIDR, LAN_CIDR, LAN_CIDR, LAN_CIDR, LAN_CIDR, LAN_CIDR, api, LAN_CIDR))

def _acme_loc():
    return ("    location ^~ /.well-known/acme-challenge/ { allow all; default_type \"text/plain\"; root %s; }\n" % WEBROOT)

def nginx_config(https):
    loc = _nginx_locations()
    st = read_tls_state()
    name = st["domain"] if (st.get("mode") == "certbot" and st.get("domain")) else CT_IP
    cert, key = _active_paths()
    acme = _acme_loc()
    gz = ("    gzip on;\n    gzip_comp_level 5;\n    gzip_min_length 1024;\n"
          "    gzip_proxied any;\n    gzip_vary on;\n"
          "    gzip_types text/css application/javascript application/json image/svg+xml;\n")
    if not https:
        return ("server {\n    listen 80;\n    server_name %s;\n%s    root %s;\n    index index.html;\n%s%s}\n"
                % (name, gz, WEBROOT, acme, loc))
    return ("server {\n    listen 80;\n    server_name %s;\n%s    location / { return 301 https://$host$request_uri; }\n}\n"
            "server {\n    listen 443 ssl;\n    server_name %s;\n%s"
            "    ssl_certificate %s;\n    ssl_certificate_key %s;\n"
            "    ssl_protocols TLSv1.2 TLSv1.3;\n"
            "    root %s;\n    index index.html;\n%s%s}\n"
            % (name, acme, name, gz, cert, key, WEBROOT, acme, loc))

def write_nginx_from_state():
    """Ecrit la conf nginx selon tls.json (sans recharger). Utilise au deploiement."""
    c, k = _active_paths()
    https = read_tls_state().get("enabled") and os.path.exists(c) and os.path.exists(k)
    open(NGINX_SITE, "w", encoding="utf-8").write(nginx_config(bool(https)))
    return bool(https)

def apply_nginx(https):
    """Ecrit la conf voulue, teste (nginx -t), recharge. Rollback si echec."""
    try:
        prev = open(NGINX_SITE, encoding="utf-8").read()
    except Exception:
        prev = None
    open(NGINX_SITE, "w", encoding="utf-8").write(nginx_config(https))
    t = _tls_run(["nginx", "-t"])
    if t.returncode != 0:
        if prev is not None:
            open(NGINX_SITE, "w", encoding="utf-8").write(prev)
            _tls_run(["nginx", "-s", "reload"])
        return False, "nginx -t a echoue (config restauree) : " + (t.stderr or "")[-300:]
    r = _tls_run(["nginx", "-s", "reload"])
    if r.returncode != 0:
        return False, "reload nginx a echoue : " + (r.stderr or "")[:200]
    return True, "ok"


def _ensure_certbot():
    import shutil as _sh
    if os.environ.get("MAL_NO_CERTBOT"):   # v232 : image Docker : pas de certbot (un reverse proxy s'en charge)
        return False
    if _sh.which("certbot"):
        return True
    _tls_run(["apt-get", "update"], timeout=120)
    _tls_run(["apt-get", "install", "-y", "certbot"], timeout=180)
    return _sh.which("certbot") is not None

def run_certbot(domain, email, staging):
    """Obtient un cert Let's Encrypt via HTTP-01 (webroot) et installe le hook de renouvellement."""
    domain = re.sub(r"[^a-zA-Z0-9.-]", "", (domain or "").strip())
    email = re.sub(r"[^a-zA-Z0-9.@_+-]", "", (email or "").strip())
    if not domain or "." not in domain:
        return False, "Domaine invalide (un vrai nom de domaine public est requis)."
    if not email or "@" not in email:
        return False, "Email invalide."
    if not _ensure_certbot():
        return False, ("Let's Encrypt n'est pas disponible dans l'image Docker : placez Malinois derriere votre reverse proxy (Traefik, Caddy, nginx), ou utilisez un certificat auto-signe ou importe."
                       if os.environ.get("MAL_NO_CERTBOT") else "certbot indisponible (echec d'installation).")
    # nginx doit deja servir /.well-known/acme-challenge/ en clair (genere dans la conf)
    try:
        os.makedirs(os.path.join(WEBROOT, ".well-known", "acme-challenge"), exist_ok=True)
    except Exception:
        pass
    args = ["certbot", "certonly", "--webroot", "-w", WEBROOT, "-d", domain,
            "--email", email, "--agree-tos", "--non-interactive", "--keep-until-expiring"]
    if staging:
        args.append("--staging")
    _tls_log("certbot : demande pour %s (staging=%s)" % (domain, bool(staging)))
    r = _tls_run(args, timeout=140)
    if r.returncode != 0:
        err = (r.stderr or r.stdout or "")[-700:]
        _tls_log("certbot ECHEC (%s) :\n%s" % (domain, err))
        return False, "certbot a echoue : " + err[-400:]
    _tls_log("certbot OK : certificat obtenu pour %s" % domain)
    # hook de deploiement : recharge nginx apres chaque renouvellement automatique (certbot.timer)
    try:
        hookdir = "/etc/letsencrypt/renewal-hooks/deploy"
        os.makedirs(hookdir, exist_ok=True)
        hp = os.path.join(hookdir, "reload-nginx.sh")
        open(hp, "w").write("#!/bin/sh\nnginx -t && (systemctl reload nginx 2>/dev/null || nginx -s reload)\n")   # v232 : aussi sans systemd
        os.chmod(hp, 0o755)
    except Exception:
        pass
    return True, "ok"


class H(BaseHTTPRequestHandler):
    def _send(self, code, obj, cookie=None):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if cookie is not None:
            # Secure UNIQUEMENT si la requete arrive reellement en HTTPS (X-Forwarded-Proto
            # transmis par nginx). Sinon, en HTTP, le navigateur rejette le cookie Secure
            # -> pas de session -> dashboard vide / login en boucle.
            proto = (self.headers.get("X-Forwarded-Proto", "") or "").lower()
            if proto == "https" and "Secure" not in cookie:
                cookie = cookie + "; Secure"
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get("Content-Length", 0) or 0)
        if n > 8 * 1024 * 1024:
            raise ValueError("corps de requete trop volumineux")
        return json.loads((self.rfile.read(n) if n else b"{}").decode("utf-8"))

    def _authed(self):
        return valid_session(cookie_token(self))

    def _gate(self):
        """True si l'accès est refusé (auth configurée et session invalide)."""
        return is_configured() and not self._authed()

    def log_message(self, *a):
        pass

    def do_GET(self):
        u = urlparse(self.path); route = u.path.rstrip("/")
        if route == "/auth/status":
            return self._send(200, {"ok": True, "configured": is_configured(),
                                    "twofa": bool(load_auth().get("twofa")),
                                    "accent": read_settings().get("accent", ""),
                                    "authed": self._authed()})
        if route == "/auth/check":
            # Cible de l'auth_request nginx qui garde /addsite.js : 200 si l'accès est
            # autorisé (session valide OU dashboard pas encore configuré = setup initial),
            # 401 sinon. Réutilise _gate() pour rester aligné avec le reste de l'API.
            if self._gate():
                return self._send(401, {"ok": False, "error": "auth"})
            return self._send(200, {"ok": True})
        if route == "/api/status":
            # Acces machine (addon Panda) : auth par cle API dediee, hors session.
            want = self.headers.get("X-API-Key", "")
            key = (read_settings().get("api_key") or "").strip()
            if not key or not hmac.compare_digest(want, key):
                return self._send(401, {"ok": False, "error": "cle API invalide"})
            d = _load_status() or {}
            sites = d.get("sites", [])
            return self._send(200, {"ok": True, "updated": d.get("updated"),
                                    "total": len(sites),
                                    "sites_ok": sum(1 for s in sites if s.get("ok")),
                                    "sites_ko": sum(1 for s in sites if s.get("ok") is False and not s.get("disabled")),
                                    "sites": [dict(x, msg=_redact(x["msg"])) if isinstance(x, dict) and x.get("msg") else x for x in sites]})   # v227
        if self._gate():
            return self._send(401, {"ok": False, "error": "auth"})
        if route == "/status":
            d = _load_status()
            for _s in (d.get("sites") or []) if isinstance(d, dict) else []:   # v227 : jetons et codes hors des messages
                if isinstance(_s, dict) and _s.get("msg"):
                    _s["msg"] = _redact(_s["msg"])
            return self._send(200, d if d else {})
        if route == "/sites":
            return self._send(200, {"ok": True, "sites": list_sites()})
        if route == "/site":
            slug = slugify((parse_qs(u.query).get("slug") or [""])[0])
            try:
                d = read_site(slug)
            except Exception:
                return self._send(404, {"ok": False, "error": "site introuvable"})
            d, totp_set = site_public(d)
            # v148 : metadonnees d'auth-cookies pour la modale. Volontairement HORS de
            # l'objet "site" : le JS reserialise "site" a l'enregistrement, donc toute cle
            # ajoutee dedans finirait ecrite dans data/sites.d/<slug>.json (pollution).
            return self._send(200, {"ok": True, "site": d,
                                    "cookies_at": _cookies_mtime(slug), "totp_set": totp_set,
                                    "cookies_n": _cookies_count(slug),
                                    "auth": _auth_kind(d),
                                    "last_msg": _last_status_msg(d.get("name") or slug)})
        if route == "/integ":
            return self._send(200, {"ok": True, "integ": integ_public()})
        if route == "/integ/search":
            qs = parse_qs(u.query)
            try:
                return self._send(200, {"ok": True, "results": integ_search((qs.get("kind") or [""])[0], (qs.get("q") or [""])[0])})
            except IntegError as e:
                return self._send(200, {"ok": False, "error": str(e)})
        if route == "/tc":
            return self._send(200, {"ok": True, "tc": tc_public()})
        if route == "/tc/torrents":
            try:
                return self._send(200, dict(ok=True, **tc_torrents(bool(parse_qs(u.query).get("force")))))
            except Exception as e:
                return self._send(200, {"ok": False, "error": "lecture impossible (%s)" % e.__class__.__name__})
        if route == "/integ/events":   # v221 : journal de la veille (cloche)
            return self._send(200, {"ok": True, "events": (_watch_read().get("events") or [])[-60:]})
        if route == "/integ/feed":
            return self._send(200, {"ok": True, "feed": integ_feed(bool(parse_qs(u.query).get("force")))})
        if route == "/integ/queue":
            q, errs = integ_queue()
            return self._send(200, {"ok": True, "queue": q, "errors": errs})
        if route == "/history":
            qs = parse_qs(u.query)
            site = (qs.get("site") or [""])[0].strip()[:120]
            since = (qs.get("since") or [""])[0].strip()
            if since and not re.match(r"^\d{4}-\d{2}-\d{2}", since):
                return self._send(400, {"ok": False, "error": "since : date AAAA-MM-JJ attendue"})
            try:
                rows = read_history(site or None, since[:19] or None)
            except Exception as e:
                return self._send(500, {"ok": False, "error": "historique illisible : %s" % e.__class__.__name__})
            import datetime as _dte
            eds = {k: [_dte.datetime.fromtimestamp(t).isoformat(timespec="seconds") for t in v if isinstance(t, (int, float))]
                   for k, v in read_edits().items() if isinstance(v, list)}
            return self._send(200, {"ok": True, "history": rows, "edits": eds})
        if route == "/backup":   # v219 : sauvegarde sans secrets (JSON)
            return self._send(200, {"ok": True, "backup": backup_build(False)})
        if route == "/proxies":
            return self._send(200, {"ok": True, "proxies": proxies_public(), "require": proxies_required(), "supported": proxy_supported()})
        if route == "/settings":
            return self._send(200, {"ok": True, "settings": public_settings(read_settings())})
        if route == "/cron":
            return self._send(200, {"ok": True, "line": current_cron(),
                                    "cron": read_settings().get("cron") or {}})
        if route == "/alerts":
            return self._send(200, {"ok": True, "alerts": _alerts_masked()})
        if route == "/logs":
            logsdir = os.path.join(BASE, "data", "logs")
            LE_LOG = "/var/log/letsencrypt/letsencrypt.log"
            files = []
            try:
                files = [os.path.basename(f) for f in glob.glob(os.path.join(logsdir, "*"))
                         if os.path.isfile(f)]
            except Exception:
                files = []
            # Toujours proposer les journaux connus, même s'ils n'existent pas encore
            # (letsencrypt.log = journal systeme de certbot, hors data/logs)
            for known in ("cron.log", "tls.log", "letsencrypt.log", "inspect.log", "alerts.log"):
                if known not in files:
                    files.append(known)
            files = sorted(files)
            want = (parse_qs(u.query).get("file") or [""])[0]
            want = os.path.basename(want) if want else "cron.log"
            if want == "letsencrypt.log":
                path = LE_LOG
                allowed = True
            else:
                path = os.path.join(logsdir, want)
                allowed = (os.path.realpath(os.path.dirname(path)) == os.path.realpath(logsdir))
            txt = ""
            if allowed and os.path.isfile(path):
                try:
                    # Lecture de la FIN du fichier uniquement (128 Ko), 400 dernières
                    # lignes : evite de charger un journal qui grossit toute la journee
                    # et allege le rendu live cote navigateur.
                    with io.open(path, "rb") as f:
                        f.seek(0, 2)
                        size = f.tell()
                        f.seek(max(0, size - 131072))
                        chunk = f.read().decode("utf-8", "replace")
                    txt = "\n".join(chunk.splitlines()[-400:])
                except Exception:
                    txt = ""
            return self._send(200, {"ok": True, "log": _redact(txt), "files": files, "file": want})   # v227
        if route == "/refreshstate":
            return self._send(200, {"ok": True, "running": bool(_refreshing["on"])})
        if route == "/revisitstate":
            slug = slugify((parse_qs(u.query).get("slug") or [""])[0])
            with _revisiting_lock:
                running = slug in _revisiting
            return self._send(200, {"ok": True, "running": running})
        if route == "/tls/status":
            st = read_tls_state()
            cpath = _active_paths()[0]
            info = tls_cert_info() if os.path.exists(cpath) else None
            import shutil as _sh
            return self._send(200, {"ok": True, "enabled": https_on(), "mode": st.get("mode", "none"),
                                    "domain": st.get("domain", ""), "has_cert": bool(info), "cert": info,
                                    "ct_ip": CT_IP if os.environ.get("MAL_CT_IP") else "",   # v232 : sans adresse fournie (Docker), le navigateur donne la sienne
                                    "certbot": bool(_sh.which("certbot")) and not os.environ.get("MAL_NO_CERTBOT"),
                                    "letsencrypt": not os.environ.get("MAL_NO_CERTBOT")})
        return self._send(404, {"ok": False, "error": "not found"})

    def _fresh_cookie(self):
        """v227 : nouvelle session pour ce navigateur apres une rotation de server_secret (les autres sont fermees)."""
        tok = new_session(TTL_REMEMBER)
        return "%s=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=%d" % (COOKIE, tok, TTL_REMEMBER)   # Secure ajoute par _send en HTTPS

    def _same_origin(self):
        """v201 : un POST doit venir de la page du tableau de bord (Origin, sinon Referer, sur le meme hote)."""
        src = self.headers.get("Origin") or self.headers.get("Referer") or ""
        host = (self.headers.get("Host") or "").strip().lower()
        if not src or not host or src == "null":
            return False
        return _dest(src)[0] == _dest(host)[0]

    def do_POST(self):
        route = urlparse(self.path).path.rstrip("/")
        if not self._same_origin():
            return self._send(403, {"ok": False, "error": "requete refusee : elle ne vient pas de la page de Malinois"})
        try:
            data = self._body()
        except Exception as e:
            return self._send(400, {"ok": False, "error": "JSON invalide: %s" % e})

        # --- routes d'authentification (non protégées) ---
        if route == "/auth/login":
            if not is_configured():
                return self._send(400, {"ok": False, "error": "aucun mot de passe défini"})
            if load_auth().get("_broken"):   # v225 : fichier illisible -> ferme, et on dit pourquoi
                return self._send(503, {"ok": False, "error": "Fichier d'authentification illisible sur le serveur : Malinois reste fermé. Secours : supprimer data/auth.json puis redémarrer le service (le mot de passe est alors à redéfinir)."})
            _ip = (self.headers.get("X-Real-IP") or self.client_address[0] or "").strip()[:64]
            if login_blocked(_ip):
                return self._send(429, {"ok": False, "error": "Trop de tentatives. Réessaie dans quelques minutes."})
            if not check_password(data.get("password", "")):
                login_record_fail(_ip)
                return self._send(401, {"ok": False, "error": "Mot de passe incorrect"})
            if load_auth().get("twofa"):
                if not data.get("code"):
                    return self._send(200, {"ok": False, "need_2fa": True})
                if not check_totp(data.get("code", "")):
                    login_record_fail(_ip)
                    return self._send(401, {"ok": False, "need_2fa": True, "error": "Code 2FA invalide"})
            login_reset(_ip)
            tok = new_session(TTL_REMEMBER if data.get("remember") else TTL_SESSION)
            if data.get("remember"):
                ck = "%s=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=%d" % (COOKIE, tok, TTL_REMEMBER)
            else:
                ck = "%s=%s; Path=/; HttpOnly; SameSite=Lax" % (COOKIE, tok)  # cookie de session
            return self._send(200, {"ok": True}, cookie=ck)

        if route == "/auth/logout":
            ck = "%s=; Path=/; HttpOnly; Max-Age=0" % COOKIE
            return self._send(200, {"ok": True}, cookie=ck)

        if route == "/auth/password":
            # 1er réglage autorisé sans session ; changement = session requise + mot de passe actuel
            if is_configured():
                if not self._authed():
                    return self._send(401, {"ok": False, "error": "auth"})
                if not check_password(data.get("current", "")):
                    return self._send(401, {"ok": False, "error": "Mot de passe actuel incorrect"})
                if load_auth().get("twofa") and not check_totp((data.get("code") or "").strip()):   # v202
                    return self._send(401, {"ok": False, "error": "Code 2FA invalide : saisis le code actuel de ton application"})
            new = (data.get("new") or "").strip()
            if len(new) < 8:
                return self._send(400, {"ok": False, "error": "Mot de passe trop court (min 8 caractères)"})
            classes = sum(bool(re.search(p, new)) for p in (r"[a-z]", r"[A-Z]", r"\d", r"[^A-Za-z0-9]"))
            if len(new) < 12 and classes < 2:
                return self._send(400, {"ok": False, "error": "Mot de passe trop faible (ajoute majuscules/chiffres/symboles, ou allonge-le à 12+)"})
            set_password(new)
            tok = new_session(TTL_REMEMBER)
            ck = "%s=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=%d" % (COOKIE, tok, TTL_REMEMBER)
            return self._send(200, {"ok": True}, cookie=ck)

        if route == "/auth/2fa/init":
            if self._gate():
                return self._send(401, {"ok": False, "error": "auth"})
            try:
                import pyotp
            except Exception:
                return self._send(400, {"ok": False, "error": "pyotp non installé sur le serveur"})
            # v227 : activer la 2FA demande le mot de passe (une session volee ne peut pas verrouiller le proprietaire) ;
            # une 2FA deja active ne se remplace pas : la desactiver d'abord, avec son code
            if load_auth().get("twofa"):
                return self._send(400, {"ok": False, "error": "La 2FA est déjà active : désactive-la d'abord (avec le code actuel)."})
            if is_configured():
                _ip = (self.headers.get("X-Real-IP") or self.client_address[0] or "").strip()[:64]
                if login_blocked(_ip):
                    return self._send(429, {"ok": False, "error": "Trop de tentatives. Réessaie dans quelques minutes."})
                if not check_password(data.get("current", "")):
                    login_record_fail(_ip)
                    return self._send(401, {"ok": False, "error": "Mot de passe de Malinois incorrect", "reauth": True})
            sec = pyotp.random_base32()
            PENDING_2FA[cookie_token(self)] = sec
            name = read_settings().get("name", "Autovisit")
            uri = pyotp.totp.TOTP(sec).provisioning_uri(name=name, issuer_name="Autovisit")
            return self._send(200, {"ok": True, "secret": sec, "uri": uri})

        if route == "/auth/2fa/enable":
            if self._gate():
                return self._send(401, {"ok": False, "error": "auth"})
            sec = PENDING_2FA.get(cookie_token(self))
            if not sec:
                return self._send(400, {"ok": False, "error": "Lance d'abord la configuration 2FA"})
            try:
                import pyotp
                ok = pyotp.TOTP(sec).verify((data.get("code") or "").strip(), valid_window=1)
            except Exception:
                ok = False
            if not ok:
                return self._send(401, {"ok": False, "error": "Code invalide"})
            if load_auth().get("twofa"):   # v227
                return self._send(400, {"ok": False, "error": "La 2FA est déjà active."})
            import secrets as _sc
            a = load_auth(); a["totp_secret"] = sec; a["twofa"] = True; a["server_secret"] = _sc.token_hex(32); save_auth(a)
            PENDING_2FA.pop(cookie_token(self), None)
            return self._send(200, {"ok": True}, cookie=self._fresh_cookie())   # v227 : autres sessions fermees, celle-ci gardee

        if route == "/auth/2fa/disable":
            if self._gate():
                return self._send(401, {"ok": False, "error": "auth"})
            if load_auth().get("twofa") and not check_totp((data.get("code") or "").strip()):   # v201 : preuve exigee
                return self._send(401, {"ok": False, "error": "Code 2FA invalide : saisis le code actuel de ton application"})
            import secrets as _sc
            a = load_auth(); a["twofa"] = False; a.pop("totp_secret", None); a["server_secret"] = _sc.token_hex(32); save_auth(a)
            return self._send(200, {"ok": True}, cookie=self._fresh_cookie())   # v227 : autres sessions fermees, celle-ci gardee

        # --- toutes les autres routes POST sont protégées ---
        if self._gate():
            return self._send(401, {"ok": False, "error": "auth"})

        if route == "/test":
            if _refreshing["on"] or _cron_running():   # v225, v226 : collecte complete (interface ou planifiee) : on le dit plutot que d'attendre
                return self._send(409, {"ok": False, "busy": True, "error": "Une collecte complète est en cours : réessaie quand elle sera finie (rien n'a été modifié)."})
            try:
                site = data.get("site") or {}
                orig = slugify(data.get("original_slug", "") or "")
                site.setdefault("enabled", True)
                try:
                    _prev_secrets = read_site(orig or slugify(site.get("name", "")))
                except Exception:
                    _prev_secrets = {}
                # v201 : les secrets enregistres (mot de passe, 2FA, en-tetes, cookies) ne suivent pas une
                # nouvelle adresse : ils ne sont repris que si toutes les adresses restent sur les memes hotes.
                # v227 : toute adresse du site (y compris page de stats, messages, pre-visites) en http(s) non ambigue ;
                # les secrets restent si TOUTES les adresses restent sur les hotes d'avant, sans passer de https a http
                for _k, _v in _site_urls(site):
                    if _url_bad(_v):
                        raise ValueError("adresse invalide (%s) : http(s) attendu, sans espace, antislash ni identifiant" % _k)
                _old_h = {_dest(_v)[0] for _k, _v in _site_urls(_prev_secrets)}
                _new_h = {_dest(_v)[0] for _k, _v in _site_urls(site)}
                _keep = not _old_h or (_new_h <= _old_h and not (_dest(_prev_secrets.get("url"))[2] == "https" and _dest(site.get("url"))[2] == "http"))
                if not _keep:
                    _prev_secrets = {k: v for k, v in _prev_secrets.items() if k in ("proxy_id",)}
                if not site.get("password") and _keep:
                    site["password"] = _prev_secrets.get("password", "")
                # le chemin du fichier de cookies ne vient jamais du navigateur : il est recalcule
                if "session_cookies_file" in site:
                    _cf = os.path.join(BASE, "data", "cookies", (orig or slugify(site.get("name", ""))) + ".json")
                    if _keep and os.path.exists(_cf):
                        site["session_cookies_file"] = _cf
                    else:
                        site.pop("session_cookies_file")
                restore_site_secrets(site, _prev_secrets)
                if site.get("proxy_id") and not any(x["id"] == site["proxy_id"] for x in read_proxies()):
                    raise ValueError("proxy introuvable (supprime ?)")
                if "proxy_id" in site and not site["proxy_id"]:
                    site.pop("proxy_id")
                if not site.get("proxy_id") and proxies_required():
                    raise ValueError(_NO_DIRECT)
                # --- Methode d'authentification : exclusive, et pilotee par l'UI (v154) ---
                # auth_mode ("cookie" | "form") est le choix EXPLICITE du selecteur de la
                # modale : c'est la source de verite. Il n'est jamais ecrit sur disque (pop).
                #
                #   "cookie" -> les champs de login sont RETIRES de la config (et les cookies
                #               restaures depuis le disque si le payload n'en apporte pas) ;
                #   "form"   -> l'auth-cookies est retiree de la CONFIG. Le fichier
                #               data/cookies/<slug>.json n'est PAS supprime : retour arriere
                #               possible d'un clic ;
                #   absent   -> filet de securite v147 (client ancien, appel direct a l'API) :
                #               on ne DETRUIT pas un mode "cookies purs" existant. Sans lui,
                #               un enregistrement depuis la modale repassait WiHD/KaraGarga en
                #               mode formulaire et cassait l'acces.
                #
                # Objectif commun : plus AUCUNE config hybride (session_cookies_file +
                # post_url/username/password), qui faisait retenter un login form derriere les
                # cookies dans visit_site_session() -> echec 2FA/captcha et messages trompeurs.
                _auth_mode = site.pop("auth_mode", "")
                _LOGIN_KEYS = ("post_url", "username", "password", "username_field",
                               "password_field", "csrf_field", "extract_hidden_fields",
                               "extra_fields")
                if _auth_mode == "form":
                    site.pop("session_cookies_file", None)
                    site.pop("session_cookies", None)
                else:
                    _has_ck = bool(site.get("session_cookies_file")) or ("session_cookies" in site)
                    if not _has_ck and _keep:
                        # Source de verite pour la restauration : le champ session_cookies_file
                        # de la config precedente OU, plus robuste, l'existence du fichier
                        # data/cookies/<slug>.json (qui survit meme si un enregistrement
                        # anterieur a deja efface le champ).
                        _sl = orig or slugify(site.get("name", ""))
                        try:
                            _prev = read_site(_sl)
                        except Exception:
                            _prev = {}
                        _ckfile = _prev.get("session_cookies_file")
                        if not _ckfile:
                            _cand = os.path.join(BASE, "data", "cookies", _sl + ".json")
                            if _sl and os.path.exists(_cand):
                                _ckfile = _cand
                        if _ckfile and os.path.exists(_ckfile):
                            site["session_cookies_file"] = _ckfile
                            if (_prev.get("user_agent") or "") and not site.get("user_agent"):
                                site["user_agent"] = _prev["user_agent"]
                            _has_ck = True
                    if _has_ck:
                        for _k in _LOGIN_KEYS:
                            site.pop(_k, None)
                    elif _auth_mode == "cookie" and not site.get("cf_solver"):
                        # Mode cookies demande explicitement mais rien a enregistrer : mieux
                        # vaut le dire que retomber en silence sur un login form incomplet.
                        raise ValueError("Mode cookies : colle les cookies de session "
                                         "(aucun cookie fourni, aucun fichier existant).")
                slug = slugify(site.get("name", ""))
                # v226 : un autre site porte deja ce nom : il serait ecrase (renommage, ou ajout sous un nom pris).
                # Le brouillon de ce meme essai (draft_slug, envoye par l'interface) n'est pas « un autre site ».
                if slug and os.path.exists(site_path(slug)) and slug != orig and slug != slugify(data.get("draft_slug") or ""):
                    raise ValueError("Un autre site porte déjà ce nom : choisis-en un autre.")
                created = not os.path.exists(site_path(slug)) if slug else True
                if not created and not os.path.exists(bak_path(slug)):
                    os.makedirs(BAK_DIR, exist_ok=True)
                    shutil.copy2(site_path(slug), bak_path(slug))
                write_site(site)
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            mark_edit(site.get("name", ""))
            ok, log = test_site(site["name"])
            mark_edit(site.get("name", ""))
            return self._send(200, {"ok": True, "slug": slug, "created": created,
                                    "login_ok": ok, "log": log})

        if route == "/confirm":
            try:
                slug = slugify(data.get("slug", ""))
                orig = slugify(data.get("original_slug", "") or "")
                if orig and orig != slug and os.path.exists(site_path(orig)):
                    try:
                        oldname = read_site(orig).get("name", "")
                    except Exception:
                        oldname = ""
                    os.remove(site_path(orig))
                    clear_bak(orig)
                    if oldname:
                        prune_status(oldname)
                clear_bak(slug)
                try:
                    mark_edit(read_site(slug).get("name", ""))
                except Exception:
                    pass
                if data.get("logo"):
                    assign_logo(data.get("icon_key") or slug, data.get("logo"))
                # Pas de seconde connexion ici : le test a deja mis a jour le tableau
                # (evite de reutiliser le meme code 2FA -> faux echec).
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "slug": slug})

        if route == "/cancel":
            try:
                slug = slugify(data.get("slug", ""))
                orig = slugify(data.get("original_slug", "") or "")
                created = bool(data.get("created"))
                if slug:
                    if created and os.path.exists(site_path(slug)):
                        try:
                            _gone = read_site(slug).get("name", "")
                        except Exception:
                            _gone = ""
                        os.remove(site_path(slug))
                        if _gone:
                            prune_status(_gone)   # v226 : plus de « fantôme » dans le statut (ni dans les alertes)
                    elif os.path.exists(bak_path(slug)):
                        shutil.copy2(bak_path(slug), site_path(slug))
                    clear_bak(slug)
                if orig and orig != slug:
                    clear_bak(orig)
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True})

        if route == "/delete":
            try:
                slug = resolve_slug(data.get("slug", ""))
                if not slug:
                    raise ValueError("slug manquant")
                if not os.path.exists(site_path(slug)):
                    raise ValueError("site introuvable : %s (deja supprime ?)" % (data.get("slug") or "?"))
                name = ""
                try:
                    name = read_site(slug).get("name", "")
                except Exception:
                    pass
                if os.path.exists(site_path(slug)):
                    os.remove(site_path(slug))
                clear_bak(slug)
                if name:
                    prune_status(name)
                else:
                    regenerate_status()
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "slug": slug})

        if route == "/toggle":
            try:
                slug = resolve_slug(data.get("slug", ""))
                if not slug or not os.path.exists(site_path(slug)):
                    raise ValueError("site introuvable : %s" % (data.get("slug") or "?"))
                d = read_site(slug)
                d["enabled"] = not d.get("enabled", True)
                atomic_write_json(site_path(slug), d, 0o600, indent=2)   # v226
                set_status_disabled(d.get("name", ""), not d["enabled"])
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "slug": slug, "enabled": d["enabled"]})

        if route == "/inspect":
            # Capture ce que le bot recoit reellement sur la page de stats (HTML ou JSON),
            # via la variable d'env AUTOVISIT_INSPECT lue par autovisit patche.
            if _refreshing["on"] or _cron_running():   # v225, v226
                return self._send(409, {"ok": False, "busy": True, "error": "Une collecte complète est en cours : réessaie quand elle sera finie (rien n'a été modifié)."})
            try:
                slug = slugify(data.get("slug", ""))
                name = ""
                try:
                    name = read_site(slug).get("name", "")
                except Exception:
                    name = ""
                if not name:
                    return self._send(404, {"ok": False, "error": "site introuvable"})
                mark_edit(name)
                dump = os.path.join(BASE, "data", ".inspect_" + slug + ".txt")
                try:
                    os.remove(dump)
                except Exception:
                    pass
                # On sauvegarde le fichier site entier, on le modifie temporairement pour
                # forcer la capture de la bonne page, puis on restaure tout a la fin.
                sp = site_path(slug)
                orig_text = None
                try:
                    orig_text = io.open(sp, encoding="utf-8").read()
                except Exception:
                    orig_text = None
                # v202 : copie de secours (restauree au demarrage si le service s'arrete pendant la capture),
                # et une visite a la fois avec celles lancees depuis l'interface
                _ibak = os.path.join(BAK_DIR, slug + ".inspect")
                if orig_text is not None:
                    try:
                        os.makedirs(BAK_DIR, exist_ok=True)
                        atomic_write_text(_ibak, orig_text, 0o600)
                    except Exception:
                        pass
                _regen_lock.acquire()
                _probe = None   # v226 : configuration d'essai ecrite pour la capture (None : fichier non touche)
                _cl = _flock(COLLECT_LOCK, 150)   # v226 : pas pendant la collecte planifiee (elle visiterait la sonde)
                try:
                    _cl.__enter__()
                except LockBusy:
                    _regen_lock.release()
                    return self._send(409, {"ok": False, "busy": True, "error": "Une collecte planifiée est en cours : réessaie quand elle sera finie (rien n'a été modifié)."})
                try:
                    try:
                        raw = json.loads(orig_text) if orig_text else read_site(slug)
                        # URL de la page de stats : override de la requete si present, sinon stockee.
                        if "extra_url" in data:
                            eu = _abs_url(raw, data.get("extra_url"))
                            if eu and (_url_bad(eu) or not _same_site(eu, raw.get("url") or raw.get("verify_url"))):   # v227
                                eu = ""   # adresse hors du site : la capture se fait sur la page habituelle
                        else:
                            eu = (raw.get("extra_url") or "").strip()
                        if eu:
                            # Page de stats separee : on vide stats (sinon extract_stats se
                            # declenche d'abord sur l'accueil) et on met la sonde dans
                            # extra_stats -> le hook capture bien la page extra_url.
                            raw["extra_url"] = eu
                            raw["extra_format"] = "html"
                            raw["extra_stats"] = {"_malinois_probe": "(?!)"}
                            raw["stats"] = {}
                            raw.pop("stats_json", None)
                            atomic_write_json(sp, raw, 0o600, indent=2); _probe = json.loads(json.dumps(raw))
                        elif not raw.get("stats") and not raw.get("stats_json"):
                            # Sonde sur l'accueil (aucune regex configuree).
                            if raw.get("api_json"):
                                raw["stats_json"] = {"_malinois_probe": "x"}
                            else:
                                raw["stats"] = {"_malinois_probe": "(?!)"}
                            atomic_write_json(sp, raw, 0o600, indent=2); _probe = json.loads(json.dumps(raw))
                    except Exception:
                        pass
                    env = dict(os.environ); env["AUTOVISIT_INSPECT"] = dump
                    _inspect_log("Inspection lancee : %s" % name)
                    proc_err = ""
                    try:
                        p = subprocess.run([sys.executable, SCRIPT, "--site", name],
                                           cwd=BASE, capture_output=True, text=True, timeout=180, env=env)
                        proc_err = (p.stderr or p.stdout or "")[-600:]
                    except Exception as _e:
                        proc_err = str(_e)
                    # Restauration du fichier site. v226 : seulement s'il a ete modifie pour la capture ; une
                    # modification faite pendant la capture (activer, proxy, statistiques…) est gardee, hors cles de la sonde
                    if orig_text is not None and _probe is not None:
                        try:
                            _keep = json.loads(orig_text)
                            try:
                                _now = read_site(slug)
                            except Exception:
                                _now = _probe
                            _PK = ("stats", "stats_json", "extra_stats", "extra_url", "extra_format")
                            for _k in set(_now) | set(_probe):
                                if _k in _PK or _now.get(_k) == _probe.get(_k):
                                    continue
                                if _k in _now:
                                    _keep[_k] = _now[_k]
                                else:
                                    _keep.pop(_k, None)
                            atomic_write_json(sp, _keep, 0o600, indent=2)
                        except Exception:
                            try:
                                atomic_write_text(sp, orig_text, 0o600)
                            except Exception:
                                pass
                    try:
                        os.remove(_ibak)
                    except Exception:
                        pass
                finally:
                    try:
                        _cl.__exit__(None, None, None)
                    except Exception:
                        pass
                    _regen_lock.release()
                content = ""
                try:
                    import io as _io
                    content = _io.open(dump, encoding="utf-8", errors="replace").read()
                except Exception:
                    content = ""
                # v146 : la capture est la reponse BRUTE du tracker -> elle peut contenir des
                # secrets (api_key, token, cookies de session...). On les masque AVANT tout
                # renvoi/affichage : la valeur d'une cle sensible est remplacee par «***masque***».
                if content:
                    try:
                        content = re.sub(
                            r'("(?:[A-Za-z_]*(?:api[_-]?key|token|secret|password|passwd|pwd|auth|cookie|session|bearer)[A-Za-z_]*)"\s*:\s*)"[^"]*"',
                            r'\1"***masque***"', content, flags=re.IGNORECASE)
                        # v201 : HTML aussi — passkey et jetons dans les liens (RSS, telechargement), champs caches
                        _SK = r'(?:passkey|torrent_pass|authkey|auth_key|rsskey|rss_key|apikey|api_key|api_token|token|secret|sid|pid)'
                        content = re.sub(r'([?&;](?:amp;)?' + _SK + r'=)[^&"\'<>\s]+', r'\1***masque***', content, flags=re.IGNORECASE)
                        content = re.sub(r'(<input\b[^>]*\bname=["\']?[^"\'>]*' + _SK + r'[^"\'>]*["\']?[^>]*\bvalue=)("[^"]*"|\'[^\']*\'|[^\s>]+)',
                                         r'\1"***masque***"', content, flags=re.IGNORECASE)
                        content = re.sub(r'(<input\b[^>]*\bvalue=)("[^"]*"|\'[^\']*\')([^>]*\bname=["\']?[^"\'>]*' + _SK + r')',
                                         r'\1"***masque***"\3', content, flags=re.IGNORECASE)
                        content = re.sub(r'(?<![0-9a-f])[0-9a-f]{32,64}(?![0-9a-f])', '***masque***', content, flags=re.IGNORECASE)
                    except Exception:
                        pass
                try:
                    os.remove(dump)
                except Exception:
                    pass
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            if not content:
                _inspect_log("Inspection %s : rien capture (login en echec / 2FA / anti-bot ?)%s"
                             % (name, ("\n" + proc_err) if proc_err else ""))
                _tail = [re.sub(r"(?i)(pass\w*|cookie\w*|token\w*|secret\w*|api_?key\w*|totp\w*|authorization|bearer|sessionid|csrf\w*)([\"'=:\s]+)([^\s,;\"'}]+)", r"\1\2***", l)[:220]
                         for l in (proc_err or "").splitlines() if l.strip()][-14:]   # v193 : fin du journal, caviardee
                return self._send(200, {"ok": False, "content": "", "log": "\n".join(_tail),
                    "error": "Rien capture : le bot n'a pas atteint la page apres connexion. Cause probable : login en echec (identifiants, 2FA, ou protection anti-bot type Cloudflare). Voir l'onglet Logs pour le detail."})
            truncated = len(content) > 200000
            _inspect_log("Inspection %s : OK (%d octets captures)" % (name, len(content)))
            return self._send(200, {"ok": True, "content": content[:200000], "truncated": truncated})

        if route == "/logosync":
            try:
                done = 0
                for pair in (data.get("pairs") or []):
                    if assign_logo(pair.get("key", ""), pair.get("logo", "")):
                        done += 1
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "assigned": done})

        if route == "/favsync":
            # Recupere le favicon des sites depuis leur domaine (le conteneur a Internet)
            # et l'ecrit dans icones/<slug>.png. targets = [{slug, domain}], force = bool.
            try:
                force = bool(data.get("force"))
                os.makedirs(ICONDIR, exist_ok=True)
                results = []
                for t in (data.get("targets") or []):
                    slug = _safe_key(t.get("slug", ""))
                    dom = (t.get("domain") or "").strip().lower()
                    if not slug or not dom:
                        continue
                    # v201 : un site rattache a un proxy n'est jamais contacte en direct, pas meme pour son icone
                    _px = None
                    try:
                        _sd = read_site(slugify(slug)) if os.path.exists(site_path(slugify(slug))) else {}
                    except Exception:
                        _sd = {}
                    if _sd.get("url"):
                        dom = _dest(_sd["url"])[0] or dom
                    if _sd.get("proxy_id"):
                        _x = next((x for x in read_proxies() if x["id"] == _sd["proxy_id"]), None)
                        if not _x:
                            results.append({"slug": slug, "ok": False, "error": "proxy introuvable"}); continue
                        _u = proxy_url(_x); _px = {"http": _u, "https": _u}
                    elif proxies_required():
                        results.append({"slug": slug, "ok": False, "error": "connexions directes bloquees"}); continue
                    dest = os.path.join(ICONDIR, slug + ".png")
                    if not force and os.path.exists(dest):
                        results.append({"slug": slug, "ok": True, "skipped": True})
                        continue
                    ok = fetch_favicon(dom, dest, _px)
                    if ok:
                        try:
                            os.chmod(dest, 0o644)
                        except Exception:
                            pass
                    results.append({"slug": slug, "ok": bool(ok)})
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "results": results})

        if route == "/refreshall":
            # Reactualise toutes les stats en arriere-plan (revisite chaque site).
            with _REFRESH_LOCK:   # v226 : deux demandes simultanees ne lancent plus deux collectes
                if _refreshing["on"]:
                    return self._send(200, {"ok": True, "already": True})
                _refreshing["on"] = True
            threading.Thread(target=_bg_refresh, daemon=True).start()
            return self._send(200, {"ok": True, "started": True})

        if route == "/proxies":
            try:
                if "require" in data:
                    with _proxies_lock:
                        write_proxies(read_proxies(), bool(data.get("require")))
                    return self._send(200, {"ok": True, "proxies": proxies_public(), "require": proxies_required()})
                if data.get("delete"):
                    proxy_delete(str(data.get("delete")))
                    return self._send(200, {"ok": True, "proxies": proxies_public()})
                if data.get("toggle"):   # v231 : activer / desactiver
                    proxy_set_off(str(data.get("toggle")), bool(data.get("off")))
                    return self._send(200, {"ok": True, "proxies": proxies_public()})
                pid = proxy_save(data)
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "id": pid, "proxies": proxies_public()})
        if route in ("/backup", "/restore") and not (route == "/restore" and data.get("dry")):
            # v225 : sauvegarde avec les secrets et restauration : mot de passe de Malinois (+ code 2FA) redemandes,
            # comme pour changer le mot de passe ; une session seule ne suffit pas a emporter ou remplacer les secrets
            if is_configured():
                _ip = (self.headers.get("X-Real-IP") or self.client_address[0] or "").strip()[:64]
                if login_blocked(_ip):
                    return self._send(429, {"ok": False, "error": "Trop de tentatives. Réessaie dans quelques minutes."})
                if not check_password(data.get("current", "")):
                    login_record_fail(_ip)
                    return self._send(401, {"ok": False, "error": "Mot de passe de Malinois incorrect", "reauth": True})
                if load_auth().get("twofa") and not check_totp((data.get("code") or "").strip()):
                    login_record_fail(_ip)
                    return self._send(401, {"ok": False, "error": "Code 2FA invalide : saisis le code actuel de ton application", "reauth": True})
        if route == "/backup":   # v219 : sauvegarde avec les secrets, chiffree
            try:
                return self._send(200, {"ok": True, "enc": backup_encrypt(str(data.get("passphrase") or ""))})
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
        if route == "/restore":
            try:
                bk = backup_read(data)
                if data.get("dry"):
                    return self._send(200, {"ok": True, "summary": backup_summary(bk)})
                return self._send(200, dict(ok=True, **backup_restore(bk)))
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)[:200]})
        if route == "/proxies/vpn":   # v231 : etat du VPN (serveur de controle de gluetun)
            try:
                st = vpn_state(str(data.get("id") or ""))
                return self._send(200, {"ok": True, "state": st, "proxies": proxies_public()})
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
        if route == "/proxies/test":
            r = proxy_test(str(data.get("id") or ""))
            r["proxies"] = proxies_public()
            return self._send(200, r)
        if route == "/siteproxy":
            try:
                slug = resolve_slug(data.get("slug", ""))
                if not slug or not os.path.exists(site_path(slug)):
                    raise ValueError("site introuvable")
                nm = site_set_proxy(slug, str(data.get("proxy_id") or ""))
                mark_edit(nm)
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "slug": slug})

        if route == "/revisit":
            # Re-visite UN site existant (rafraichit ses stats) sans modifier sa config.
            try:
                slug = slugify(data.get("slug", ""))
                name = ""
                try:
                    name = read_site(slug).get("name", "")
                except Exception:
                    name = ""
                if not name:
                    return self._send(404, {"ok": False, "error": "site introuvable"})
                # Revisite en arriere-plan : on rend la main tout de suite. Garder la
                # connexion ouverte pendant ~180 s saturerait le pool du navigateur et
                # bloquerait les requetes suivantes (ex. /sitestats).
                with _revisiting_lock:
                    already = slug in _revisiting
                    if not already:
                        _revisiting.add(slug)
                if not already:
                    threading.Thread(target=_bg_revisit, args=(slug, name), daemon=True).start()
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "started": True})

        if route == "/sitestats":
            # Edition manuelle des regex de stats d'un site (depuis l'inspection).
            try:
                slug = slugify(data.get("slug", ""))
                d = read_site(slug)
                es = data.get("extra_stats")
                mark_edit(d.get("name", ""))
                if "extra_url" in data:
                    eu = _abs_url(d, data.get("extra_url"))
                    if eu and (_url_bad(eu) or not _same_site(eu, d.get("url") or d.get("verify_url"))):   # v227
                        raise ValueError("la page des statistiques doit être une adresse du site lui-même")
                    if eu:
                        # Stats sur une page separee : regex dans extra_stats, accueil vide.
                        d["extra_url"] = eu
                        d["extra_format"] = "html"
                        if isinstance(es, dict):
                            d["extra_stats"] = es
                        d["stats"] = {}
                        d.pop("stats_json", None)
                    else:
                        # URL videe -> retour aux stats de l'accueil.
                        d.pop("extra_url", None)
                        d.pop("extra_stats", None)
                        d.pop("extra_format", None)
                elif isinstance(es, dict):
                    d["extra_stats"] = es
                st = data.get("stats")
                if st is not None:
                    if not isinstance(st, dict):
                        return self._send(400, {"ok": False, "error": "stats: objet JSON attendu"})
                    d["stats"] = st
                sj = data.get("stats_json")
                if sj is not None and isinstance(sj, dict):
                    d["stats_json"] = sj
                # Sauvegarde de securite : archive la config PRECEDENTE (telle que
                # sur disque) avant ecrasement -> data/.statsbak/<slug>.json.
                # Restauration manuelle possible depuis l'hote si besoin.
                try:
                    bakdir = os.path.join(BASE, "data", ".statsbak"); os.makedirs(bakdir, exist_ok=True)
                    shutil.copy2(site_path(slug), os.path.join(bakdir, slug + ".json"))
                except Exception:
                    pass
                # Ecriture STATS-ONLY : on reecrit le MEME fichier que celui lu
                # (site_path(slug)), SANS passer par write_site -> pas de
                # re-validation auth (post_url/password/cookies) qui pourrait lever
                # une erreur et bloquer l'enregistrement de simples regex, et aucun
                # risque de re-slugification ecrivant dans un autre fichier.
                p = site_path(slug)
                atomic_write_json(p, d, 0o600, indent=2)   # v226
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "slug": slug, "keys": sorted((d.get("stats") or {}).keys())})

        if route == "/logsclear":
            # Vide (tronque) le journal selectionne. data/logs/* + letsencrypt.log
            # (journal systeme de certbot ; service en root, certbot le realimente).
            logsdir = os.path.join(BASE, "data", "logs")
            want = os.path.basename(data.get("file", "") or "")
            if not want:
                return self._send(400, {"ok": False, "error": "Aucun journal indique."})
            if want == "letsencrypt.log":
                path = "/var/log/letsencrypt/letsencrypt.log"
            else:
                path = os.path.join(logsdir, want)
                if os.path.realpath(os.path.dirname(path)) != os.path.realpath(logsdir):
                    return self._send(400, {"ok": False, "error": "Chemin de journal invalide."})
            try:
                if os.path.isfile(path):
                    with io.open(path, "w", encoding="utf-8") as f:
                        f.write("")
                return self._send(200, {"ok": True, "file": want})
            except Exception as e:
                return self._send(500, {"ok": False, "error": "Vidage impossible : %s" % e})
        if route == "/siterestore":
            # Restaure la config de stats depuis la derniere sauvegarde
            # (data/.statsbak/<slug>.json), ecrite avant le dernier enregistrement.
            try:
                slug = slugify(data.get("slug", ""))
                bakf = os.path.join(BASE, "data", ".statsbak", slug + ".json")
                if not os.path.exists(bakf):
                    return self._send(404, {"ok": False, "error": "Aucune sauvegarde pour ce site (enregistre au moins une fois avant)."})
                bak = json.load(open(bakf, encoding="utf-8"))
                d = read_site(slug)
                # On ne restaure QUE les champs de stats (pas l'auth / mdp).
                for k in ("stats", "stats_json", "extra_stats", "extra_url", "extra_format"):
                    d.pop(k, None)
                for k in ("stats", "stats_json", "extra_stats", "extra_url", "extra_format"):
                    if k in bak:
                        d[k] = bak[k]
                p = site_path(slug)
                atomic_write_json(p, d, 0o600, indent=2)   # v226
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "slug": slug, "keys": sorted((d.get("stats") or {}).keys())})

        if route == "/settings":
            try:
                s = write_settings(data)
                # Ne touche au cron via cron_hours QUE si aucune planification structurée n'existe
                if "cron_hours" in data and data["cron_hours"] and not read_settings().get("cron"):
                    update_cron(data["cron_hours"])
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "settings": public_settings(s)})

        if route == "/cron":
            try:
                opts = {
                    "minute": data.get("minute", 0),
                    "hour": data.get("hour", 6),
                    "mode": data.get("mode", "interval"),
                    "interval_days": data.get("interval_days", 1),
                    "weekdays": data.get("weekdays", []),
                    "interval_hours": data.get("interval_hours", 6),
                }
                ok = set_cron(opts)
                if not ok:
                    return self._send(400, {"ok": False, "error": "Écriture du crontab impossible."})
                write_settings({"cron": opts})
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "line": current_cron(), "cron": opts})

        if route == "/alerts":
            try:
                _update_alerts(data)
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True, "alerts": _alerts_masked()})

        if route == "/probe":
            try:
                res = site_probe(data.get("url"), str(data.get("proxy_id") or "")); res["all_ok"] = res.pop("ok", False)   # v186 : « ok » = la requete a abouti
                return self._send(200, dict(res, ok=True))
            except IntegError as e:
                return self._send(200, {"ok": False, "error": str(e)})
            except Exception as e:
                return self._send(400, {"ok": False, "error": "requete invalide (%s)" % e.__class__.__name__})

        if route in ("/tc", "/tc/test"):
            try:
                if route == "/tc":
                    return self._send(200, {"ok": True, "tc": tc_save(data)})
                r = tc_test(data)
                return self._send(200, dict(ok=True, tc=tc_public(), **r))
            except IntegError as e:
                return self._send(200, {"ok": False, "error": str(e), "tc": tc_public()})
            except Exception as e:
                return self._send(400, {"ok": False, "error": "requete invalide (%s)" % e.__class__.__name__})

        if route in ("/integ", "/integ/test", "/integ/add"):
            try:
                if route == "/integ":
                    return self._send(200, {"ok": True, "integ": integ_save(data)})
                if route == "/integ/test":
                    r = integ_test(data)
                    return self._send(200, dict(ok=True, integ=integ_public(), **r))
                title = integ_add(data.get("kind"), data.get("id"))
                return self._send(200, {"ok": True, "title": title})
            except IntegError as e:
                return self._send(200, {"ok": False, "error": str(e)})
            except Exception as e:
                return self._send(400, {"ok": False, "error": "requete invalide (%s)" % e.__class__.__name__})

        if route == "/alerts/test":
            try:
                if data.get("save"):
                    _update_alerts(data)
                evt = data.get("event")
                if evt in ALERT_EVENTS or evt in LEGACY_EVENTS:   # v165/v172 : essai d'un evenement vers ses canaux
                    c0 = read_alerts(); ev0 = c0.get("events") or {}
                    base = ev0.get(evt) if evt in ev0 else (list(_SENDERS) if (evt in LEGACY_EVENTS and c0.get(LEGACY_EVENTS[evt])) else [])
                    chs = [c for c in (base or []) if (c0.get(c) or {}).get("enabled")]
                    if not chs:
                        return self._send(200, {"ok": False, "error": "Aucun canal actif coché pour cet événement."})
                    lab = {"down": "site injoignable", "ratio": "ratio sous le minimum", "mp": "message prive non lu", "grade": "changement de grade",
                           "echec": "echec d'une visite", "recovery": "retour a la normale", "summary": "resume de la collecte", "na": "statistiques non lues",
                           "fl": "freeleech", "invit": "invitations ouvertes", "arrimp": "import *arr", "tcdone": "telechargement termine", "ixfail": "indexeur en echec", "disk": "disque presque plein"}.get(evt, evt)
                    res = send_alert("Malinois : test (%s)" % lab, "Ceci est un essai de l'evenement « %s » envoye depuis le dashboard Malinois." % lab,
                                     {"site": "(essai)", "statut": lab, "stats": ""}, chs)
                    return self._send(200, {"ok": all(r[1] for r in res), "detail": "; ".join("%s : %s" % (r[0], "OK" if r[1] else ("échec — " + r[2])) for r in res)})
                ch = data.get("channel")
                if ch:
                    ok, err = test_channel(ch)
                    label = {"email": "E-mail", "telegram": "Telegram", "webhook": "Webhook"}.get(ch, ch)
                    return self._send(200, {"ok": ok,
                        "detail": "%s : %s" % (label, "OK" if ok else ("échec — " + err))})
                results = send_alert("Malinois : test de notification",
                                     "Ceci est un message de test envoye depuis le dashboard Malinois.")
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            if not results:
                return self._send(200, {"ok": False, "error": "Aucun canal actif/complet a tester."})
            ok = all(r[1] for r in results)
            detail = "; ".join("%s : %s" % (r[0], "OK" if r[1] else ("échec — " + r[2])) for r in results)
            return self._send(200, {"ok": ok, "detail": detail})

        if route == "/favicon":
            try:
                if data.get("delete"):
                    delete_favicon()
                    write_settings({"favicon": False})
                    return self._send(200, {"ok": True, "deleted": True})
                if not data.get("data"):
                    raise ValueError("image manquante")
                save_favicon(data["data"])
                write_settings({"favicon": True})
            except Exception as e:
                return self._send(400, {"ok": False, "error": str(e)})
            return self._send(200, {"ok": True})

        if route == "/tls/selfsigned":
            ok, msg = gen_selfsigned({
                "cn": data.get("cn") or "",
                "san": data.get("san") or data.get("hosts") or [CT_IP],
                "org": data.get("org") or "",
                "ou": data.get("ou") or "",
                "country": data.get("country") or "",
                "days": data.get("days") or 825,
            })
            if not ok:
                _tls_log("Cert auto-signe ECHEC : " + str(msg))
                return self._send(400, {"ok": False, "error": msg})
            st = read_tls_state(); st["mode"] = "selfsigned"; st.pop("domain", None); write_tls_state(st)
            _tls_log("Cert auto-signe genere (CN=%s)" % (data.get("cn") or CT_IP))
            return self._send(200, {"ok": True, "cert": tls_cert_info()})

        if route == "/tls/import":
            ok, msg = install_pair(data.get("cert", "") or "", data.get("key", "") or "")
            if not ok:
                _tls_log("Import de cert ECHEC : " + str(msg))
                return self._send(400, {"ok": False, "error": msg})
            st = read_tls_state(); st["mode"] = "import"; st.pop("domain", None); write_tls_state(st)
            _tls_log("Cert importe avec succes")
            return self._send(200, {"ok": True, "cert": tls_cert_info()})

        if route == "/tls/certbot":
            dom = re.sub(r"[^a-zA-Z0-9.-]", "", (data.get("domain") or "").strip())
            ok, msg = run_certbot(dom, data.get("email", ""), bool(data.get("staging")))
            if not ok:
                return self._send(400, {"ok": False, "error": msg})
            st = read_tls_state(); st["mode"] = "certbot"; st["domain"] = dom; write_tls_state(st)
            ok2, msg2 = apply_nginx(True)
            if not ok2:
                return self._send(400, {"ok": False, "error": "Certificat obtenu, mais nginx : " + msg2})
            st = read_tls_state(); st["enabled"] = True; write_tls_state(st)
            return self._send(200, {"ok": True, "cert": tls_cert_info(), "domain": dom})

        if route == "/tls/enable":
            if not (os.path.exists(TLS_CERT) and os.path.exists(TLS_KEY)):
                return self._send(400, {"ok": False, "error": "Aucun certificat : genere ou importe d'abord."})
            ok, msg = apply_nginx(True)
            if not ok:
                _tls_log("Activation HTTPS ECHEC (nginx) : " + str(msg))
                return self._send(400, {"ok": False, "error": msg})
            st = read_tls_state(); st["enabled"] = True; write_tls_state(st)
            _tls_log("HTTPS active")
            return self._send(200, {"ok": True})

        if route == "/tls/disable":
            ok, msg = apply_nginx(False)
            if not ok:
                _tls_log("Desactivation HTTPS ECHEC (nginx) : " + str(msg))
                return self._send(400, {"ok": False, "error": msg})
            st = read_tls_state(); st["enabled"] = False; write_tls_state(st)
            _tls_log("HTTPS desactive")
            return self._send(200, {"ok": True})

        return self._send(404, {"ok": False, "error": "not found"})


if __name__ == "__main__":
    if "--write-nginx" in sys.argv:
        if "--http" in sys.argv:   # v232 : repli du demarrage (image Docker) quand nginx refuse la configuration HTTPS
            open(NGINX_SITE, "w", encoding="utf-8").write(nginx_config(False))
            print("nginx config ecrite (HTTP, repli) -> %s" % NGINX_SITE, flush=True)
            sys.exit(0)
        https = write_nginx_from_state()
        print("nginx config ecrite (%s) -> %s" % ("HTTPS" if https else "HTTP", NGINX_SITE), flush=True)
        sys.exit(0)
    if "--check-alerts" in sys.argv:
        check_and_alert()
        sys.exit(0)
    if "--restore-cron" in sys.argv:
        # v232 : image Docker : le crontab n'est pas dans le volume des donnees ; au demarrage du conteneur, la ligne
        # de la collecte est recreee d'apres les reglages (chaque jour a 6 h si rien n'a encore ete choisi)
        if not current_cron():
            _co = read_settings().get("cron") or {}
            ok = set_cron(_co) if _co else update_cron(int(read_settings().get("cron_hours") or 24))
            print("collecte planifiee %s" % ("recreee : " + current_cron() if ok else "NON recreee (crontab)"), flush=True)
        sys.exit(0)
    for _f in glob.glob(os.path.join(BAK_DIR, "*.inspect")):   # v202 : capture interrompue -> fichier du site remis
        try:
            _sl = os.path.basename(_f)[:-len(".inspect")]
            if slugify(_sl) == _sl:
                shutil.copy2(_f, site_path(_sl)); os.remove(_f)
                print("capture interrompue : %s restaure" % _sl, flush=True)
        except Exception:
            pass
    for _f in glob.glob(os.path.join(BASE, "data", ".inspect_*.txt")):   # v226 : capture brute (non masquee) laissee par un arret
        try:
            os.remove(_f)
        except Exception:
            pass
    threading.Thread(target=_watch_loop, daemon=True).start()   # v221 : veille des outils *arr et des clients torrent
    print("web-api v5 sur http://%s:%d" % (HOST, PORT), flush=True)
    ThreadingHTTPServer((HOST, PORT), H).serve_forever()
