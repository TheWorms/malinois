#!/usr/bin/env python3
# MALINOIS : patches additifs pour autovisit.py
#   1) 2FA a etape separee dans le login hybride du mode session/Cloudflare
#   2) "inspect" : extract_stats / extract_stats_json deversent ce qu'ils recoivent
#      dans le fichier pointe par $AUTOVISIT_INSPECT (pour le bouton Inspecter).
# Idempotent (un marqueur par patch), sauvegarde unique, restauration si la
# compilation echoue.
import io, os, sys, py_compile

P = sys.argv[1] if len(sys.argv) > 1 else "/opt/tracker-autovisit/autovisit.py"
# On repart TOUJOURS de la base propre si elle existe (.malinois.bak, ecrite au 1er patch).
# Ainsi les patches sont RE-appliques a neuf a chaque deploiement : un patch dont la LOGIQUE
# change (ex. detecteur Cloudflare affine) est reellement mis a jour, au lieu d'etre saute
# parce que son marqueur est deja present dans un autovisit.py patche precedemment.
_BASE = P + ".malinois.bak"
# v225 : un autovisit.py sans aucun marqueur MALINOIS et different de la base est une nouvelle version amont :
# elle devient la base (sinon elle serait ecrasee en silence par l'ancienne base repatchee)
try:
    _cur = io.open(P, encoding="utf-8").read()
    if os.path.exists(_BASE) and "MALINOIS-" not in _cur and _cur != io.open(_BASE, encoding="utf-8").read():
        io.open(_BASE, "w", encoding="utf-8").write(_cur)
        print("MALINOIS patch : autovisit.py a change en amont -- nouvelle base retenue")
except Exception:
    pass
_READ = _BASE if os.path.exists(_BASE) else P
try:
    src = io.open(_READ, encoding="utf-8").read()
except Exception as e:
    print("MALINOIS patch : lecture impossible (%s) -- ignore" % e); sys.exit(0)

orig = src
applied = []

def _garde(text):
    """MALINOIS-PROXY-GARDE : sans le patch des proxys, la collecte d'origine visiterait en direct. On retire les sites
    rattaches a un proxy, et tous les sites si les connexions directes sont bloquees (Connexions > Proxys) ;
    proxies.json present mais illisible : tout est retire (on ne sait pas si le blocage est demande)."""
    g = '    cfg["sites"] = sites\n    return cfg\n'
    if g not in text or "MALINOIS-PROXY-GARDE" in text:
        return text if "MALINOIS-PROXY-GARDE" in text else None
    return text.replace(g, ('    _mpg = DATA_DIR / "proxies.json"   # MALINOIS-PROXY-GARDE\n'
                            '    try:\n'
                            '        _mreq = bool((json.load(open(_mpg, encoding="utf-8")) or {}).get("require")) if _mpg.exists() else False\n'
                            '    except Exception:\n'
                            '        _mreq = True\n'
                            '    cfg["sites"] = [] if _mreq else [s for s in sites if not s.get("proxy_id")]\n'
                            '    return cfg\n'), 1)

# ---- Patch 1 : 2FA session/Cloudflare ----
if "MALINOIS-2FA-SESSION" not in src:
    anchor = '            log.info("[" + name + "] Login effectue (HTTP " + str(r_post.status_code) + ")")'
    if anchor in src:
        block = "\n".join([
            "",
            "            # MALINOIS-2FA-SESSION : etape 2FA separee derriere Cloudflare/cookies",
            '            _t_url = site.get("totp_url"); _t_sec = site.get("totp_secret")',
            "            if _t_url and _t_sec:",
            '                _u = (getattr(r_post, "url", "") or "").lower()',
            '                _need = ("2fa" in _u) or ("two-factor" in _u) or ("two_factor" in _u) or ("/otp" in _u)',
            "                if not _need:",
            "                    try:",
            '                        _need = (\'name="\' + site.get("totp_field", "code") + \'"\') in r_post.text',
            "                    except Exception:",
            "                        _need = False",
            "                if _need:",
            "                    try:",
            "                        import pyotp as _po",
            "                        from urllib.parse import urljoin as _uj",
            "                        _code = _po.TOTP(_t_sec).now()",
            '                        _tf = site.get("totp_field", "code")',
            '                        _turl = _t_url if _t_url.startswith("http") else _uj(login_url, _t_url)',
            "                        _tp = {_tf: _code}",
            '                        _cf2 = site.get("csrf_field")',
            "                        _ct = extract_csrf(r_post.text, _cf2)",
            "                        if _ct:",
            '                            _tp[_cf2 if _cf2 else "_token"] = _ct',
            "                        time.sleep(random.uniform(0.4, 1.0))",
            "                        r_post = session.post(_turl, data=_tp, timeout=timeout, allow_redirects=True)",
            '                        log.info("[" + name + "] 2FA session : code envoye")',   # v227 : le code n'est plus journalise
            "                    except Exception as _e:",
            '                        log.error("[" + name + "] erreur 2FA session : " + str(_e))',
        ])
        src = src.replace(anchor, anchor + block, 1)
        applied.append("2FA-session")
    else:
        print("MALINOIS patch : ancre 2FA introuvable -- 2FA session ignore")

# ---- Patch 1b : anti-bot shield HD-Forever (login + 2FA formulaire classique) ----
# Le site injecte <input type="hidden" name="js_token" value=""> (rempli par un <script> :
# tks[i].value = '...') sur le LOGIN et sur l'OTP, plus un honeypot "website" (type=text, jamais
# extrait donc jamais envoye). L'OTP est rendu inline sur login.php (pas de redirection) et son
# formulaire poste sur login.php?act=otp : l'amont visait r2.url (login.php) -> code jamais evalue.
# 4 sous-patches a ancres courtes : (a) js_token au login ; (b) page OTP = reponse du POST si le
# re-GET ne la contient pas ; (c) js_token + bouton submit dans le payload OTP ; (d) POST OTP sur
# l'action du formulaire. + (e) detection 2FA : exiger le champ OTP dans la page (sinon un login
# rate sur la meme URL passait pour un "Echec apres 2FA").
if "MALINOIS-2FA-JSTOKEN" not in src:
    _sh = []
    _JS = r"""tks\[i\]\.value\s*=\s*[\'\"]([A-Za-z0-9]+)[\'\"]"""
    # (a) login : js_token depuis le script
    a = ('        extra_fields = site.get("extra_fields", {})\n'
         '        payload.update(extra_fields)\n')
    b = a + r"""        # MALINOIS-2FA-JSTOKEN (login) : champ hidden vide rempli par script (anti-bot shield)
        try:
            _jm = re.search(r"%s", r.text)
            if _jm:
                for _tm in re.finditer(r'<input[^>]+type=["\']hidden["\'][^>]*>', r.text, re.IGNORECASE):
                    _tg = _tm.group(0)
                    _nm = re.search(r'name=["\']([^"\']+)["\']', _tg)
                    if _nm and "js_token" in _nm.group(1) and not payload.get(_nm.group(1)):
                        payload[_nm.group(1)] = _jm.group(1)
                        log.info("[" + name + "] Champ hidden login rempli via script : " + _nm.group(1))
        except Exception as _e:
            log.warning("[" + name + "] erreur js_token login : " + str(_e))
""" % _JS
    if a in src:
        src = src.replace(a, b, 1); _sh.append("login")

    # (b) page OTP : si le re-GET de r2.url ne contient pas le champ OTP, garder la reponse du POST
    a = '            r2fa = session.get(r2.url, timeout=timeout)\n'
    b = a + r"""            # MALINOIS-2FA-JSTOKEN (page) : OTP rendu inline dans la reponse du POST (pas de redirection)
            try:
                _tfn = 'name="' + site.get("totp_field", "code") + '"'
                if _tfn not in r2fa.text and _tfn in r2.text:
                    r2fa = r2
                    log.info("[" + name + "] Page 2FA reprise de la reponse du POST (re-GET sans formulaire OTP)")
            except Exception:
                pass
"""
    if a in src:
        src = src.replace(a, b, 1); _sh.append("page")

    # (c) payload OTP : js_token via script + boutons submit du formulaire
    a = ('            hidden2 = extract_hidden_fields(r2fa.text, exclude=[csrf_field2 or "_token"])\n'
         '            totp_payload.update(hidden2)\n')
    b = ('            hidden2 = extract_hidden_fields(r2fa.text, exclude=[csrf_field2 or "_token"])\n'
         + r"""            # MALINOIS-2FA-JSTOKEN (otp) : champ hidden vide rempli par script + bouton submit
            _otp_action = None
            try:
                _jm = re.search(r"%s", r2fa.text)
                for _hk in list(hidden2.keys()):
                    if hidden2[_hk] == "" and "js_token" in _hk:
                        if _jm:
                            hidden2[_hk] = _jm.group(1)
                            log.info("[" + name + "] Champ hidden 2FA rempli via script : " + _hk)
                        else:
                            log.warning("[" + name + "] Champ hidden 2FA vide non resolu : " + _hk)
                # v229 : le formulaire qui contient le champ du code (une page peut en avoir plusieurs : recherche, langue...)
                _fms = list(re.finditer(r'<form\b([^>]*)>(.*?)</form>', r2fa.text, re.S | re.IGNORECASE))
                _tfq = site.get("totp_field", "code")
                _fm = next((_f for _f in _fms if ('name="' + _tfq + '"') in _f.group(2) or ("name='" + _tfq + "'") in _f.group(2)), _fms[0] if _fms else None)
                if _fm:
                    _ac = re.search(r'action=["\']([^"\']*)', _fm.group(1))
                    if _ac and _ac.group(1):
                        _otp_action = _ac.group(1)
                    for _sm in re.finditer(r'<input[^>]+type=["\']submit["\'][^>]*>', _fm.group(2), re.IGNORECASE):
                        _sn = re.search(r'name=["\']([^"\']+)["\']', _sm.group(0))
                        _sv = re.search(r'value=["\']([^"\']*)["\']', _sm.group(0))
                        if _sn and _sn.group(1) not in hidden2:
                            hidden2[_sn.group(1)] = _sv.group(1) if _sv else ""
            except Exception as _e:
                log.warning("[" + name + "] erreur js_token 2FA : " + str(_e))
            totp_payload.update(hidden2)
""" % _JS)
    if a in src:
        src = src.replace(a, b, 1); _sh.append("otp")

    # (d) POST OTP sur l'action du formulaire (ex. login.php?act=otp), sinon r2.url
    a = '            r3 = session.post(r2.url, data=totp_payload, timeout=timeout, allow_redirects=True)\n'
    b = r"""            # MALINOIS-2FA-JSTOKEN (post) : cible = action du formulaire OTP
            from urllib.parse import urljoin as _uj2
            _otp_target = _uj2(r2.url, _otp_action) if _otp_action else r2.url
            if _otp_target != r2.url:
                log.info("[" + name + "] POST 2FA vers " + _otp_target)
            r3 = session.post(_otp_target, data=totp_payload, timeout=timeout, allow_redirects=True)
"""
    if a in src:
        src = src.replace(a, b, 1); _sh.append("post")

    # (e) detection 2FA : URL de base ET champ OTP present dans la page
    a = '        if totp_secret and totp_url and totp_url.split("?")[0] in r2.url:\n'
    b = ('        if totp_secret and totp_url and totp_url.split("?")[0] in r2.url and (totp_url in r2.url or (\'name="\' + site.get("totp_field", "code") + \'"\') in r2.text):  # MALINOIS-2FA-JSTOKEN (detect)\n')
    if a in src:
        src = src.replace(a, b, 1); _sh.append("detect")

    if len(_sh) == 5:
        applied.append("2FA-jstoken[" + "+".join(_sh) + "]")
    elif _sh:
        print("MALINOIS patch : 2FA-jstoken PARTIEL (" + "+".join(_sh) + ") -- verifier autovisit.py")
        applied.append("2FA-jstoken[partiel:" + "+".join(_sh) + "]")
    else:
        print("MALINOIS patch : ancres 2FA-jstoken introuvables -- ignore")

# ---- Patch 2a : inspect HTML (extract_stats) ----
if "MALINOIS-INSPECT-HTML" not in src:
    a = "def extract_stats(html, patterns):"
    if a in src:
        block = "\n".join([
            "",
            "    # MALINOIS-INSPECT-HTML",
            "    import os as _os",
            '    _insf = _os.environ.get("AUTOVISIT_INSPECT")',
            "    if _insf and not _os.path.exists(_insf):",
            "        try:",
            '            open(_insf, "w", encoding="utf-8").write(html if isinstance(html, str) else str(html))',
            "        except Exception:",
            "            pass",
        ])
        src = src.replace(a, a + block, 1)
        applied.append("inspect-html")
    else:
        print("MALINOIS patch : ancre extract_stats introuvable -- inspect HTML ignore")

# ---- Patch 2b : inspect JSON (extract_stats_json) ----
if "MALINOIS-INSPECT-JSON" not in src:
    a = "def extract_stats_json(data, fields):"
    if a in src:
        block = "\n".join([
            "",
            "    # MALINOIS-INSPECT-JSON",
            "    import os as _os, json as _json",
            '    _insf = _os.environ.get("AUTOVISIT_INSPECT")',
            "    if _insf and not _os.path.exists(_insf):",
            "        try:",
            '            open(_insf, "w", encoding="utf-8").write(_json.dumps(data, ensure_ascii=False, indent=2) if not isinstance(data, str) else data)',
            "        except Exception:",
            "            pass",
        ])
        src = src.replace(a, a + block, 1)
        applied.append("inspect-json")
    else:
        print("MALINOIS patch : ancre extract_stats_json introuvable -- inspect JSON ignore")


# === Patches backend MALINOIS v78 (additifs, idempotents, best-effort) ===
# Note : sur un conteneur deja patche a chaud (session v77->v78), le contenu est
# deja present ; l'ancre "avant patch" ne matchera pas et le patch sera ignore
# proprement (le code fonctionnel reste en place). Sur un autovisit.py vierge,
# l'ancre matche et le patch s'applique.

# ---- Patch 3 : apijson dans visit_site_session (TR4KER) ----
# ---- Patch : visit_site_session -- lire stats_json (trackers apijson authentifies par cookie) ----
# Amont : le bloc "# Stats" de visit_site_session n'appelle que extract_stats (regex HTML).
# Un tracker apijson (TR4KER : api_json + stats_json + auth cookie) passe par cette fonction et
# ne remonte donc AUCUNE stat. On lit stats_json en priorite, puis les regex HTML EN COMPLEMENT
# NON DESTRUCTIF : une regex qui ne matche pas renvoie "N/A" et ne doit jamais ecraser une
# valeur JSON deja correcte (c'est ce qui mettait C411 en N/A).
if "MALINOIS-APIJSON-SESSION" not in src:
    a = ('    # Stats\n'
         '    site_stats = site.get("stats", {})\n'
         '    stats = {}\n'
         '    if site_stats:\n'
         '        stats = extract_stats(rv.text, site_stats)')
    b = ('    # Stats (MALINOIS-APIJSON-SESSION : stats_json prioritaire, regex HTML en complement)\n'
         '    site_stats = site.get("stats", {})\n'
         '    stats = {}\n'
         '    _sj = site.get("stats_json", {})\n'
         '    if _sj:\n'
         '        try:\n'
         '            stats = extract_stats_json(rv.json(), _sj)\n'
         '        except Exception as _je:\n'
         '            log.warning("[" + name + "] Erreur parsing stats JSON (session) : " + str(_je))\n'
         '    if site_stats:\n'
         '        _html = extract_stats(rv.text, site_stats)\n'
         '        for _k, _v in _html.items():\n'
         '            if _v != "N/A" or _k not in stats:\n'
         '                stats[_k] = _v')
    if a in src:
        src = src.replace(a, b, 1); applied.append("apijson-session")
    else:
        print("MALINOIS patch : ancre apijson-session introuvable -- ignore")

# ---- Patch 4 : identite Cloudflare unique, epinglee et reutilisee (v155) ----
# Remplace l'ancien MALINOIS-CF-COOKIE-PRIORITY. Celui-ci gardait le cf_clearance du FICHIER de
# cookies et jetait celui que le solveur venait d'obtenir -- tout en forcant quand meme l'UA du
# solveur sur la session. Or un cf_clearance n'est valable qu'avec l'User-Agent qui l'a obtenu :
# la requete partait donc avec un clearance et un UA de provenances differentes. Tant que le
# clearance exporte du navigateur etait frais, Cloudflare laissait passer ; des qu'il vieillissait
# (~30 min), c'etait 403 systematique. D'ou le comportement "erratique" de YGGReborn.
#
# Verifie en reel sur www.yggreborn.org, avec un seul et meme clearance issu du solveur :
#   clearance solveur + UA solveur          -> HTTP 200, 68865 o, page "Mon compte"
#   clearance solveur + UA de la config     -> HTTP 403,  5603 o, page "Just a moment..."
# et le meme clearance repasse a 200 sur une 2e requete puis 45 s plus tard : il est bien
# reutilisable, rien n'oblige a rappeler le solveur a chaque visite.
#
# Desormais : UNE identite (cf_clearance + User-Agent indissociables), memorisee dans
# data/cf_clearance/<slug>.json et reutilisee tant que Cloudflare l'accepte ; le solveur n'est
# appele qu'a la premiere utilisation ou apres un refus. Les cookies APPLICATIFS du fichier
# (session du compte) restent prioritaires et ne sont jamais ecrases : seul le cf_clearance
# est remplace, et il n'y en a jamais deux a la fois.
if "MALINOIS-CF-IDENTITY" not in src:
    _cfi = []

    # (a) helpers module : cache du couple (clearance, UA) + pose/echange du cookie
    _cfi_helper = '''# MALINOIS-CF-IDENTITY : un cf_clearance n'est valable qu'avec l'User-Agent qui l'a
# obtenu. On ne melange donc jamais un clearance et un UA de provenances differentes, et on
# conserve le couple obtenu pour le rejouer au lieu de rappeler le solveur a chaque visite.
_MALINOIS_CF_DIR = DATA_DIR / "cf_clearance"


def _malinois_cf_slug(name):
    s = re.sub(r"[^a-z0-9]+", "-", str(name or "site").lower()).strip("-")
    return s or "site"


def _malinois_cf_path(name):
    return _MALINOIS_CF_DIR / (_malinois_cf_slug(name) + ".json")


def _malinois_cf_load(name):
    """Couple (clearance, UA) memorise lors d'une resolution precedente, ou None."""
    try:
        d = json.load(open(str(_malinois_cf_path(name)), encoding="utf-8"))
    except Exception:
        return None
    if d.get("cf_clearance") and d.get("user_agent"):
        return d
    return None


def _malinois_cf_save(name, clearance, ua, domain, solver):
    """Memorise le couple. Fichier en 0600 : le clearance est un secret, comme les cookies."""
    import os as _os
    try:
        _MALINOIS_CF_DIR.mkdir(parents=True, exist_ok=True)
        p = str(_malinois_cf_path(name))
        with open(p, "w", encoding="utf-8") as f:
            json.dump({"cf_clearance": clearance, "user_agent": ua, "domain": domain,
                       "solver": solver, "obtained": int(time.time())}, f)
        try:
            _os.chmod(p, 0o600)
        except Exception:
            pass
    except Exception as e:
        log.warning("[" + name + "] clearance non memorise : " + str(e))


def _malinois_cf_forget(name):
    import os as _os
    try:
        _os.remove(str(_malinois_cf_path(name)))
    except Exception:
        pass


def _malinois_cf_domain(cookies_data, url):
    """Domaine ou poser le cf_clearance : celui des cookies du fichier, sinon l'hote cible."""
    for c in cookies_data or []:
        if c.get("domain"):
            return str(c["domain"]).lstrip(".")
    try:
        from urllib.parse import urlparse as _up
        return _up(url).hostname or ""
    except Exception:
        return ""


def _malinois_cf_put(cookies_data, clearance, domain):
    """Pose UN seul cf_clearance dans la liste : l'ancien (perime) est retire, jamais cumule."""
    out = [c for c in (cookies_data or []) if c.get("name") != "cf_clearance"]
    if clearance:
        out.append({"name": "cf_clearance", "value": clearance, "domain": domain, "path": "/"})
    return out


def _malinois_cf_swap(session, clearance, domain):
    """Meme chose, mais sur un jar deja constitue (re-resolution en cours de visite)."""
    try:
        for _c in list(session.cookies):
            if _c.name == "cf_clearance":
                try:
                    session.cookies.clear(_c.domain, _c.path, _c.name)
                except Exception:
                    pass
    except Exception:
        pass
    session.cookies.set("cf_clearance", clearance, domain=(domain or "").lstrip("."), path="/")


def _malinois_cf_blocked(rv):
    """Vrai si Cloudflare a refuse la requete (page de defi ou 403), pas un contenu normal."""
    try:
        txt = rv.text or ""
    except Exception:
        txt = ""
    low = txt.lower()
    hdr = str((getattr(rv, "headers", {}) or {}).get("cf-mitigated", "")).lower()
    strong = ("challenge" in hdr) or ("_cf_chl_opt" in txt) or ("cf_chl_" in low) \\
        or ("just a moment" in low) or ("un instant" in low) or ("attention required" in low)
    return (strong or getattr(rv, "status_code", 0) == 403) and len(txt) < 25000


def _malinois_cf_solve(site, name, solver, target, domain):
    """Appelle le solveur. -> (clearance, ua, source, autres cookies)

    Volontairement SANS memorisation : le couple n'est mis en cache qu'une fois prouve
    (cf. MALINOIS-CF-RETRY). Le solveur rend parfois un clearance que Cloudflare refuse
    ensuite -- le cacher a l'aveugle contaminerait toutes les visites suivantes."""
    log.info("[" + name + "] Resolution Cloudflare via FlareSolverr : " + solver)
    cks, ua = solve_cloudflare(solver, target, timeout=site.get("cf_solver_timeout", 60))
    if not cks or not ua:
        return None, None, None, []
    clear = next((c.get("value") for c in cks if c.get("name") == "cf_clearance"), None)
    if not clear:
        log.error("[" + name + "] FlareSolverr : aucun cf_clearance dans la reponse")
        return None, None, None, []
    return clear, ua, "nouvelle resolution", [c for c in cks if c.get("name") != "cf_clearance"]


'''
    _a_cfi = "def fetch_extra_stats("
    if _a_cfi in src:
        src = src.replace(_a_cfi, _cfi_helper + _a_cfi, 1)
        _cfi.append("helper")

    # (b) visit_site_session : choix de l'identite AVANT toute requete, UA pose sur la session
    #     (donc herite par verify_url, la page de stats extra_url, le login hybride, etc.)
    a = ('    # Resolution du challenge Cloudflare via FlareSolverr (si configure)\n'
         '    if cf_solver:\n'
         '        target = site.get("url") or site.get("verify_url")\n'
         '        log.info("[" + name + "] Resolution Cloudflare via FlareSolverr : " + cf_solver)\n'
         '        cf_cookies, cf_ua = solve_cloudflare(cf_solver, target, timeout=site.get("cf_solver_timeout", 60))\n'
         '        if not cf_cookies:\n'
         '            msg = "ECHEC [" + name + "] FlareSolverr n\'a pas resolu le challenge"\n'
         '            log.error(msg)\n'
         '            return False, msg, None\n'
         '        # L\'UA renvoye par FlareSolverr fait foi (le cf_clearance y est lie)\n'
         '        session.headers["User-Agent"] = cf_ua\n'
         '        log.info("[" + name + "] FlareSolverr OK -- UA force : " + cf_ua)\n'
         '        # Les cookies FlareSolverr sont ajoutes a ceux du fichier (s\'il y en a)\n'
         '        cookies_data = list(cookies_data) + list(cf_cookies)')
    b = ('    # MALINOIS-CF-IDENTITY : identite Cloudflare unique (clearance + UA indissociables).\n'
         '    # Le couple memorise est rejoue tel quel ; le solveur n\'est appele que s\'il n\'y en a\n'
         '    # pas encore, ou apres un refus de Cloudflare (voir MALINOIS-CF-RETRY plus bas).\n'
         '    _cf_ua = None\n'
         '    _cf_src = None\n'
         '    _cf_fresh = False\n'
         '    _cf_target = site.get("url") or site.get("verify_url")\n'
         '    _cf_dom = ""\n'
         '    if cf_solver:\n'
         '        _cf_dom = _malinois_cf_domain(cookies_data, _cf_target)\n'
         '        if site.get("use_curl_cffi"):\n'
         '            log.warning("[" + name + "] use_curl_cffi ignore : en mode solveur Cloudflare"\n'
         '                        " l\'identite (UA + clearance) vient du solveur -- option a retirer de la config")\n'
         '        _cf_other = []\n'
         '        _cached = _malinois_cf_load(name)\n'
         '        if _cached:\n'
         '            _cf_clear = _cached["cf_clearance"]\n'
         '            _cf_ua = _cached["user_agent"]\n'
         '            _cf_src = "clearance memorise"\n'
         '        else:\n'
         '            _cf_clear, _cf_ua, _cf_src, _cf_other = _malinois_cf_solve(\n'
         '                site, name, cf_solver, _cf_target, _cf_dom)\n'
         '            _cf_fresh = True\n'
         '        if not _cf_clear:\n'
         '            msg = "ECHEC [" + name + "] FlareSolverr n\'a pas resolu le challenge"\n'
         '            log.error(msg)\n'
         '            return False, msg, None\n'
         '        # Les cookies APPLICATIFS du fichier (session du compte) priment toujours et ne\n'
         '        # sont jamais ecrases par le solveur ; seul le cf_clearance est remplace.\n'
         '        _file_names = {c.get("name") for c in cookies_data}\n'
         '        cookies_data = list(cookies_data) + [c for c in _cf_other\n'
         '                                             if c.get("name") not in _file_names]\n'
         '        cookies_data = _malinois_cf_put(cookies_data, _cf_clear, _cf_dom)\n'
         '        # L\'UA accompagne le clearance sur TOUTES les requetes de la session.\n'
         '        session.headers["User-Agent"] = _cf_ua\n'
         '        log.info("[" + name + "] Identite Cloudflare : " + _cf_src + " -- UA " + _cf_ua)')
    if a in src:
        src = src.replace(a, b, 1); _cfi.append("session")

    # (c) re-resolution a la demande : un refus Cloudflare sur un clearance memorise signifie
    #     qu'il est perime -> on l'oublie, on en obtient un nouveau UNE fois, et on rejoue.
    a = ('    try:\n'
         '        rv = session.get(verify_url, timeout=timeout)\n'
         '    except Exception as e:\n'
         '        msg = "ECHEC [" + name + "] erreur GET verify_url : " + str(e)\n'
         '        log.error(msg)\n'
         '        return False, msg, None')
    b = a + ('\n\n'
             '    # MALINOIS-CF-RETRY : Cloudflare refuse -> le clearance n\'est pas (ou plus) valable.\n'
             '    # Deux cas, traites pareil : (1) le clearance memorise a expire ; (2) le solveur vient\n'
             '    # d\'en rendre un que Cloudflare rejette quand meme -- camoufox randomise son empreinte\n'
             '    # a chaque resolution et toutes ne sont pas rejouables depuis requests (constate : une\n'
             '    # resolution sur deux). Dans les deux cas on redemande un couple neuf -- clearance ET\n'
             '    # User-Agent remplaces ensemble, jamais l\'un sans l\'autre -- et on rejoue.\n'
             '    _cf_try = 0\n'
             '    while cf_solver and _cf_try < 2 and _malinois_cf_blocked(rv):\n'
             '        _cf_try += 1\n'
             '        log.warning("[" + name + "] Cloudflare refuse (HTTP " + str(rv.status_code) + ", "\n'
             '                    + str(_cf_src) + ") -- nouvelle resolution " + str(_cf_try) + "/2")\n'
             '        _malinois_cf_forget(name)\n'
             '        _c2, _u2, _s2, _x2 = _malinois_cf_solve(site, name, cf_solver, _cf_target, _cf_dom)\n'
             '        if not _c2:\n'
             '            msg = ("ECHEC [" + name + "] Cloudflare refuse et le solveur n\'a pas pu"\n'
             '                   " fournir de nouveau clearance")\n'
             '            log.error(msg)\n'
             '            return False, msg, None\n'
             '        _cf_clear = _c2\n'
             '        _cf_ua = _u2\n'
             '        _cf_src = _s2\n'
             '        _cf_fresh = True\n'
             '        _malinois_cf_swap(session, _cf_clear, _cf_dom)\n'
             '        session.headers["User-Agent"] = _cf_ua\n'
             '        try:\n'
             '            rv = session.get(verify_url, timeout=timeout)\n'
             '        except Exception as e:\n'
             '            msg = "ECHEC [" + name + "] erreur GET verify_url (apres re-resolution) : " + str(e)\n'
             '            log.error(msg)\n'
             '            return False, msg, None\n'
             '\n'
             '    # On ne memorise QUE le couple qui a effectivement ramene le contenu. Un clearance\n'
             '    # refuse est au contraire oublie, pour que la visite suivante reparte sur du neuf\n'
             '    # au lieu de rejouer du perime.\n'
             '    if cf_solver:\n'
             '        if _malinois_cf_blocked(rv):\n'
             '            _malinois_cf_forget(name)\n'
             '        elif _cf_fresh:\n'
             '            _malinois_cf_save(name, _cf_clear, _cf_ua, _cf_dom, cf_solver)\n'
             '            log.info("[" + name + "] Clearance valide -- memorise pour les visites suivantes")')
    if a in src:
        src = src.replace(a, b, 1); _cfi.append("retry")

    if len(_cfi) == 3:
        applied.append("cf-identity[" + "+".join(_cfi) + "]")
    elif _cfi:
        print("MALINOIS patch : cf-identity PARTIEL (" + "+".join(_cfi) + ") -- verifier autovisit.py")
        applied.append("cf-identity[partiel:" + "+".join(_cfi) + "]")
    else:
        print("MALINOIS patch : ancres cf-identity introuvables -- ignore")

# ---- Patch 5 : flux MFA -> stats JSON (C411) ----
# Remplace le bloc complet : condition + GET + stats_json + verif finale tolerante.
# ---- Patch : flux MFA JSON -- lire les stats (stats_json) et ne pas exiger success_keywords ----
# Amont : `if custom_keywords and verify_url:` -> pour un tracker apijson SANS success_keywords
# (C411 : success_json_field), tout le bloc verify/stats est saute et on retourne OK sans stats.
# Les stats de status.json sont recuperees depuis la ligne de log "[nom] Stats -- ..." : il suffit
# donc que le bloc s'execute et loggue. 3 sous-patches a ancres courtes (resistantes aux evolutions).
if "MALINOIS-MFA-STATSJSON" not in src:
    _mfa = []
    # (a) condition d'entree : declencher aussi si stats_json / stats / extra_stats sont configures
    a = ('                            if custom_keywords and verify_url:\n'
         '                                rv = session.get(verify_url, timeout=timeout, headers={"Accept-Encoding": "identity"} if use_curl else {})')
    b = ('                            # MALINOIS-MFA-STATSJSON : ne plus exiger success_keywords\n'
         '                            if verify_url and (custom_keywords or site.get("stats_json") or site.get("stats") or site.get("extra_stats")):\n'
         '                                _vh = {"Accept": "application/json"}\n'
         '                                if use_curl:\n'
         '                                    _vh["Accept-Encoding"] = "identity"\n'
         '                                rv = session.get(verify_url, timeout=timeout, headers=_vh)')
    if a in src:
        src = src.replace(a, b, 1); _mfa.append("cond")

    # (b) extraction : stats_json d'abord (apijson), puis regex HTML en complement
    a = ('                                # Stats\n'
         '                                site_stats = site.get("stats", {})\n'
         '                                stats = {}\n'
         '                                if site_stats:\n'
         '                                    stats = extract_stats(rv.text, site_stats)')
    b = ('                                # Stats (MALINOIS : stats_json prioritaire pour les trackers apijson)\n'
         '                                site_stats = site.get("stats", {})\n'
         '                                stats = {}\n'
         '                                _sj = site.get("stats_json", {})\n'
         '                                if _sj:\n'
         '                                    try:\n'
         '                                        stats = extract_stats_json(rv.json(), _sj)\n'
         '                                    except Exception as _je:\n'
         '                                        log.warning("[" + name + "] Erreur parsing stats JSON (MFA) : " + str(_je))\n'
         '                                if site_stats:\n'
         '                                    _html = extract_stats(rv.text, site_stats)\n'
         '                                    for _k, _v in _html.items():\n'
         '                                        if _v != "N/A" or _k not in stats:\n'
         '                                            stats[_k] = _v')
    if a in src:
        src = src.replace(a, b, 1); _mfa.append("statsjson")

    # (c) verification : ne chercher un mot-cle que s'il y en a un (sinon faux ECHEC)
    a = ('                                matched = next((kw for kw in custom_keywords if kw.lower() in rv.text.lower()), None)\n'
         '                                if matched:\n'
         '                                    msg = "OK [" + name + "] Connexion reussie apres MFA JSON (mot-cle : " + matched + ")"\n'
         '                                    log.info(msg)\n'
         '                                    return True, msg, None\n'
         '                                else:\n'
         '                                    msg = "ECHEC [" + name + "] MFA JSON ok mais mot-cle introuvable sur " + verify_url\n'
         '                                    log.warning(msg)\n'
         '                                    return False, msg, None')
    b = ('                                if custom_keywords:\n'
         '                                    matched = next((kw for kw in custom_keywords if kw.lower() in rv.text.lower()), None)\n'
         '                                    if matched:\n'
         '                                        msg = "OK [" + name + "] Connexion reussie apres MFA JSON (mot-cle : " + matched + ")"\n'
         '                                        log.info(msg)\n'
         '                                        return True, msg, None\n'
         '                                    else:\n'
         '                                        msg = "ECHEC [" + name + "] MFA JSON ok mais mot-cle introuvable sur " + verify_url\n'
         '                                        log.warning(msg)\n'
         '                                        return False, msg, None\n'
         '                                msg = "OK [" + name + "] Connexion reussie apres MFA JSON (stats lues)"\n'
         '                                log.info(msg)\n'
         '                                return True, msg, None')
    if a in src:
        src = src.replace(a, b, 1); _mfa.append("verify")

    if len(_mfa) == 3:
        applied.append("mfa-statsjson[" + "+".join(_mfa) + "]")
    elif _mfa:
        print("MALINOIS patch : mfa-statsjson PARTIEL (" + "+".join(_mfa) + ") -- verifier autovisit.py")
        applied.append("mfa-statsjson[partiel:" + "+".join(_mfa) + "]")
    else:
        print("MALINOIS patch : ancres mfa-statsjson introuvables -- ignore")

# ---- Patch 6 : mode cookie Playwright + User-Agent (Nostradamus / Anubis + LiveView) ----
if "malinois-cookie-playwright" not in src:
    anchor_np = '            page = browser.new_page()\n'
    if anchor_np in src:
        repl6 = (
            '            # malinois-cookie-playwright : contexte avec UA + reutilisation de session (cookies)\n'
            '            _ua = site.get("user_agent")\n'
            '            _ctx = browser.new_context(user_agent=_ua) if _ua else browser.new_context()\n'
            '            page = _ctx.new_page()\n'
            '            _scf = site.get("playwright_cookies_file")\n'
            '            _cookie_mode = bool(_scf)\n'
            '            if _cookie_mode:\n'
            '                try:\n'
            '                    import json as _json\n'
            '                    try:\n'
            '                        from urllib.parse import urlparse as _urlparse\n'
            '                        _host = _urlparse(site["url"]).hostname\n'
            '                    except Exception:\n'
            '                        _host = site["url"].split("/")[2]\n'
            '                    _raw = _json.load(open(_scf, encoding="utf-8"))\n'
            '                    _cks = []\n'
            '                    for _c in _raw:\n'
            '                        if not _c.get("name"):\n'
            '                            continue\n'
            '                        _ck = {"name": _c["name"], "value": _c.get("value", ""),\n'
            '                               "domain": _c.get("domain") or _host, "path": _c.get("path") or "/"}\n'
            '                        if _c.get("secure") is not None:\n'
            '                            _ck["secure"] = bool(_c["secure"])\n'
            '                        if _c.get("httpOnly") is not None:\n'
            '                            _ck["httpOnly"] = bool(_c["httpOnly"])\n'
            '                        _cks.append(_ck)\n'
            '                    _ctx.add_cookies(_cks)\n'
            '                    log.info("[" + name + "] " + str(len(_cks)) + " cookie(s) injecte(s) (session + Anubis) -- login saute (mode cookie)")\n'
            '                except Exception as _e:\n'
            '                    log.error("[" + name + "] echec injection cookies : " + str(_e))\n'
            '                    _cookie_mode = False\n'
        )
        src = src.replace(anchor_np, repl6, 1)
        _sa6 = '            log.info("[" + name + "] Chargement de la page de login (Playwright) : " + site["url"])'
        _ea6 = '            log.info("[" + name + "] URL apres 2FA : " + page.url)'
        _i6 = src.find(_sa6); _j6 = src.find(_ea6)
        if _i6 != -1 and _j6 != -1:
            _j6 += len(_ea6)
            _blk6 = src[_i6:_j6]
            _wrp6 = '            if not _cookie_mode:\n' + "\n".join(
                (("    " + ln) if ln.strip() else ln) for ln in _blk6.split("\n"))
            src = src[:_i6] + _wrp6 + src[_j6:]
            applied.append("cookie-playwright")
        else:
            print("MALINOIS patch : ancres login/2FA introuvables -- cookie-playwright ignore")
    else:
        print("MALINOIS patch : ancre new_page introuvable -- cookie-playwright ignore")

# ---- Patch : detection challenge Cloudflare (mode session + verify Playwright) ----
if "MALINOIS-CF-CHALLENGE" not in src:
    _cf_done = []
    a_sess = '    body_lower = rv.text.lower()\n\n    # Stats'
    blk4 = "\n".join([
        '    body_lower = rv.text.lower()',
        '    # MALINOIS-CF-CHALLENGE : vrai defi Cloudflare -> echec. NE PAS se fier a',
        '    # "challenge-platform"/"/cdn-cgi/challenge" : Cloudflare injecte ce script Turnstile',
        '    # dans les pages NORMALES aussi (faux positifs). Signaux fiables : header cf-mitigated,',
        '    # blob _cf_chl_opt, ou titre interstitiel -- et la page de defi est COURTE (< 25 Ko).',
        '    _cf_hdr = str((getattr(rv, "headers", {}) or {}).get("cf-mitigated", "")).lower()',
        '    _cf_strong = ("challenge" in _cf_hdr) or ("_cf_chl_opt" in rv.text) or ("cf_chl_" in body_lower) \\',
        '        or ("just a moment" in body_lower) or ("un instant" in body_lower) or ("attention required" in body_lower)',
        '    if _cf_strong and len(rv.text) < 25000:',
        '        _cfmsg = "ECHEC [" + name + "] Challenge Cloudflare detecte (page de defi au lieu du contenu)"',
        '        # Cause probable : a ce stade MALINOIS-CF-RETRY a deja rejoue avec un clearance neuf.',
        '        if site.get("cf_solver"):',
        '            _cfmsg += " -- clearance du solveur refuse (UA/empreinte rejetes), cookies applicatifs hors de cause"',
        '        else:',
        '            _cfmsg += " -- aucun solveur configure : coche « Challenge Cloudflare (Byparr) » pour ce site"',
        '        log.warning(_cfmsg)',
        '        return False, _cfmsg, None',
        '',
        '    # Stats',
    ])
    if a_sess in src:
        src = src.replace(a_sess, blk4, 1); _cf_done.append("session")
    a_pw = '        body_lower = rv.text.lower()\n\n        site_stats = site.get("stats", {})'
    blk8 = "\n".join([
        '        body_lower = rv.text.lower()',
        '        # MALINOIS-CF-CHALLENGE : vrai defi Cloudflare seulement (voir note mode session)',
        '        _cf_hdr = str((getattr(rv, "headers", {}) or {}).get("cf-mitigated", "")).lower()',
        '        _cf_strong = ("challenge" in _cf_hdr) or ("_cf_chl_opt" in rv.text) or ("cf_chl_" in body_lower) \\',
        '            or ("just a moment" in body_lower) or ("un instant" in body_lower) or ("attention required" in body_lower)',
        '        if _cf_strong and len(rv.text) < 25000:',
        '            _cfmsg = "ECHEC [" + name + "] Challenge Cloudflare detecte (page de defi au lieu du contenu)"',
        '            log.warning(_cfmsg)',
        '            return False, _cfmsg, None',
        '',
        '        site_stats = site.get("stats", {})',
    ])
    if a_pw in src:
        src = src.replace(a_pw, blk8, 1); _cf_done.append("playwright-verify")
    if _cf_done:
        applied.append("cf-challenge[" + "+".join(_cf_done) + "]")
    else:
        print("MALINOIS patch : ancres CF-challenge introuvables -- ignore")

# ---- Patch : detection page de login = session expiree (v149, corrige sur pages reelles) ----
# Symptome : autovisit repondait "OK [X] Connexion reussie via session" alors que le serveur
# avait servi une page de LOGIN (cookies morts/incomplets) -> dashboard vert, stats N/A.
#
# La v148 avait DEUX trous, revelees par les pages reelles de WiHD et KaraGarga :
#   1. WiHD : la page de login a pour titre "<title>WiHD</title>" (pas "Login") et ne contient
#      ni takelogin.php ni "not logged in" -> un seul indice (champ password) -> pas de detection.
#   2. KaraGarga : sa page de login embarque <input name="returnto" value="/userdetails.php?id=..">
#      -> le marqueur de session "userdetails.php?id=" matchait SUR LA PAGE DE LOGIN et bloquait
#      la detection. Ce marqueur est donc definitivement retire.
#
# Signal decisif ajoute : l'URL FINALE apres redirections. Observe en reel :
#   WiHD        https://world-in-hd.org/            -> https://world-in-hd.org/login
#   KaraGarga   .../userdetails.php?id=81396        -> .../login.php?returnto=...
# Une redirection vers une URL de login est sans ambiguite : elle prime sur les indices de corps.
# Verifie sans faux positif sur les 17 verify_url/extra_url du parc (aucun ne matche le motif).
#
# Le tout est factorise dans UN helper module, appele aux 3 endroits (verify session, verify
# Playwright, page de stats extra_url) : plus de logique dupliquee qui derive entre copies.
if "MALINOIS-LOGIN-PAGE" not in src:
    _lg_done = []
    _lg_helper = "\n".join([
        '# MALINOIS-LOGIN-PAGE : detection "page de login servie a la place du contenu".',
        '_MALINOIS_LOGIN_URL_RE = re.compile(r"/(take)?login(\\.php)?(\\?|$|/)|/sign_?in(\\?|$|/)|/auth/login")',
        '',
        '',
        'def _malinois_login_page(text, url, site=None):',
        '    """Vrai si la reponse est une page de login (session expiree ou cookies invalides).',
        '',
        '    Regles, par ordre de force :',
        '      1. URL finale de login apres redirection -> decisif, sans ambiguite ;',
        '      2. sinon >= 2 FAMILLES d\'indices concordantes dans le corps, page courte,',
        '         ET aucun marqueur de session.',
        '    Chaque famille ne compte qu\'une fois (les 3 variantes du champ mot de passe = 1),',
        '    sinon un simple formulaire vaudrait deja le seuil a lui seul.',
        '    """',
        '    if _MALINOIS_LOGIN_URL_RE.search(str(url or "").lower()):',
        '        return True',
        '    b = (text or "").lower()',
        '    hits = 0',
        '    for sig in ("takelogin.php", "captcha.php", "not logged in", "secretknock"):',
        '        if sig in b:',
        '            hits += 1',
        '    if (\'name="password"\' in b) or ("name=\'password\'" in b) or (\'type="password"\' in b):',
        '        hits += 1',
        '    if re.search(r"<title>[^<]{0,120}(log ?in|connexion|sign ?in)[^<]{0,120}</title>", b):',
        '        hits += 1',
        '    if re.search(r"<form[^>]+action=.[^\\"\\\']*/(take)?login", b):',
        '        hits += 1',
        '    if hits < 2 or len(text or "") >= 60000:',
        '        return False',
        '    # Marqueurs de session. "userdetails.php?id=" est VOLONTAIREMENT absent : il figure',
        '    # dans le champ returnto de la page de login KaraGarga (faux negatif constate).',
        '    user = str((site or {}).get("username") or "").strip().lower()',
        '    sess = ("wihd-stat-value" in b) or ("/logout" in b) or ("logout.php" in b) \\',
        '        or ("deconnexion" in b) or (len(user) >= 3 and user in b)',
        '    return not sess',
        '',
        '',
    ])
    _a_help = "def fetch_extra_stats("
    if _a_help in src:
        src = src.replace(_a_help, _lg_helper + _a_help, 1)
        _lg_done.append("helper")
    # Appel aux deux points de verification (mode session 4 esp., verify Playwright 8 esp.),
    # avec log de diagnostic : HTTP, taille, URL finale, et NOMS des cookies envoyes (jamais
    # les valeurs -- ce sont des secrets, ils ne doivent pas atterrir dans cron.log).
    _lg_body = [
        '_lg_req = getattr(rv, "request", None)',
        '_lg_sent = [_c.split("=", 1)[0] for _c in str((getattr(_lg_req, "headers", {}) or {}).get("Cookie", "")).split("; ") if _c]',
        '# L\'UA effectivement employe fait partie du diagnostic : un cf_clearance envoye avec un',
        '# autre UA que celui qui l\'a obtenu est refuse par Cloudflare (403 "Just a moment").',
        '_lg_ua = str((getattr(session, "headers", {}) or {}).get("User-Agent", ""))',
        '_lg_idsrc = str(locals().get("_cf_src") or "")',
        'log.info("[" + name + "] verify HTTP " + str(rv.status_code) + " | " + str(len(rv.text))',
        '         + " o | " + str(len(_lg_sent)) + " cookie(s) envoye(s) : " + ", ".join(_lg_sent)',
        '         + " | UA : " + _lg_ua',
        '         + (" | clearance : " + _lg_idsrc if _lg_idsrc else "")',
        '         + " | url finale : " + str(getattr(rv, "url", "")))',
        '# Un code d\'erreur sur la page de verification ne peut pas etre un succes. Constate en',
        '# reel : TR4KER /api/me renvoyait HTTP 401 (cookie mort) et la visite concluait OK.',
        '# Les trackers api_json ne redirigent pas vers une page de login HTML : sans ce garde-fou,',
        '# leur expiration de session est totalement invisible.',
        '#',
        '# MAIS ce test generique s\'insere AVANT MALINOIS-CF-CHALLENGE : sans la garde ci-dessous',
        '# il volerait son diagnostic a Cloudflare. Constate sur YGGReborn (HTTP 403 + page de defi',
        '# de 5.6 Ko, en echec CF depuis le 13/07) : le message serait devenu "session expiree --',
        '# reimporter les cookies", envoyant l\'utilisateur reimporter des cookies parfaitement',
        '# valides. On cede donc la main quand le defi Cloudflare va etre detecte juste apres.',
        '_lg_cfh = str((getattr(rv, "headers", {}) or {}).get("cf-mitigated", "")).lower()',
        '_lg_cf = ("challenge" in _lg_cfh) or ("_cf_chl_opt" in rv.text) or ("cf_chl_" in body_lower) \\',
        '    or ("just a moment" in body_lower) or ("un instant" in body_lower) or ("attention required" in body_lower)',
        'if rv.status_code >= 400 and not (_lg_cf and len(rv.text) < 25000):',
        '    _lgmsg = "ECHEC [" + name + "] verify_url HTTP " + str(rv.status_code)',
        '    if rv.status_code in (401, 403):',
        '        _lgmsg += " (session expiree ou cookies invalides) -- reimporter les cookies"',
        '    log.warning(_lgmsg)',
        '    return False, _lgmsg, None',
        'if _malinois_login_page(rv.text, getattr(rv, "url", ""), site):',
        '    _lgmsg = "ECHEC [" + name + "] Session expiree ou cookies invalides (page de login renvoyee) -- reimporter les cookies"',
        '    log.warning(_lgmsg)',
        '    return False, _lgmsg, None',
        '',
    ]
    for _lg_ind, _lg_tag in (("    ", "session"), ("        ", "playwright-verify")):
        _lg_anchor = "\n" + _lg_ind + "body_lower = rv.text.lower()\n"
        if _lg_anchor in src:
            _lg_repl = _lg_anchor + "\n".join(
                [(_lg_ind + _l) if _l else "" for _l in _lg_body]) + "\n"
            src = src.replace(_lg_anchor, _lg_repl, 1)
            _lg_done.append(_lg_tag)
    # Page de stats separee (extra_url) : c'est LA que KaraGarga redirige vers son login.
    # fetch_extra_stats avale les erreurs et renvoie {} -> la visite concluait OK avec des
    # stats N/A. On renvoie un sentinel que l'appelant transforme en echec explicite.
    _a_ex = ('        if fmt == "html":\n'
             '            return extract_stats(r.text, fields)')
    _b_ex = ('        if fmt == "html":\n'
             '            # MALINOIS-LOGIN-PAGE : page de stats -> login (session morte)\n'
             '            if _malinois_login_page(r.text, getattr(r, "url", "")):\n'
             '                return "__MALINOIS_LOGIN__"\n'
             '            return extract_stats(r.text, fields)')
    if _a_ex in src:
        src = src.replace(_a_ex, _b_ex, 1)
        _lg_done.append("extra-fetch")
    _a_cal = ('        extra = fetch_extra_stats(session, extra_url, extra_fields, name, timeout, site.get("extra_format", "json"))\n'
              '        if extra:')
    _b_cal = ('        extra = fetch_extra_stats(session, extra_url, extra_fields, name, timeout, site.get("extra_format", "json"))\n'
              '        if extra == "__MALINOIS_LOGIN__":\n'
              '            _lgmsg = "ECHEC [" + name + "] Session expiree ou cookies invalides (page de login renvoyee sur la page de stats) -- reimporter les cookies"\n'
              '            log.warning(_lgmsg)\n'
              '            return False, _lgmsg, None\n'
              '        if extra:')
    if _a_cal in src:
        src = src.replace(_a_cal, _b_cal, 1)
        _lg_done.append("extra-caller")
    # v226 : les quatre autres appelants (formulaire, MFA, Playwright) faisaient stats.update("__MALINOIS_LOGIN__")
    # -> ValueError, avalee ou rendue en message trompeur (« Echec apres MFA »). La page de stats redevient vide,
    # avec une ligne de journal claire : la visite reste reussie, les statistiques non lues sont signalees.
    import re as _re_lg
    def _lg_other(m):
        if "__MALINOIS_LOGIN__" in src[max(0, m.start() - 300):m.start()]:
            return m.group(0)
        i = m.group("i")
        return ("\n" + i + 'if extra == "__MALINOIS_LOGIN__":   # MALINOIS-LOGIN-PAGE-AUTRES\n'
                + i + '    log.warning("[" + name + "] page de stats : page de connexion renvoyee (session refusee) -- statistiques non lues")\n'
                + i + "    extra = {}\n" + m.group(0)[1:])
    _n_before = src.count("MALINOIS-LOGIN-PAGE-AUTRES")
    src = _re_lg.sub(r"\n(?P<i> +)if extra:\n(?P=i)    stats\.update\(extra\)\n", _lg_other, src)
    if src.count("MALINOIS-LOGIN-PAGE-AUTRES") > _n_before:
        _lg_done.append("extra-autres")
    if _lg_done:
        applied.append("login-page[" + "+".join(_lg_done) + "]")
    else:
        print("MALINOIS patch : ancres login-page introuvables -- ignore")

# ---- Patch : garde-fou "aucune stat lisible" en mode session (v158) ----
# Constate en reel : C411 (session morte -> {"authenticated": false}, HTTP 200) puis PrivateHD
# (cookie remember_web revoque -> accueil visiteur de 5 Ko) rendaient "OK ... via session" avec
# TOUTES les stats a N/A, pendant des jours, sans alerte. Ni le detecteur de page de login (un
# accueil visiteur n'en est pas une) ni le code HTTP (200) ne le voient.
# Regle : en mode session, si le site a des stats configurees (stats / stats_json / extra_stats)
# et qu'AUCUNE n'a de valeur apres lecture de la page de verification ET de l'extra_url, la
# visite est un ECHEC explicite (-> ligne rouge + ntfy + motif dans status.json via status-msg).
# Exemption par fiche : "allow_empty_stats": true. Ancre = fin du bloc stats de visit_site_session
# (indentation 4 exacte, precedee d'un saut de ligne : les `if stats:` plus indentes des flux
# MFA/2FA/Playwright ne matchent pas).
if "MALINOIS-EMPTY-STATS-GUARD" not in src:
    a = ('\n    if stats:\n'
         '        log.info("[" + name + "] Stats -- " + format_stats(stats, site))\n')
    if src.count(a) == 1:
        b = "\n" + "\n".join([
            '    # MALINOIS-EMPTY-STATS-GUARD : session "OK" sans aucune stat lisible = session morte / page inattendue',
            '    if (site.get("stats") or site.get("stats_json") or site.get("extra_stats")) and not site.get("allow_empty_stats"):',
            '        _real = [_v for _v in (stats or {}).values() if str(_v).strip() not in ("", "N/A", "None", "-")]',
            '        if not _real:',
            '            _gmsg = "ECHEC [" + name + "] Aucune stat lisible (session expiree, page inattendue ou HTML modifie) -- verifier les cookies"',
            '            log.warning(_gmsg)',
            '            return False, _gmsg, None',
            '    if stats:',
            '        log.info("[" + name + "] Stats -- " + format_stats(stats, site))',
            '',
        ])
        src = src.replace(a, b, 1); applied.append("empty-stats-guard")
    else:
        print("MALINOIS patch : ancre empty-stats-guard introuvable ou ambigue (%d) -- ignore" % src.count(a))

# ---- Patch : motif d'echec expose dans status.json (v148) ----
# status.json ne portait que name/url/ok/stats/alert : l'UI voyait "rouge" sans savoir POURQUOI,
# donc impossible de distinguer une session expiree (cookies a reimporter, action utilisateur)
# d'une panne reseau. On ajoute le motif sur les entrees en echec uniquement -- c'est le message
# deja produit par MALINOIS-LOGIN-PAGE / MALINOIS-CF-CHALLENGE, pas un secret.
if "MALINOIS-STATUS-MSG" not in src:
    a = ('            (results_ok if ok else results_err).append(msg)\n'
         '            status_sites.append({"name": site["name"], "url": site_domain, '
         '"ok": ok, "stats": site_stats_str, "alert": site_alert})')
    if a in src:
        b = ('            (results_ok if ok else results_err).append(msg)\n'
             '            # MALINOIS-STATUS-MSG : motif d\'echec expose a l\'UI (diagnostic actionnable)\n'
             '            status_sites.append({"name": site["name"], "url": site_domain, '
             '"ok": ok, "stats": site_stats_str, "alert": site_alert, "msg": (None if ok else msg)})')
        src = src.replace(a, b, 1); applied.append("status-msg")
    else:
        print("MALINOIS patch : ancre status-msg introuvable -- ignore")

# ---- Patch : cible d'impersonation curl_cffi (empreinte JA3) configurable + defaut recent ----
# Le generique impersonate="firefox" pointe sur une vieille version (FF133 en curl_cffi 0.15) ;
# ton navigateur reel est plus recent -> mismatch JA3 -> Cloudflare re-challenge malgre cf_clearance.
# On rend la cible reglable par site (site["impersonate"]) avec defaut "firefox147" et repli sur
# "firefox" si la version demandee n'existe pas dans le curl_cffi installe.
if "MALINOIS-IMPERSONATE" not in src:
    a = 'session = curl_requests.Session(impersonate="firefox")'
    if a in src:
        b = ("# MALINOIS-IMPERSONATE : cible JA3 reglable par site, defaut recent, repli sur firefox\n"
             '        _imp = site.get("impersonate") or "firefox147"\n'
             "        try:\n"
             "            session = curl_requests.Session(impersonate=_imp)\n"
             "        except Exception:\n"
             '            session = curl_requests.Session(impersonate="firefox")')
        src = src.replace(a, b, 1)
        applied.append("impersonate[" + "firefox147" + "]")
    else:
        print("MALINOIS patch : ancre impersonate introuvable -- ignore")

# ---- Patch : codes 2FA hors des journaux (v227) : le code a usage unique n'est plus ecrit dans cron.log ----
_tj = 0
for _a in ('log.info("[" + name + "] Code TOTP genere pour 2FA Playwright : " + totp_code)',
           'log.info("[" + name + "] Code TOTP genere : " + totp_code)',
           'log.info("[" + name + "] MFA requis (API JSON), envoi du code TOTP : " + totp_code)'):
    if _a in src:
        src = src.replace(_a, _a.replace(' : " + totp_code)', '")'), 1); _tj += 1
if _tj:
    applied.append("totp-journal[%d]" % _tj)

# ---- Patch : MALINOIS-STATUS-ATOMIQUE (v226) : status.json ecrit d'un coup (fichier temporaire puis remplacement) ----
# Le service lit et fusionne status.json pendant que la collecte planifiee l'ecrit : un fichier a moitie ecrit lu a ce
# moment faisait perdre le statut des autres sites.
if "MALINOIS-STATUS-ATOMIQUE" not in src:
    a = ('        with open(status_path, "w", encoding="utf-8") as f:\n'
         '            _json.dump(status, f, ensure_ascii=False, indent=2)\n')
    b = ('        _mst = str(status_path) + ".collecte.tmp"   # MALINOIS-STATUS-ATOMIQUE\n'
         '        with open(_mst, "w", encoding="utf-8") as f:\n'
         '            _json.dump(status, f, ensure_ascii=False, indent=2)\n'
         '        __import__("os").replace(_mst, str(status_path))\n')
    if a in src:
        src = src.replace(a, b, 1); applied.append("status-atomique")
    else:
        print("MALINOIS patch : ancre status.json introuvable -- ecriture d'origine gardee")

# ---- Patch 14 : MALINOIS-PROXY (v198) : un proxy par site, jamais de visite en direct s'il est en panne ----
if "MALINOIS-PROXY" not in src:
    _src14 = src   # v201 : tout ou rien (un patch partiel ferait visiter en direct ou planterait la collecte)
    _px = []
    a = "log = logging.getLogger(__name__)\n"
    helper = a + "\n".join([
        "",
        "# MALINOIS-PROXY : proxy choisi site par site (data/proxies.json, ecrit par l'interface).",
        "# Les variables d'environnement servent requests et curl ; Playwright et FlareSolverr le recoivent",
        "# explicitement. Si le proxy du site ne repond pas, la visite est annulee : jamais en direct.",
        "_MALINOIS_PX = {}",
        "def _malinois_proxy_enter(site):",
        "    import os as _o, socket as _so",
        "    from urllib.parse import quote as _q, urlparse as _up",
        "    for _k in ('HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'all_proxy', 'NO_PROXY', 'no_proxy'):",
        "        _o.environ.pop(_k, None)",
        "    _MALINOIS_PX.clear()",
        "    _pid = site.get('proxy_id')",
        "    _nm = site.get('name', '?')",
        "    try:",
        "        _pxd = json.load(open(DATA_DIR / 'proxies.json', encoding='utf-8')) or {}",
        "    except Exception:",
        "        _pxd = {}",
        "    if not _pid:",
        "        if isinstance(_pxd, dict) and _pxd.get('require'):",
        "            return 'ECHEC [' + _nm + '] connexions directes bloquees (Connexions > Proxys) : choisir un proxy pour ce site'",
        "        return None",
        "    _lst = (_pxd.get('list') if isinstance(_pxd, dict) else None) or []",
        "    _x = next((p for p in _lst if isinstance(p, dict) and p.get('id') == _pid), None)",
        "    if not _x:",
        "        return 'ECHEC [' + _nm + '] proxy du site introuvable (supprime ?) : visite annulee, jamais en direct'",
        "    if _x.get('off'):   # v231 : proxy ou VPN desactive dans Connexions > Proxys",
        "        return 'ECHEC [' + _nm + '] ' + ('VPN ' if _x.get('vpn') else 'proxy ') + str(_x.get('name') or _pid) + ' desactive (Connexions > Proxys) : visite annulee, jamais en direct'",
        "    _lab = str(_x.get('name') or _pid)",
        "    try:",
        "        _so.create_connection((_x.get('host'), int(_x.get('port'))), 8).close()",
        "    except Exception as _e:",
        "        return 'ECHEC [' + _nm + '] proxy ' + _lab + ' sans reponse (' + type(_e).__name__.replace('Error', '').replace('Timeout', 'delai') + ') : visite annulee, jamais en direct'",
        "    _sch = {'http': 'http', 'https': 'https', 'socks5': 'socks5h'}.get(_x.get('type'), 'http')",
        "    if _sch == 'socks5h':",
        "        try:",
        "            import socks  # noqa: F401  (PySocks, pour requests)",
        "        except Exception:",
        "            return 'ECHEC [' + _nm + '] proxy SOCKS : module PySocks absent (redeployer Malinois) : visite annulee, jamais en direct'",
        "    _h = str(_x.get('host')); _h = ('[' + _h + ']') if ':' in _h else _h",
        "    _srv = _sch + '://' + _h + ':' + str(_x.get('port'))",
        "    _cred = ''",
        "    if _x.get('user'):",
        "        _cred = _q(_x['user'], safe='') + ((':' + _q(_x.get('pass') or '', safe='')) if _x.get('pass') else '') + '@'",
        "    _url = _sch + '://' + _cred + _h + ':' + str(_x.get('port'))",
        "    # v229 : navigateur invisible (Playwright) et solveur Cloudflare : socks5:// (ils ne comprennent pas socks5h) ;",
        "    # ils ne savent pas s'identifier aupres d'un proxy SOCKS : la visite est annulee plutot que faite en direct",
        "    _bsrv = _srv.replace('socks5h://', 'socks5://', 1)",
        "    _browser = bool(site.get('cf_solver')) or bool(site.get('use_playwright')) or any(str(k).startswith('playwright') for k in site)",
        "    if _sch == 'socks5h' and _x.get('user') and _browser:",
        "        return 'ECHEC [' + _nm + '] proxy ' + _lab + ' : SOCKS avec identifiant, que le navigateur invisible et le solveur Cloudflare ne savent pas utiliser (choisir un proxy HTTP, ou SOCKS sans identifiant) : visite annulee, jamais en direct'",
        "    for _k in ('HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'all_proxy'):",
        "        _o.environ[_k] = _url",
        "    _np = ['localhost', '127.0.0.1', '::1']",
        "    if site.get('cf_solver'):",
        "        try:",
        "            _np.append(_up(site['cf_solver']).hostname or '')",
        "        except Exception:",
        "            pass",
        "    _o.environ['NO_PROXY'] = _o.environ['no_proxy'] = ','.join(x for x in _np if x)",
        "    _MALINOIS_PX.update({'server': _srv, 'bserver': _bsrv, 'user': _x.get('user') or '', 'pass': _x.get('pass') or '', 'name': _lab,",
        "                         'secrets': [v for v in (_x.get('pass'), _q(_x.get('pass') or '', safe=''), _x.get('user')) if v]})",
        "    log.info('[' + _nm + '] connexion par le proxy ' + _lab + ' (' + _srv + ')')",
        "    return None",
        "def _malinois_proxy_scrub(m):",
        "    for _s in _MALINOIS_PX.get('secrets') or []:",
        "        if _s and isinstance(m, str):",
        "            m = m.replace(_s, '***')",
        "    return m",
        "def _malinois_pw_proxy():",
        "    if not _MALINOIS_PX.get('server'):",
        "        return {}",
        "    _d = {'server': _MALINOIS_PX.get('bserver') or _MALINOIS_PX['server']}",
        "    if _MALINOIS_PX.get('user'):",
        "        _d['username'] = _MALINOIS_PX['user']; _d['password'] = _MALINOIS_PX.get('pass') or ''",
        "    return {'proxy': _d}",
        "def _malinois_fs_headers():",
        "    # Byparr lit le proxy dans ces en-tetes (le champ proxy du corps est celui de FlareSolverr)",
        "    if not _MALINOIS_PX.get('server'):",
        "        return {}",
        "    _d = {'X-Proxy-Server': _MALINOIS_PX.get('bserver') or _MALINOIS_PX['server']}",
        "    if _MALINOIS_PX.get('user'):",
        "        _d['X-Proxy-Username'] = _MALINOIS_PX['user']; _d['X-Proxy-Password'] = _MALINOIS_PX.get('pass') or ''",
        "    return _d",
        "def _malinois_fs_proxy():",
        "    if not _MALINOIS_PX.get('server'):",
        "        return {}",
        "    _d = {'url': _MALINOIS_PX.get('bserver') or _MALINOIS_PX['server']}",
        "    if _MALINOIS_PX.get('user'):",
        "        _d['username'] = _MALINOIS_PX['user']; _d['password'] = _MALINOIS_PX.get('pass') or ''",
        "    return {'proxy': _d}",
        "",
    ])
    if a in src:
        src = src.replace(a, helper, 1); _px.append("helper")
    a = '        if site.get("session_cookies_file") or site.get("cf_solver"):\n            ok, msg, extras = visit_site_session(site)\n'
    b = ('        _mpx_err = _malinois_proxy_enter(site)   # MALINOIS-PROXY\n'
         '        if _mpx_err:\n'
         '            log.error(_mpx_err)\n'
         '            ok, msg, extras = False, _mpx_err, None\n'
         '        elif site.get("session_cookies_file") or site.get("cf_solver"):\n'
         '            ok, msg, extras = visit_site_session(site)\n')
    if a in src:
        src = src.replace(a, b, 1); _px.append("dispatch")
    a = '            ok, msg, extras = visit_site(site)\n'
    if a in src and "dispatch" in _px:
        src = src.replace(a, a + '        msg = _malinois_proxy_scrub(msg)\n', 1); _px.append("scrub")
    a = "browser = p.firefox.launch(headless=True)"
    if src.count(a) >= 1:
        src = src.replace(a, "browser = p.firefox.launch(headless=True, **_malinois_pw_proxy())"); _px.append("playwright")
    a = '                "maxTimeout": timeout * 1000,\n            },\n            timeout=timeout + 10,\n'
    if a in src:
        src = src.replace(a, ('                "maxTimeout": timeout * 1000,\n                **_malinois_fs_proxy(),\n            },\n'
                              '            headers=_malinois_fs_headers(),   # v225 : Byparr\n            timeout=timeout + 10,\n'), 1); _px.append("flaresolverr")
    # v225 : apres la boucle des visites, plus de proxy (les notifications ntfy partaient par le proxy du dernier site)
    a = "    log.removeHandler(capture_handler)\n"
    if a in src and "helper" in _px:
        src = src.replace(a, ("    for _k in ('HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'all_proxy', 'NO_PROXY', 'no_proxy'):   # MALINOIS-PROXY-FIN\n"
                              "        __import__('os').environ.pop(_k, None)\n" + a), 1); _px.append("fin")
    if {"helper", "dispatch", "scrub", "playwright", "flaresolverr"} <= set(_px):
        applied.append("proxy[" + "+".join(_px) + "]")
    else:
        src = _src14
        _gs = _garde(src)
        if _gs:
            src = _gs; applied.append("proxy-garde")
        print("!!! MALINOIS patch : proxy NON APPLIQUE (ancres trouvees : " + ("+".join(_px) or "aucune") + ") -- autovisit.py a change en amont ; "
              + ("les sites rattaches a un proxy sont retires de la collecte (jamais en direct)" if "proxy-garde" in applied else "ATTENTION : rien n'empeche une visite en direct des sites rattaches a un proxy"))

if not applied:
    print("MALINOIS patch : rien a faire (deja applique)."); sys.exit(0)

bak = P + ".malinois.bak"
if not os.path.exists(bak):
    io.open(bak, "w", encoding="utf-8").write(orig)

def _write_checked(text):
    """v225 : compile d'abord (en memoire), puis remplace le fichier d'un coup (une collecte en cours ne lit jamais
    un fichier a moitie ecrit)."""
    compile(text, P, "exec")
    tmp = P + ".malinois.tmp"
    io.open(tmp, "w", encoding="utf-8").write(text)
    try:
        os.chmod(tmp, os.stat(P).st_mode & 0o7777)
    except Exception:
        pass
    os.replace(tmp, P)

try:
    _write_checked(src)
    print("MALINOIS patch : applique -> " + ", ".join(applied))
except Exception as e:
    # v225 : repli sur le moteur d'origine AVEC la garde des proxys (avant : le moteur nu visitait en direct les sites a proxy)
    _gs = _garde(orig)
    try:
        _write_checked(_gs if _gs else orig)
        print("!!! MALINOIS patch : ECHEC compilation des patches (%s) -- moteur d'origine%s" % (e, " + garde des proxys" if _gs else " SANS garde des proxys"))
    except Exception as e2:
        print("!!! MALINOIS patch : ECHEC compilation (%s), fichier laisse en l'etat (%s)." % (e, e2))
    sys.exit(1)
