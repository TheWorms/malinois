/* addsite.js v5 — tracker-autovisit dashboard.
   Toolbar : Actualiser / Thème clair-sombre / Paramètres. FAB + (ajouter).
   Paramètres : nom, URL, favicon (upload->auto), couleur d'accent, thème, cron 24/48/72h.
   Modale d'ajout : auto-complétion intuitive depuis la base de 32 trackers ; sinon saisie manuelle.
   Actions par ligne (activer/désactiver, éditer, supprimer) + flux Tester -> Ajouter/Échec. */
(function () {
  "use strict";

  var TRACKERS = /*TRACKERS_DB*/[{"id": "abnormal", "n": "ABNormal", "d": "abn.lol", "p": "aspnet", "lp": "/Home/Login", "vp": "/", "to": false, "uf": "Username", "pf": "Password", "csrf": "__RequestVerificationToken", "hid": 1, "ef": {"RememberMe": "false"}, "lg": 1, "s": {"upload": "Seeds\\\">Up\\s*:\\s*<span[^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": "Seeds\\\">Down\\s*:\\s*<span[^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "ratio": ">Ratio\\s*:\\s*<span[^>]*>\\s*([\\d.,]+)", "bonus": "ChocosShop[\\s\\S]{0,80}?<span[^>]*>\\s*([\\d\\s.,]+)", "invitations": "Invitations[\\s\\S]{0,80}?(\\d[\\d\\s.,]*\\d|\\d)", "class": "class=\\\"userclass_([A-Za-z0-9]+)"}}, {"id": "avistaz", "n": "AvistaZ", "d": "avistaz.to", "p": "unit3d", "lp": "/auth/login", "vp": "/", "to": false, "ef": {"remember": "on"}, "au": "cookie", "s": {"upload": "fa-arrow-up[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "download": "fa-arrow-down[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "ratio": "fa-signal[\\s\\S]{0,40}?</i>\\s*([\\d.,]+)", "bufferBytes": "fa-database[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "seeding": "Seeding:</a>\\s*(\\d+)", "bonus": "Bonus:</a>\\s*([\\d.,]+)"}}, {"id": "bitporn", "n": "BitPorn", "d": "bitporn.eu", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "au": "cookie", "lg": 1, "s": {"upload": "ratio-bar__uploaded[\\s\\S]{0,260}?(\\d[\\d.,]*(?:&nbsp;|&#160;|&#xa0;|[\\s\\u00a0])*[KMGTPE]i?B)", "download": "ratio-bar__downloaded[\\s\\S]{0,260}?(\\d[\\d.,]*(?:&nbsp;|&#160;|&#xa0;|[\\s\\u00a0])*[KMGTPE]i?B)", "bufferBytes": "ratio-bar__buffer[\\s\\S]{0,260}?(\\d[\\d.,]*(?:&nbsp;|&#160;|&#xa0;|[\\s\\u00a0])*[KMGTPE]i?B)"}}, {"id": "brokenstones", "n": "BrokenStones", "d": "brokenstones.is", "p": "gazelle", "lp": "/login.php", "vp": "/", "to": false, "hid": 1, "ef": {"keeplogged": "1"}, "s": {"upload": "stats_seeding[\\s\\S]{0,200}?<span[^>]*>\\s*([\\d.]+ (?:TB|GB|MB|KB))\\s*</span>", "download": "stats_leeching[\\s\\S]{0,200}?<span[^>]*>\\s*([\\d.]+ (?:TB|GB|MB|KB))\\s*</span>", "ratio": "stats_ratio[\\s\\S]{0,200}?<span[^>]*>\\s*([\\d.]+)\\s*</span>", "tokens": "fl_tokens[\\s\\S]{0,200}?<a[^>]*>\\s*(\\d+)\\s*</a>"}, "lg": 1}, {"id": "c411", "n": "C411", "d": "c411.org", "p": "apijson", "lp": "/login", "vp": "/api/auth/me", "to": true, "pp": "/api/auth/login", "pv": ["/api/settings/public"], "mu": "/api/auth/mfa/totp", "tf": "code", "sf": "authenticated", "mp": {"u": "/api/messages/unread-count", "f": "total"}, "lg": 1, "sj": {"download": "user.downloaded", "upload": "user.uploaded", "ratio": "user.ratio", "class": "user.badge.label"}}, {"id": "cinemaz", "n": "CinemaZ", "d": "cinemaz.to", "p": "unit3d", "lp": "/auth/login", "vp": "/", "to": false, "ef": {"remember": "on"}, "au": "cookie", "s": {"upload": "fa-arrow-up[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "download": "fa-arrow-down[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "ratio": "fa-signal[\\s\\S]{0,40}?</i>\\s*([\\d.,]+)", "bufferBytes": "fa-database[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "seeding": "Seeding:</a>\\s*(\\d+)", "bonus": "Bonus:</a>\\s*([\\d.,]+)"}}, {"id": "crazyspirits", "n": "CrazySpirits", "d": "crazyspirits.com", "p": "form", "lp": "/account-login.php", "vp": "/", "to": false, "br": 1, "au": "cookie", "lg": 1, "s": {"download": "/dl\\.png\"[\\s\\S]{0,160}?<font[^>]*>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "upload": "/up\\.png\"[\\s\\S]{0,160}?<font[^>]*>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "bonus": "Crazy Bonus\\s*<a[^>]*>\\s*([\\d\\s.,]+)"}}, {"id": "empornium", "n": "Empornium", "d": "www.empornium.sx", "p": "gazelle", "lp": "/login", "vp": "/", "to": false, "hid": 1, "ef": {"keeploggedin": "1"}, "lg": 1, "s": {"bonus": ">Credits</a>:\\s*</td>[\\s\\S]{0,140}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+)", "upload": ">Up</a>:\\s*</td>[\\s\\S]{0,160}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": ">Down</a>:\\s*</td>[\\s\\S]{0,160}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "ratio": ">Ratio</a>:\\s*</td>[\\s\\S]{0,220}?<span[^>]*class=['\"]r\\d+['\"][^>]*>\\s*(\\d[\\d\\s.,]*)"}}, {"id": "exoticaz", "n": "ExoticaZ", "d": "exoticaz.to", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "ef": {"remember": "on"}, "br": 1, "au": "cookie", "s": {"upload": "fa-arrow-up[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "download": "fa-arrow-down[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "ratio": "fa-signal[\\s\\S]{0,40}?</i>\\s*([\\d.,]+)", "bufferBytes": "fa-database[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "seeding": "Seeding:</a>\\s*(\\d+)", "bonus": "Bonus:</a>\\s*([\\d.,]+)"}, "lg": 1}, {"id": "g3mini", "n": "G3MINI", "d": "gemini-tracker.org", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "csrf": "_token", "hid": 1, "lg": 1, "s": {"upload": "ratio-bar__uploaded[\\s\\S]{0,400}?(\\d[\\d.,]*(?:&nbsp;|[\\s\\u00a0])*[KMGTPE]i?B)", "download": "ratio-bar__downloaded[\\s\\S]{0,400}?(\\d[\\d.,]*(?:&nbsp;|[\\s\\u00a0])*[KMGTPE]i?B)", "ratio": "ratio-bar__ratio[\\s\\S]{0,400}?</i>\\s*([\\d.,]+)", "seeding": "ratio-bar__seeding[\\s\\S]{0,400}?</i>\\s*(\\d+)", "bonus": "ratio-bar__points[\\s\\S]{0,400}?</i>\\s*([\\d\\s.,\\u00a0]+?)\\s*</a>", "bufferBytes": "ratio-bar__buffer[\\s\\S]{0,400}?(\\d[\\d.,]*(?:&nbsp;|[\\s\\u00a0])*[KMGTPE]i?B)"}, "au": "cookie", "pp": "/api/auth/login"}, {"id": "generationfree", "n": "Generation-Free", "d": "generation-free.org", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "csrf": "_token", "hid": 1, "lg": 1}, {"id": "happyfappy", "n": "HappyFappy", "d": "www.happyfappy.net", "p": "gazelle", "lp": "/login", "vp": "/", "to": false, "hid": 1, "ef": {"keeploggedin": "1"}, "lg": 1, "s": {"bonus": ">Credits</a>:\\s*</td>[\\s\\S]{0,140}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+)", "upload": ">Up</a>:\\s*</td>[\\s\\S]{0,160}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": ">Down</a>:\\s*</td>[\\s\\S]{0,160}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "ratio": ">Ratio</a>:\\s*</td>[\\s\\S]{0,220}?<span[^>]*class=['\"]r\\d+['\"][^>]*>\\s*(\\d[\\d\\s.,]*)"}}, {"id": "hdforever", "n": "HD-Forever", "d": "hdf.world", "p": "gazelle", "lp": "/login.php", "vp": "/", "to": true, "hid": 1, "ef": {"login": "Se connecter", "keeplogged": "1"}, "mu": "/login.php?act=otp", "tf": "otp_code", "lg": 1, "s": {"upload": "class=\\\"stat tooltip up\\\" title=\\\"([^\\\"]+)\\\"", "download": "class=\\\"stat tooltip dl\\\" title=\\\"([^\\\"]+)\\\"", "ratio": "stats_ratio[^>]*>Ratio[^<]*<[^>]*><span class=\\\"tooltip r\\d+\\\" title=\\\"([^\\\"]+)\\\"", "bonus": "action=rate[^>]+>([\\d,]+)<", "jetons FL": ">Jetons FL</a>[\\s\\S]{0,200}?>\\s*(\\d[\\d\\s.,]*\\d|\\d)\\s*</a>", "unreadMessages": "data-notification-type=['\\\"]Inbox['\\\"][^>]*>[^<]*?(\\d+|\\bun) nouveau", "class": "class=\\\"userclass\\\">\\(?([^)<]+)"}}, {"id": "hdonly", "n": "HD-Only", "d": "hd-only.org", "p": "gazelle", "lp": "/login.php", "vp": "/", "to": false, "hid": 1, "ef": {"keeplogged": "1", "login": "Se connecter"}, "lg": 1, "s": {"upload": "Envoy[\\s\\S]{0,160}?([\\d\\s.,]+\\s*[KMGTPE]?i?B)", "download": "Re[\\s\\S]{0,160}?([\\d\\s.,]+\\s*[KMGTPE]?i?B)", "unreadMessages": "data-notification-type=['\"]Inbox['\"][^>]*>[^<]*?(\\d+|\\bun) nouveau", "class": "id=\"pseudo\"[\\s\\S]*?\\(?:([^)]+)\\)"}}, {"id": "iptorrents", "n": "IPTorrents", "d": "www.iptorrents.com", "p": "form", "lp": "/do-login.php", "vp": "/", "to": false, "br": 1, "s": {"upload": ">Uploaded</div>\\s*<i[^>]*></i>\\s*([\\d.,]+\\s*(?:[KMGTPE]i?B|B))", "download": ">Downloaded</div>\\s*<i[^>]*></i>\\s*([\\d.,]+\\s*(?:[KMGTPE]i?B|B))", "ratio": "c_ratio[\\s\\S]{0,120}?</i>\\s*([\\d.,]+)", "bonus": ">Bonus Points</div>\\s*<i[^>]*></i>\\s*([\\d.,]+)"}, "lg": 1}, {"id": "kufirc", "n": "KuFirc", "d": "kufirc.com", "p": "gazelle", "lp": "/login", "vp": "/", "to": false, "hid": 1, "ef": {"keeploggedin": "1"}, "lg": 1, "s": {"bonus": ">Credits</a>:\\s*</td>[\\s\\S]{0,140}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+)", "upload": ">Up</a>:\\s*</td>[\\s\\S]{0,160}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": ">Down</a>:\\s*</td>[\\s\\S]{0,160}?<span[^>]*class=['\"]stat['\"][^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "ratio": ">Ratio</a>:\\s*</td>[\\s\\S]{0,220}?<span[^>]*class=['\"]r\\d+['\"][^>]*>\\s*(\\d[\\d\\s.,]*)"}}, {"id": "lacale", "n": "La Cale", "d": "la-cale.space", "p": "form", "lp": "/login", "vp": "/profile", "to": false, "uf": "email", "br": 1, "lg": 1, "s": {"upload": "\\\\?\"uploaded\\\\?\"\\s*:\\s*(\\d+)", "download": "\\\\?\"downloaded\\\\?\"\\s*:\\s*(\\d+)", "bonus": "\\\\?\"bonusPoints\\\\?\"\\s*:\\s*(\\d+)"}}, {"id": "mam", "n": "MAM", "d": "www.myanonamouse.net", "p": "form", "lp": "/login.php?returnto=%2Fu%2F", "vp": "/u/", "to": false, "ef": {"rememberMe": "yes", "returnto": "/u/"}, "br": 1, "au": "cookie", "lg": 1, "s": {"upload": "Uploaded[\\s\\S]{0,160}?([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": "Downloaded[\\s\\S]{0,160}?([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "ratio": "Share ratio[\\s\\S]{0,160}?(\\d[\\d\\s.,]*)", "bonus": "Bonus[\\s\\S]{0,160}?([\\d\\s.,]+)"}}, {"id": "milkie", "n": "Milkie", "d": "milkie.cc", "p": "form", "lp": "/auth/signin", "vp": "/browse", "to": false, "uf": "email", "br": 1, "lg": 1, "s": {"upload": "keyboard_arrow_up[\\s\\S]{0,140}?([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": "keyboard_arrow_down[\\s\\S]{0,140}?([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))"}}, {"id": "nexum", "n": "Nexum", "d": "nexum-core.com", "p": "unit3d", "lp": "/login", "vp": "/activity", "uf": "email", "csrf": "_token", "hid": 1, "mu": "/login/2fa", "tf": "code", "xf": {"u": "https://nexum-core.com/user/{{username}}", "fmt": "html", "s": {"upload": "<span class=\"val[^\"]*\"[^>]*>\\s*([\\d.,]+\\s*(?:[KMGTPE]i?o|[KMGTPE]i?B|o|B))\\s*</span>\\s*<span class=\"lbl\">\\s*Uploadé", "bonus": "<span class=\"val[^\"]*\"[^>]*>\\s*([\\d\\s.,]+)\\s*</span>\\s*<span class=\"lbl\">\\s*Points bonus", "downloads": "<span class=\"val[^\"]*\"[^>]*>\\s*(\\d+)\\s*</span>\\s*<span class=\"lbl\">\\s*Téléchargements", "ratio": "title=\"Ratio de ([\\d.,]+)", "class": "title=\"Grade\\s*:\\s*([A-Za-zÀ-ÿ][\\wÀ-ÿ ]*?)\\s*(?:—|<)"}}, "lg": 1, "s": {"unreadMessages": "id=['\\\"]pm-badge['\\\"][^>]*>(\\d+)"}, "cf": 1, "au": "cookie"}, {"id": "nostradamus", "n": "Nostradamus", "d": "nostradamus.foo", "p": "form", "lp": "/sign-in", "vp": "/activity", "to": false, "br": 1, "au": "key", "pks": "#private-key-input", "s": {"upload": ">\\s*Upload total\\s*</div>\\s*<div class=\\\"mt-1[^\\\"]*\\\">\\s*([\\d.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": ">\\s*Download total\\s*</div>\\s*<div class=\\\"mt-1[^\\\"]*\\\">\\s*([\\d.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "snatches": ">\\s*Snatches uniques\\s*</div>\\s*<div class=\\\"mt-1[^\\\"]*\\\">\\s*(\\d+)", "anciennete": ">\\s*Anciennet[^<]*</div>\\s*<div class=\\\"mt-1[^\\\"]*\\\">\\s*([^<]+?)\\s*</div>"}, "lg": 1}, {"id": "orpheus", "n": "Orpheus", "d": "orpheus.network", "p": "gazelle", "lp": "/login.php", "vp": "/", "to": false, "hid": 1, "lg": 1, "s": {"download": "id=\"stats_leeching\"[\\s\\S]*?title=\"([^\"]+)\"", "upload": "id=\"stats_seeding\"[\\s\\S]*?title=\"([^\"]+)\"", "ratio": "id=\"stats_ratio\"[\\s\\S]*?title=\"([^\"]+)\"", "bonus": "Bonus \\(?:([^)]+)\\)", "unreadMessages": "data-noty-type=['\"]Inbox['\"][^>]*>[^<]*?(\\d+|\\ba) new message"}}, {"id": "phoenixproject", "n": "Phoenix Project", "d": "phoenixproject.app", "p": "gazelle", "lp": "/login.php", "vp": "/", "to": true, "hid": 1, "ef": {"login": "Log in", "keeplogged": "1"}, "s": {"upload": "id=\"stats_seeding\"[\\s\\S]{0,200}?title=\"([^\"]+)\"", "download": "id=\"stats_leeching\"[\\s\\S]{0,200}?title=\"([^\"]+)\"", "ratio": "id=\"stats_ratio\"[\\s\\S]{0,200}?title=\"([^\"]+)\"", "bonus": "Bonus \\(([\\d.,]+)\\)", "unreadMessages": "data-noty-type=['\"]Inbox['\"][^>]*>[^<]*?(\\d+|\\ba) new message", "class": "userclass\">([^<]+)"}, "tf": "twofa", "lg": 1}, {"id": "redacted", "n": "Redacted", "d": "redacted.sh", "p": "gazelle", "lp": "/login.php", "vp": "/", "to": false, "hid": 1, "lg": 1, "s": {"requiredRatio": "id=\"stats_required\"[^>]*title=\"Required Ratio: ([^\"]+)\"", "unreadMessages": "data-noty-type=['\"]Inbox['\"][^>]*>[^<]*?(\\d+)"}}, {"id": "seedpool", "n": "Seedpool", "d": "seedpool.org", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "br": 1, "au": "cookie", "lg": 1}, {"id": "sextorrent", "n": "SexTorrent", "d": "sextorrent.myds.me", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "csrf": "_token", "hid": 1, "lg": 1}, {"id": "speedapp", "n": "SpeedApp", "d": "speedapp.io", "p": "form", "lp": "/fr/connexion?locale=fr", "vp": "/profile", "to": false, "ef": {"_remember_me": "on"}, "lg": 1, "s": {"upload": "Uploaded[\\s\\S]{0,120}?<dd[^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))\\s*</dd>", "download": "Downloaded[\\s\\S]{0,120}?<dd[^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))\\s*</dd>", "seedTimeDays": "Seed time[\\s\\S]{0,120}?<dd[^>]*>\\s*(\\d[\\d\\s.,]*)\\s*days"}}, {"id": "teamflix", "n": "TeamFlix", "d": "tracker.teamflix.cc", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "csrf": "_token", "hid": 1, "lg": 1}, {"id": "teamos", "n": "TeamOS", "d": "www.teamos.xyz", "p": "xenforo", "lp": "/login/", "vp": "/account/", "to": false, "au": "cookie", "xf": {"u": "https://www.teamos.xyz/members/{{username}}/", "fmt": "html", "s": {"download": "torrentUserDownloaded[\\s\\S]{0,40}?([\\d.,]+\\s*(?:[KMGTPE]i?B|B))", "upload": "torrentUserUploaded[\\s\\S]{0,40}?([\\d.,]+\\s*(?:[KMGTPE]i?B|B))", "ratio": "torrentUserRatio[\\s\\S]{0,40}?([\\d.,]+)", "bonus": "torrentUserSeedbonus[\\s\\S]{0,40}?([\\d.,]+)", "class": "userBanner[\\s\\S]{0,120}?<strong>\\s*([^<]+?)\\s*</strong>"}}, "lg": 1}, {"id": "theoldschool", "n": "The Old School", "d": "theoldschool.cc", "p": "unit3d", "lp": "/login", "vp": "/", "to": false, "csrf": "_token", "hid": 1, "lg": 1, "s": {"upload": "ratio-bar__uploaded[\\s\\S]{0,260}?(\\d[\\d.,]*(?:&nbsp;|&#160;|&#xa0;|[\\s\\u00a0])*[KMGTPE]i?B)", "download": "ratio-bar__downloaded[\\s\\S]{0,260}?(\\d[\\d.,]*(?:&nbsp;|&#160;|&#xa0;|[\\s\\u00a0])*[KMGTPE]i?B)", "ratio": "ratio-bar__ratio[\\s\\S]{0,200}?</i>\\s*([\\d.,]+)", "seeding": "ratio-bar__seeding[\\s\\S]{0,200}?</i>\\s*(\\d+)", "bonus": "ratio-bar__(?:points|seedbonus|bonus)[\\s\\S]{0,200}?</i>\\s*(\\d[\\d\\s.,]*?)\\s*</a>", "bufferBytes": "ratio-bar__buffer[\\s\\S]{0,260}?(\\d[\\d.,]*(?:&nbsp;|&#160;|&#xa0;|[\\s\\u00a0])*[KMGTPE]i?B)"}, "au": "cookie", "pp": "/api/auth/login"}, {"id": "tigersdl", "n": "Tigers-DL", "d": "www.tigers-dl.net", "p": "form", "lp": "/account-login.php", "vp": "/mybonus.php", "to": false, "br": 1, "lg": 1, "s": {"upload": "title=['\"]Partager['\"][\\s\\S]{0,180}?<font[^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))\\s*</font>", "download": "title=['\"][^'\"]*charg[^'\"]*['\"][\\s\\S]{0,180}?<font[^>]*>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))\\s*</font>", "bonus": "Votre solde[\\s\\S]{0,180}?score-points[^>]*>\\s*([\\d\\s.,]+)", "seeding": "(?:Nombres de Torrents que vous avez en seed\\s*:\\s*|title=['\"]Seeding['\"][\\s\\S]{0,120}?<b>\\s*)(\\d+)"}}, {"id": "torr9", "n": "Torr9", "d": "torr9.net", "p": "apijson", "lp": "https://torr9.net/login", "vp": "https://api.torr9.net/api/v1/users/me", "to": false, "pp": "https://api.torr9.net/api/v1/auth/login", "sf": "token", "mp": {"u": "https://api.torr9.net/api/v1/chat/unread-counts", "f": "total_dms"}, "lg": 1, "sj": {"download": "total_downloaded_bytes", "upload": "total_uploaded_bytes", "bonus": "jeton_balance", "class": "role"}}, {"id": "torrentleech", "n": "TorrentLeech", "d": "www.torrentleech.org", "p": "form", "lp": "/user/account/login/", "vp": "/", "to": false, "s": {"upload": "title=\"Uploaded \\(?:Seeding\\)\"[\\s\\S]*?<span[^>]*>([\\d\\s.,]+\\s*(?:[KMGTPE](?:B|io|o)|B))</span>", "download": "title=\"Downloaded \\(?:Leeching\\)\"[\\s\\S]*?<span[^>]*>([\\d\\s.,]+\\s*(?:[KMGTPE](?:B|io|o)|B))</span>", "ratio": "title=\"Ratio\"[\\s\\S]*?<i[^>]*></i>\\s*([\\d\\s.,]+)", "bonus": "TL Points:[^<]*<span class=\"total-TL-points\">([^<]+)</span>"}, "lg": 1}, {"id": "tr4ker", "n": "TR4KER", "d": "tr4ker.net", "p": "apijson", "lp": "/login", "vp": "/api/me", "to": false, "au": "cookie", "lg": 1, "pp": "/api/auth/login", "sf": "id", "sj": {"upload": "uploaded", "download": "downloaded", "bonus": "money"}}, {"id": "yggreborn", "n": "YGGReborn", "d": "www.yggreborn.org", "p": "form", "lp": "/login?next=/account/", "vp": "/account/", "to": false, "br": 1, "au": "cookie", "s": {"upload": "(\\d[\\d\\s.,]*\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))\\s*</div>[\\s\\S]{0,180}?>Upload<", "download": "(\\d[\\d\\s.,]*\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))\\s*</div>[\\s\\S]{0,180}?>Download<", "class": ">R[oô]le</span>[\\s\\S]*?uppercase\"[\\s\\S]*?>([^<]+)</span>"}, "lg": 1}, {"id": "karagarga", "n": "KaraGarga", "d": "karagarga.in", "p": "form", "lp": "/login.php", "pp": "/takelogin.php", "vp": "/", "to": false, "uf": "username", "pf": "password", "hid": 1, "lg": 1, "s": {"upload": "Ratio:[\\s\\S]{0,120}?&#8593;<font[^>]*>\\s*([\\d.,]+\\s*[KMGTPE]i?B)\\s*</font>", "download": "Ratio:[\\s\\S]{0,160}?w/\\s*([\\d.,]+\\s*[KMGTPE]i?B)", "ratio": "Ratio:\\s*<font[^>]*>\\s*([\\d.,]+)\\s*</font>", "class": "<font color=blue>\\s*([^<]+?)\\s*</font>"}}, {"id": "privatehd", "n": "PrivateHD", "d": "privatehd.to", "p": "unit3d", "lp": "/auth/login", "vp": "/", "to": false, "ef": {"remember": "on"}, "au": "cookie", "s": {"upload": "fa-arrow-up[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "download": "fa-arrow-down[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "ratio": "fa-signal[\\s\\S]{0,40}?</i>\\s*([\\d.,]+)", "bufferBytes": "fa-database[\\s\\S]{0,40}?</i>\\s*([\\d.,]+\\s*[KMGTPE]?i?B)", "seeding": "Seeding:</a>\\s*(\\d+)", "bonus": "Bonus:</a>\\s*([\\d.,]+)"}, "lg": 1}, {"id": "wihd", "n": "WiHD", "d": "world-in-hd.net", "p": "form", "lp": "/login", "pp": "/login_check", "vp": "/", "to": false, "uf": "_username", "pf": "_password", "csrf": "_csrf_token", "hid": 1, "ef": {"_remember_me": "on", "_submit": "Connexion"}, "lg": 1, "s": {"upload": "upload-stats\"[\\s\\S]{0,80}?</strong>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "download": "download-stats\"[\\s\\S]{0,80}?</strong>\\s*([\\d\\s.,]+\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))", "ratio": "class=\"ratio\"[\\s\\S]{0,80}?Ratio</strong>\\s*([\\d.,]+)", "theias": "class=\"theias\"[\\s\\S]{0,80}?Theias</strong>\\s*([\\d.,]+\\s*[KMGT]?)", "seeding": "upload-stats\"[\\s\\S]{0,40}?<strong>(\\d+)</strong>", "class": "<span class=\"class\"[^>]*>\\s*([^<]+?)\\s*</span>"}}];

  var ICON = {
    power: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v8"/><path d="M7.5 7a7 7 0 1 0 9 0"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6.5 7l1 13h9l1-13"/></svg>',
    inspect: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2 5.3"/><path d="M20 4v5h-5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5l1.4 2.6 2.9-.6.6 2.9 2.6 1.4-1.4 2.6 1.4 2.6-2.6 1.4-.6 2.9-2.9-.6L12 21.5l-1.4-2.6-2.9.6-.6-2.9L4.5 15l1.4-2.6L4.5 9.8l2.6-1.4.6-2.9 2.9.6z"/></svg>',
    logout: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3"/><path d="M10 17l-5-5 5-5"/><path d="M5 12h12"/></svg>'
  };

  var PRESET = {
    form:    {path:"/login",         vmode:"auto", verify:"",         curl:false},
    unit3d:  {path:"/login",         vmode:"auto", verify:"",         curl:true},
    gazelle: {path:"/login.php",     vmode:"auto", verify:"",         curl:false},
    aspnet:  {path:"/login",         vmode:"auto", verify:"",         curl:false},
    xenforo: {path:"/login",         vmode:"auto", verify:"",         curl:false},
    symfony: {path:"/login",         vmode:"auto", verify:"",         curl:false},
    apijson: {path:"/api/auth/login",vmode:"url",  verify:"",         curl:false}
  };

  var css = `
  .av-topbar{position:fixed;left:0;right:0;top:0;height:48px;z-index:9997;display:flex;align-items:center;
    justify-content:space-between;padding:0 16px;pointer-events:none}
  .av-tools{display:flex;gap:8px;pointer-events:auto}
  .av-tbtn{width:38px;height:38px;border-radius:10px;border:1px solid rgba(127,127,127,.35);
    background:rgba(127,127,127,.12);color:#888;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.13s}
  html.av-dark .av-tbtn{color:#c2c8d2;border-color:#39414e;background:#1c222e}
  .av-tbtn:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  html.av-dark .av-tbtn:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  .av-tbtn:focus-visible{outline:2px solid #74d0d6;outline-offset:2px}
  .av-asst-grid{display:grid;grid-template-columns:auto minmax(70px,auto) 1fr auto;gap:8px 10px;align-items:center}
  .av-asst-grid label{font-size:13px;color:var(--text);font-weight:600;white-space:nowrap}
  .av-asst-val{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap;padding:2px 7px;border-radius:6px;background:rgba(127,127,127,.12);color:var(--dim)}
  .av-asst-val.has{background:color-mix(in srgb,var(--ok,#2d7a4f) 18%,transparent);color:var(--ok,#2d7a4f);font-weight:600}
  .av-asst-grid input{width:100%;box-sizing:border-box;padding:7px 9px;border:1px solid var(--border);border-radius:7px;background:rgba(130,130,130,.08);color:inherit;font-size:13px}
  .av-asst-grid .av-btn{padding:6px 12px;font-size:12.5px}
  .av-tbtn.accent{background:var(--ok,#2d7a4f);color:#fff;border-color:transparent}
  html:not(.av-dark) .av-tbtn.accent,html.av-dark .av-tbtn.accent{background:var(--ok,#2d7a4f);color:#fff;border-color:transparent}
  html:not(.av-dark) .av-tbtn.accent:hover,html.av-dark .av-tbtn.accent:hover{color:#fff;border-color:transparent;filter:brightness(1.08)}
  .av-spin{display:inline-block;width:13px;height:13px;border:2px solid rgba(127,127,127,.3);border-top-color:currentColor;border-radius:50%;animation:av-spin .6s linear infinite;vertical-align:-2px;margin-right:4px}
  @keyframes av-spin{to{transform:rotate(360deg)}}
  .brand.refreshing #dash-logo{animation:av-spin .9s linear infinite}
  /* schémas de couleurs des logs */
  #lg-out.lt-amber{background:#1a1206;color:#e8c98a}
  #lg-out.lt-amber .lg-ts{color:#8a6a38} #lg-out.lt-amber .lg-info{color:#d8a24a} #lg-out.lt-amber .lg-ok{color:#cBd14a} #lg-out.lt-amber .lg-site{color:#f0c060}
  #lg-out.lt-green{background:#03140a;color:#7fe0a0}
  #lg-out.lt-green .lg-ts{color:#3a7a52} #lg-out.lt-green .lg-info{color:#5fd0b0} #lg-out.lt-green .lg-ok{color:#74e08a} #lg-out.lt-green .lg-site{color:#9ef0b8}
  #lg-out.lt-blue{background:#070d1a;color:#a8c4e6}
  #lg-out.lt-blue .lg-ts{color:#4a5e84} #lg-out.lt-blue .lg-info{color:#6aa8e0} #lg-out.lt-blue .lg-ok{color:#74c98a} #lg-out.lt-blue .lg-site{color:#7fb0f0}
  #lg-out.lt-light{background:#f6f4ee;color:#33312c;border-color:#e0dacd}
  #lg-out.lt-light .lg-ts{color:#9a948a} #lg-out.lt-light .lg-info{color:#2a6fb0} #lg-out.lt-light .lg-ok{color:#2d7a4f} #lg-out.lt-light .lg-err{color:#c0392b} #lg-out.lt-light .lg-warn{color:#b07d2a} #lg-out.lt-light .lg-site{color:#9a5a16} #lg-out.lt-light .lg-dim{color:#8b857a}
  .av-siteicon{pointer-events:auto;display:none;align-items:center;justify-content:center}
  .av-siteicon img{width:44px;height:44px;border-radius:11px;object-fit:cover;cursor:pointer;
    border:1px solid rgba(127,127,127,.3);background:rgba(127,127,127,.08)}
  .av-fab{display:none}
  .av-overlay{position:fixed;inset:0;z-index:9999;background:rgba(8,10,14,.78);
    display:none;align-items:flex-start;justify-content:center;padding:42px 16px;overflow:auto}
  .av-overlay.open{display:flex}
  /* v140 : plus de backdrop-filter (recalcul du flou plein écran a chaque frame des
     animations du tableau = CPU) + pause des clignotements tant qu'une modale est ouverte */
  body:has(.av-overlay.open) .dot-live,body:has(.av-overlay.open) .dot-pulse,
  body:has(.av-overlay.open) .dot-wait,body:has(.av-overlay.open) .warn-tri{animation:none}
  .av-modal{width:100%;max-width:720px;background:#171c26;color:#d8dde6;border:1px solid #2a3140;
    border-radius:16px;font-family:Inter,system-ui,sans-serif;box-shadow:0 24px 60px -20px #000}
  .av-modal.small{max-width:460px}
  .av-head{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid #232a36}
  .av-head h2{margin:0;font:600 18px/1.2 'Space Grotesk',system-ui,sans-serif;color:#f0c485}
  .av-x{background:none;border:0;color:#8b93a3;font-size:22px;cursor:pointer;line-height:1}
  .av-x:hover{color:#d8dde6}
  .av-body{padding:18px 20px}
  .av-field{margin:0 0 13px;position:relative}
  .av-field label{display:block;font-size:12.5px;color:#8b93a3;margin:0 0 5px;font-weight:500}
  .av-field input,.av-field select,.av-field textarea{width:100%;background:#1c222e;border:1px solid #2a3140;
    border-radius:9px;color:#e6eaf1;font:14px/1.4 'JetBrains Mono',monospace;padding:9px 11px}
  .av-field input[type=color]{height:42px;padding:4px;cursor:pointer}
  .av-field textarea{min-height:74px;resize:vertical}
  .av-field input:focus,.av-field select:focus,.av-field textarea:focus{outline:none;border-color:var(--ok,#e0892b)}
  .av-hint{font-size:11px;color:#6b7383;margin:4px 0 0}
  .av-row{display:flex;gap:11px}.av-row .av-field{flex:1}
  .av-ac{position:absolute;left:0;right:0;top:100%;z-index:5;background:#1c222e;border:1px solid #2a3140;
    border-radius:0 0 10px 10px;max-height:230px;overflow:auto;display:none;box-shadow:0 14px 30px -12px #000}
  .av-ac.show{display:block}
  .av-ac-item{padding:9px 12px;cursor:pointer;font-size:13.5px;display:flex;justify-content:space-between;gap:10px}
  .av-ac-item:hover,.av-ac-item.hl{background:#243040}
  .av-ac-item b{color:#e6eaf1;font-weight:600}
  .av-ac-item span{color:#6b7383;font-size:12px;font-family:'JetBrains Mono',monospace}
  .av-ac-tag{color:#74d0d6;font-size:11px;align-self:center}
  .av-summary{display:flex;align-items:center;gap:11px;background:rgba(127,207,159,.08);border:1px solid #2d7a4f;
    border-radius:10px;padding:10px 13px;margin:0 0 13px}
  .av-summary img{width:30px;height:30px;border-radius:7px;object-fit:cover;background:#1c222e}
  .av-summary b{color:#bfe6cd;font-size:14px}.av-summary span{color:#7fae8f;font-size:12px}
  .av-summary .av-chg{margin-left:auto;color:#74d0d6;font-size:12px;cursor:pointer;text-decoration:underline}
  /* v154 : sélecteur explicite de méthode d'authentification (identifiants / cookies).
     width:auto sur le radio est INDISPENSABLE : .av-field input impose width:100% et
     ferait occuper toute la ligne au bouton radio. */
  .av-authseg{display:flex;gap:9px;flex-wrap:wrap}
  .av-authopt{flex:1 1 210px;display:flex;gap:9px;align-items:flex-start;cursor:pointer;font-size:13px;
    border:1px solid var(--border,#2a3140);border-radius:10px;padding:10px 12px;background:rgba(130,130,130,.06);
    transition:border-color .15s,background .15s}
  .av-authopt:hover{border-color:var(--ok,#e0892b)}
  .av-authopt.on{border-color:var(--ok,#e0892b);background:rgba(224,137,43,.10)}
  /* Reset explicite : .av-field input impose width/background/border/padding, qui deformeraient
     le bouton radio natif (carre colore au lieu d'une pastille). */
  .av-authopt input[type=radio]{width:auto;flex:0 0 auto;margin:2px 0 0;padding:0;background:none;
    border:0;border-radius:0;accent-color:var(--ok,#e0892b);cursor:pointer}
  .av-authopt b{display:block;font-weight:600}
  .av-authopt small{display:block;color:#6b7383;font-size:11.5px;margin-top:2px;line-height:1.4}
  .av-adv{margin:6px 0 2px;border-top:1px solid #232a36;padding-top:12px}
  .av-adv>summary{cursor:pointer;color:#74d0d6;font-size:13px;list-style:none;user-select:none}
  .av-adv>summary::-webkit-details-marker{display:none}
  .av-adv>summary::before{content:"▸ ";color:#6b7383}.av-adv[open]>summary::before{content:"▾ "}
  .av-checks{display:flex;flex-direction:column;gap:8px;margin:10px 0 2px}
  .av-check{display:flex;gap:9px;align-items:flex-start;font-size:13px;color:#d8dde6;cursor:pointer}
  .av-check input[type=checkbox]{-webkit-appearance:none;appearance:none;margin:1px 0 0;width:18px;height:18px;flex:0 0 18px;
    border:1.5px solid var(--border,#2a3140);border-radius:5px;background:transparent;cursor:pointer;position:relative;
    transition:background .15s,border-color .15s}
  .av-check input[type=checkbox]:hover{border-color:var(--ok,#e0892b)}
  .av-check input[type=checkbox]:checked{background:var(--ok,#e0892b);border-color:var(--ok,#e0892b)}
  .av-check input[type=checkbox]:checked::after{content:"";position:absolute;left:5px;top:1px;width:5px;height:9px;
    border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
  .av-check input[type=checkbox]:focus-visible{outline:2px solid var(--ok,#e0892b);outline-offset:2px}
  .av-check small{display:block;color:#6b7383;font-size:11.5px}
  .av-check.off{opacity:.45;cursor:not-allowed}
  .av-check.off input[type=checkbox]{cursor:not-allowed}
  .av-excl{display:none;margin:2px 0 0;padding-left:27px;line-height:1.35}
  .av-foot{display:flex;gap:10px;justify-content:flex-end;padding:16px 20px;border-top:1px solid #232a36}
  .av-btn{font:500 14px/1 Inter,system-ui,sans-serif;border-radius:9px;padding:10px 18px;cursor:pointer;border:1px solid transparent}
  .av-btn.ghost{background:none;border-color:#2a3140;color:#8b93a3}
  .av-btn.test{background:none;border-color:#2a3140;color:#8b93a3;font-weight:600}
  .av-btn.go{background:none;border-color:#2a3140;color:#8b93a3;font-weight:600}
  .av-btn.fail{background:#e0796f;color:#0f1218;font-weight:600}
  .av-btn.danger{background:#e0796f;color:#0f1218;font-weight:600}
  .av-btn.save{background:none;border-color:#2a3140;color:#8b93a3;font-weight:600}
  .av-btn:hover{filter:brightness(1.07)}.av-btn:disabled{opacity:.55;cursor:wait;filter:none}
  /* Hover unifie des boutons neutres (ghost/save/go) : remplissage accent + texte blanc */
  .av-btn.ghost:hover,.av-btn.save:hover,.av-btn.go:hover,.av-btn.test:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b);filter:none}
  /* Hover des elements ENCORE orange (onglet actif, bouton login, + accent) : on fonce l'accent */
  .cfg-tab.active:hover,.lg-btn:hover{background:color-mix(in srgb,var(--ok,#e0892b) 85%,#000);filter:none}
  .av-tbtn.accent:hover{background:color-mix(in srgb,var(--ok,#e0892b) 85%,#000);color:#fff;border-color:transparent;filter:none}
  /* Bouton "Se deconnecter" : hover ROUGE pour signaler la sortie (id = priorite sur les hovers orange) */
  #av-logout:hover{background:var(--ko,#e0796f);color:#fff;border-color:var(--ko,#e0796f);filter:none}
  /* Bouton "Parcourir..." de l'input fichier (favicon) */
  input[type=file]::file-selector-button{font:500 13px Inter,system-ui,sans-serif;padding:7px 14px;margin-right:12px;border:1px solid var(--border,#3a4252);border-radius:8px;background:transparent;color:var(--text);cursor:pointer;transition:background .12s,color .12s,border-color .12s}
  input[type=file]::-webkit-file-upload-button{font:500 13px Inter,system-ui,sans-serif;padding:7px 14px;margin-right:12px;border:1px solid var(--border,#3a4252);border-radius:8px;background:transparent;color:var(--text);cursor:pointer;transition:background .12s,color .12s,border-color .12s}
  input[type=file]::file-selector-button:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  input[type=file]::-webkit-file-upload-button:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  .av-msg{margin:0 20px;font-size:13.5px;color:#cfd5df}
  .av-result{margin:14px 20px 0;border-radius:10px;padding:12px 14px;font-size:13px;display:none}
  .av-result.show{display:block}
  .av-result.ok{background:rgba(74,222,128,.13);border:1px solid #4ade80;color:#9af2bb}
  .av-result.ko{background:rgba(224,121,111,.16);border:1px solid #e0796f;color:#ff9d92}
  .av-result pre{margin:8px 0 0;font:12px/1.5 'JetBrains Mono',monospace;color:#cfd5df;white-space:pre-wrap;max-height:240px;overflow:auto}
  .av-fav{display:flex;align-items:center;gap:12px}
  .av-fav img{width:40px;height:40px;border-radius:9px;border:1px solid #2a3140;object-fit:cover;background:#1c222e}
  .av-actions{display:inline-flex;gap:6px;vertical-align:middle;white-space:nowrap}
  .av-act{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;
    border:1px solid #2a3140;background:#1c222e;color:#8b93a3;cursor:pointer;padding:0;transition:.12s}
  .av-actions .av-act:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}.av-act.on{color:var(--ok,#e0892b)}.av-act.off{color:#6b7383}
  .av-act.ed{color:#74d0d6}.av-act.de{color:#e0796f}
  @media(max-width:520px){.av-row{flex-direction:column;gap:0}}
  `;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // thème sombre : surcharge des variables CSS du dashboard + correctifs hover

  // lignes d'échec / désactivées en gris (au lieu de rouge)

  // pastille « en ligne » verte pulsante, triangle d'alerte clignotant, en-têtes triables

  // modale & contrôles en thème CLAIR quand le dashboard est clair


  var MALINOIS_VER="233";          // numéro de build interne (incrémenté à chaque livraison)
  var APP_VERSION=(parseInt(MALINOIS_VER,10)/100).toFixed(2);  // version affichée = build/100 (ex. 102 -> 1.02)
  var alertsCfg=null;             // dernière config alertes connue (pour notifs navigateur)
  var _brPrevFailed=null;         // mémoire des sites en échec (notifs navigateur, anti-spam côté client)
  var _brPrevNa=null;             // mémoire des sites en stats N/A (notifs navigateur)
  try{ console.log("MALINOIS addsite v"+MALINOIS_VER+" (app "+APP_VERSION+")"); }catch(e){}
  function el(html){var d=document.createElement("div");d.innerHTML=html.trim();return d.firstChild;}
  function post(url,obj,timeoutMs){
    mlSiteC = {};
    var ctrl = (typeof AbortController!=="undefined") ? new AbortController() : null;
    var to = (ctrl && timeoutMs) ? setTimeout(function(){ try{ctrl.abort();}catch(e){} }, timeoutMs) : null;
    return fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(obj||{}),signal:ctrl?ctrl.signal:undefined}).then(function(r){ if(to) clearTimeout(to); return r.text().then(function(t){try{return JSON.parse(t);}catch(e){return {ok:false,error:"Réponse invalide du service (HTTP "+r.status+", "+(t?"non-JSON":"vide")+")."};}}); }).catch(function(e){ if(to) clearTimeout(to); if(e&&e.name==="AbortError"){ return {ok:false,error:"Délai dépassé — le serveur n'a pas répondu (recharge la page : Ctrl+Maj+R)."}; } throw e; });
  }
  // v203 : une seule lecture de la fiche d'un site à la fois (le sélecteur en demandait quatre) ; chaque appelant
  // reçoit sa propre copie ; tout enregistrement (POST) vide la mémoire.
  var mlSiteC = {};
  function mlSiteGet(slug){ var k = String(slug || ""), c = mlSiteC[k];
    if(!c || Date.now() - c.t > 3000){ c = mlSiteC[k] = {t:Date.now(), p:fetch("/site?slug="+encodeURIComponent(k), {credentials:"same-origin"}).then(function(r){ return r.text(); })}; c.p.catch(function(){ if(mlSiteC[k]===c) delete mlSiteC[k]; }); }
    return c.p.then(function(t){ return JSON.parse(t); }); }
  function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});}   // v201 : guillemets aussi
  // /inspect peut renvoyer un 502/réponse non-JSON transitoire quand le service
  // vient d'être redémarré (déploiement) ou est surchargé. On réessaie alors
  // automatiquement quelques fois. `alive()` permet d'abandonner si la modale a
  // été fermée / un autre site ouvert entre-temps.
  function inspectPost(payload, tries, alive){
    tries = (tries==null) ? 3 : tries;
    function transient(j){ return j && j.ok===false && /HTTP\s*50\d|non-?JSON|\bvide\b|injoignable|Délai/i.test(j.error||""); }
    function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
    return post("/inspect", payload).then(function(j){
      if(alive && !alive()) return j;
      if(transient(j) && tries>1){ return wait(1800).then(function(){ return (alive&&!alive())?j:inspectPost(payload, tries-1, alive); }); }
      return j;
    }).catch(function(e){
      if(tries>1 && (!alive || alive())){ return wait(1800).then(function(){ return inspectPost(payload, tries-1, alive); }); }
      throw e;
    });
  }

  /* ---------- TOOLBAR (boutons dans l'en-tête) ---------- */
  var tools = document.getElementById("tools-slot") || el('<div class="av-tools"></div>');
  if(!tools.parentNode) document.body.appendChild(tools);
  var themeSwitch = el('<label class="av-switch" title="Thème clair / sombre"><input type="checkbox" id="av-theme-cb"><span class="av-sw-track"><span class="av-sw-ic sun">'+ICON.sun+'</span><span class="av-sw-ic moon">'+ICON.moon+'</span><span class="av-sw-thumb"></span></span></label>');
  var bAdd = el('<button class="av-tbtn accent" type="button" title="Ajouter un site"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>');
  var bSettings = el('<button class="av-tbtn" type="button" title="Configuration">'+ICON.gear+'</button>');
  tools.appendChild(themeSwitch); tools.appendChild(bAdd); tools.appendChild(bSettings);
  var bLogout = el('<button class="av-tbtn" id="av-logout" type="button" title="Se déconnecter" style="display:none">'+ICON.logout+'</button>');
  tools.appendChild(bLogout);
  bLogout.addEventListener("click", function(){ post("/auth/logout",{}).then(function(){ location.reload(); }); });
  (function(){ var av=document.getElementById("app-ver"); if(av) av.textContent="Version : "+APP_VERSION; })();

  var dashLogo = document.getElementById("dash-logo");
  var dashTitle = document.getElementById("dash-title");
  var brand = document.getElementById("brand");
  if(brand) brand.addEventListener("click", function(){ refresh(); });

  var settings = {name:"",url:"",accent:"#e0892b",dark:false,cron_hours:24,favicon:false};

  function applySettings(s){
    settings = s || settings;
    if (dashTitle && settings.name){ dashTitle.textContent = settings.name; document.title = settings.name; }
    if (settings.accent) document.documentElement.style.setProperty("--ok", settings.accent, "important");
    document.documentElement.classList.toggle("av-dark", !!settings.dark);
    var _cb=document.getElementById("av-theme-cb"); if(_cb) _cb.checked = !!settings.dark;
    var _uc=document.getElementById("av-usercss");
    if(!_uc){ _uc=document.createElement("style"); _uc.id="av-usercss"; document.head.appendChild(_uc); }
    _uc.textContent = settings.css || "";
    if (false) {   // v207 : plus de logo personnalisé, le logo de Malinois partout (en-tête, onglet, raccourci)
      var link = document.querySelector("link[rel~='icon']") || document.createElement("link");
      link.rel = "icon"; link.href = "/favicon.png?v=" + Date.now();
      if (!link.parentNode) document.head.appendChild(link);
      if (dashLogo){
        dashLogo.src = "/favicon.png?v=" + Date.now();
        dashLogo.style.display = "block";
        dashLogo.onerror = function(){ dashLogo.style.display = "none"; };
      }
    } else if (dashLogo){ dashLogo.style.display = "none"; }
    mlUi = mlUiFrom(settings); mlApply();   // v159 : la refonte reprend la main (thème, accent)
  }
  function loadSettings(){
    return fetch("/settings").then(function(r){return r.json();}).then(function(j){
      if (j && j.ok) applySettings(j.settings);
    }).catch(function(){}).then(function(){ mlBootStep("settings"); });   // v167 : écran de chargement
  }

  function alSet(sel, on){ var e=SQ(sel); if(!e) return; e.textContent=on?"✓ déjà défini":""; e.className="al-set"+(on?" on":""); }
  var AL_SAMPLE={site:"The Old School", statut:"en échec", stats:"upload: 1.2 To | ratio: 4.8", message:"Site en echec : The Old School.", date:"28/06/2026", heure:"19:05", total:"12", nb_echec:"1", sites:"The Old School"};
  var AL_EMOJIS=["⚠️","🚨","✅","❌","🔴","🟢","📊","📈","📉","🔔","🕓","🌐","⬆️","🔄"];
  var AL_VARS=["{site}","{statut}","{stats}","{message}","{date}","{heure}","{total}","{nb_echec}","{sites}"];
  function alRenderTpl(t){ var o=t||""; for(var k in AL_SAMPLE){ o=o.split("{"+k+"}").join(AL_SAMPLE[k]); } return o; }
  function alPreview(ch){
    var h=SQ("#al-"+ch+"-hdr"), b=SQ("#al-"+ch+"-tpl"), f=SQ("#al-"+ch+"-ftr"), pv=SQ("#al-"+ch+"-tpl-prev");
    if(!pv) return;
    var hd=(h&&h.value.trim())?alRenderTpl(h.value):"";
    var hasBody=!!(b&&b.value.trim());
    var bd=hasBody?alRenderTpl(b.value):"« corps par défaut (selon l'événement) »";
    var ft=(f&&f.value.trim())?alRenderTpl(f.value):"";
    pv.textContent=[hd,bd,ft].filter(function(x){return x;}).join("\n\n");
    pv.style.fontStyle=hasBody?"normal":"italic";
  }
  function alInsertText(ch, text){
    var fields=[SQ("#al-"+ch+"-hdr"), SQ("#al-"+ch+"-tpl"), SQ("#al-"+ch+"-ftr")];
    var ta=document.activeElement;
    if(fields.indexOf(ta)<0) ta=SQ("#al-"+ch+"-tpl");
    if(!ta) return;
    var s=(ta.selectionStart!=null)?ta.selectionStart:ta.value.length;
    var e=(ta.selectionEnd!=null)?ta.selectionEnd:ta.value.length;
    ta.value=ta.value.slice(0,s)+text+ta.value.slice(e);
    ta.selectionStart=ta.selectionEnd=s+text.length;
    ta.focus(); alPreview(ch);
  }
  function alBuildChips(ch, barSel, items, font, mono){
    var bar=SQ(barSel); if(!bar||bar.dataset.built) return;
    bar.dataset.built="1";
    items.forEach(function(it){
      var b=document.createElement("button");
      b.type="button"; b.textContent=it;
      b.style.cssText="border:1px solid;opacity:.65;background:transparent;border-radius:6px;padding:0 6px;margin:1px;cursor:pointer;line-height:1.7;font-size:"+font+(mono?";font-family:ui-monospace,Menlo,Consolas,monospace":"");
      b.addEventListener("mousedown", function(ev){ ev.preventDefault(); alInsertText(ch, it); });
      bar.appendChild(b);
    });
  }
  function alBuildEmoji(ch){ alBuildChips(ch, "#al-"+ch+"-emobar", AL_EMOJIS, "15px", false); }
  function alBuildVars(ch){ alBuildChips(ch, "#al-"+ch+"-varbar", AL_VARS, "12px", true); }
  function fillAlerts(a){
    a=a||{}; alertsCfg=a;
    var em=a.email||{}, tg=a.telegram||{}, wh=a.webhook||{}, br=a.browser||{};
    SQ("#al-em-on").checked=!!em.enabled;
    SQ("#al-em-host").value=em.host||""; SQ("#al-em-port").value=em.port||"";
    SQ("#al-em-sec").value=em.security||"starttls";
    SQ("#al-em-user").value=em.user||""; SQ("#al-em-from").value=em.from||""; SQ("#al-em-to").value=em.to||"";
    SQ("#al-em-pass").value=""; alSet("#al-em-pwset", em.password_set);
    SQ("#al-tg-on").checked=!!tg.enabled;
    SQ("#al-tg-chat").value=tg.chat_id||""; SQ("#al-tg-token").value=""; alSet("#al-tg-tokset", tg.token_set);
    if(SQ("#al-msg-hdr")) SQ("#al-msg-hdr").value=a.header||"";
    if(SQ("#al-msg-tpl")) SQ("#al-msg-tpl").value=a.template||"";
    if(SQ("#al-msg-ftr")) SQ("#al-msg-ftr").value=a.footer||"";
    SQ("#al-wh-on").checked=!!wh.enabled;
    SQ("#al-wh-url").value=wh.url||""; SQ("#al-wh-auth").value=""; alSet("#al-wh-authset", wh.auth_set);
    if(SQ("#al-br-on")){ SQ("#al-br-on").checked=!!br.enabled; brUpdateMsg(); }
    SQ("#al-onfail").checked=!!a.on_failure;
    SQ("#al-onrecover").checked=!!a.on_recovery;
    SQ("#al-oneach").checked=!!a.on_each_run;
    if(SQ("#al-onstatsna")) SQ("#al-onstatsna").checked=!!a.on_stats_na;
    (function(){ var f=a.stats_na_fields||["upload"]; document.querySelectorAll(".al-naf").forEach(function(c){ c.checked=f.indexOf(c.value)>=0; }); })();
    alPreview("msg");
    if(typeof mlEvRender==="function" && mlNBox) mlEvRender();   // matrice « Événements et canaux »
  }
  function chPayload(ch){
    if(ch==="email") return {channel:"email", email:{ enabled:SQ("#al-em-on").checked, host:SQ("#al-em-host").value.trim(),
        port:SQ("#al-em-port").value.trim(), security:SQ("#al-em-sec").value, user:SQ("#al-em-user").value.trim(),
        password:SQ("#al-em-pass").value, from:SQ("#al-em-from").value.trim(), to:SQ("#al-em-to").value.trim() }};
    if(ch==="telegram") return {channel:"telegram", telegram:{ enabled:SQ("#al-tg-on").checked,
        token:SQ("#al-tg-token").value.trim(), chat_id:SQ("#al-tg-chat").value.trim() }};
    if(ch==="webhook") return {channel:"webhook", webhook:{ enabled:SQ("#al-wh-on").checked,
        url:SQ("#al-wh-url").value.trim(), auth:SQ("#al-wh-auth").value }};
    return {};
  }
  function chMsg(sel, txt, ok){ var m=SQ(sel); if(!m) return; m.style.color=(ok===true)?"var(--good,#22c55e)":((ok===false)?"var(--ko,#e0796f)":""); m.textContent=txt; }
  function saveChannel(ch, msgSel, btn){
    btn.disabled=true; chMsg(msgSel, "Enregistrement…", null);
    post("/alerts", chPayload(ch)).then(function(j){
      btn.disabled=false;
      if(j&&j.ok){ if(j.alerts) fillAlerts(j.alerts); chMsg(msgSel, "✓ enregistré", true); }
      else { chMsg(msgSel, "✗ "+((j&&j.error)||"erreur"), false); }
    }).catch(function(){ btn.disabled=false; chMsg(msgSel, "Service injoignable.", false); });
  }
  function saveTpl(){
    var btn=SQ("#al-msg-save"); if(btn) btn.disabled=true; chMsg("#al-msg-msg","Enregistrement…",null);
    post("/alerts", {tpl:true,
      header:(SQ("#al-msg-hdr")?SQ("#al-msg-hdr").value:""),
      template:(SQ("#al-msg-tpl")?SQ("#al-msg-tpl").value:""),
      footer:(SQ("#al-msg-ftr")?SQ("#al-msg-ftr").value:"")}).then(function(j){
      if(btn) btn.disabled=false;
      if(j&&j.ok){ if(j.alerts) alertsCfg=j.alerts; chMsg("#al-msg-msg","✓ enregistré",true); }
      else chMsg("#al-msg-msg","✗ "+((j&&j.error)||"erreur"),false);
    }).catch(function(){ if(btn) btn.disabled=false; chMsg("#al-msg-msg","Service injoignable.",false); });
  }
  function testChannel(ch, msgSel, btn){
    var p=chPayload(ch); p.save=true;
    btn.disabled=true; chMsg(msgSel, "Test en cours…", null);
    post("/alerts/test", p).then(function(j){
      btn.disabled=false;
      if(j&&j.ok){ chMsg(msgSel, "✓ "+(j.detail||"OK"), true); loadAlerts(); }
      else { chMsg(msgSel, "✗ "+((j&&(j.detail||j.error))||"échec"), false); }
    }).catch(function(){ btn.disabled=false; chMsg(msgSel, "Service injoignable.", false); });
  }
  function saveTypes(){
    return post("/alerts", {types:true, on_failure:SQ("#al-onfail").checked,
      on_recovery:SQ("#al-onrecover").checked, on_each_run:SQ("#al-oneach").checked,
      on_stats_na:(SQ("#al-onstatsna")?SQ("#al-onstatsna").checked:false),
      stats_na_fields:Array.prototype.slice.call(document.querySelectorAll(".al-naf")).filter(function(c){return c.checked;}).map(function(c){return c.value;})})
      .then(function(j){ if(j&&j.ok&&j.alerts) alertsCfg=j.alerts; return j; }).catch(function(){});
  }
  /* --- notifications navigateur (côté client) --- */
  function brSupported(){ return ("Notification" in window); }
  function brSave(enabled){ post("/alerts", {browser:{enabled:enabled}}).then(function(j){ if(j&&j.ok&&j.alerts) alertsCfg=j.alerts; }).catch(function(){}); }
  function brTest(){
    var m=SQ("#al-br-msg");
    if(!brSupported()){ brUpdateMsg(); return; }
    function fire(){ try{ new Notification("Malinois", {body:"Notification de test ✓"}); if(m){ m.style.color="var(--good,#22c55e)"; m.textContent="✓ notification envoyée"; } }catch(e){ if(m){ m.style.color="var(--ko,#e0796f)"; m.textContent="Erreur : "+e; } } }
    if(Notification.permission==="granted"){ fire(); }
    else { Notification.requestPermission().then(function(p){ brUpdateMsg(); if(p==="granted") fire(); }); }
  }
  function alMsg(txt, ok){ var m=SQ("#al-msg"); m.style.color=ok?"var(--good,#22c55e)":"var(--ko,#e0796f)"; m.textContent=txt; }
  function loadAlerts(){
    fetch("/alerts").then(function(r){return r.json();}).then(function(j){
      if(j&&j.ok) fillAlerts(j.alerts);
    }).catch(function(){}).then(function(){ mlBootStep("alerts"); });
  }
  function bindAlerts(){
    SQ("#al-em-save").addEventListener("click", function(){ saveChannel("email", "#al-em-msg", this); });
    SQ("#al-tg-save").addEventListener("click", function(){ saveChannel("telegram", "#al-tg-msg", this); });
    SQ("#al-wh-save").addEventListener("click", function(){ saveChannel("webhook", "#al-wh-msg", this); });
    if(SQ("#al-em-test")) SQ("#al-em-test").addEventListener("click", function(){ testChannel("email", "#al-em-msg", this); });
    SQ("#al-tg-test").addEventListener("click", function(){ testChannel("telegram", "#al-tg-msg", this); });
    ["hdr","tpl","ftr"].forEach(function(p){
      var el=SQ("#al-msg-"+p);
      if(el) el.addEventListener("input", function(){ alPreview("msg"); });
    });
    alBuildEmoji("msg"); alBuildVars("msg");
    if(SQ("#al-msg-save")) SQ("#al-msg-save").addEventListener("click", saveTpl);
    SQ("#al-wh-test").addEventListener("click", function(){ testChannel("webhook", "#al-wh-msg", this); });
    ["#al-onfail","#al-onrecover","#al-oneach","#al-onstatsna"].forEach(function(s){ if(SQ(s)) SQ(s).addEventListener("change", saveTypes); });
    document.querySelectorAll(".al-naf").forEach(function(c){ c.addEventListener("change", saveTypes); });
    if(SQ("#al-types-save")) SQ("#al-types-save").addEventListener("click", function(){
      var m=SQ("#al-types-msg");
      saveTypes().then(function(j){ if(!m) return; if(j&&j.ok){ m.style.color="var(--good,#22c55e)"; m.textContent="Enregistré ✓"; } else { m.style.color="var(--ko,#e0796f)"; m.textContent="Échec de l'enregistrement"; } setTimeout(function(){ m.textContent=""; }, 2800); });
    });
    SQ("#al-br-on").addEventListener("change", function(){
      var on=this.checked, self=this;
      if(on && brSupported() && Notification.permission!=="granted"){
        Notification.requestPermission().then(function(p){ brUpdateMsg();
          if(p==="granted"){ brSave(true); } else { self.checked=false; brSave(false); } });
      } else { brUpdateMsg(); brSave(on); }
    });
    SQ("#al-br-test").addEventListener("click", brTest);
    SQ("#al-test").addEventListener("click", function(){
      var btn=this; btn.disabled=true; alMsg("Envoi du test…", true);
      post("/alerts/test", {}).then(function(j){
        btn.disabled=false;
        if(j&&j.ok){ alMsg("Test envoyé ✓  ("+(j.detail||"")+")", true); }
        else { alMsg("Échec : "+((j&&(j.detail||j.error))||"inconnue"), false); }
      }).catch(function(){ btn.disabled=false; alMsg("Service injoignable.", false); });
    });
  }

  themeSwitch.querySelector("#av-theme-cb").addEventListener("change", function(){
    settings.dark = this.checked; applySettings(settings);
    post("/settings", {dark: settings.dark});
  });

  /* ---------- AUTHENTIFICATION ---------- */
  var authState = {configured:false, twofa:false, authed:false};
  // feuilles de style réunies (6), dans leur ordre d'origine : la cascade ne change pas
  var mlCss1 = document.createElement("style"); mlCss1.id = "ml-css-1";
  mlCss1.textContent = [
    /* ds */ `
  html.av-dark{--bg:#14171c;--border:#2a2f37;--text:#e6eaf1;--dim:#8b93a3;--ko:#e0796f;--good:#4ade80;--alert:#d6a86a;--row-ko-bg:#2a1d1d;}
  html.av-dark tbody tr:hover td{background:var(--row-hover,#283142) !important;}
  html.av-dark tr.row-ko:hover td{background:#321f1f !important;}
  html.av-dark tr.row-disabled:hover td{background:var(--row-hover,#283142) !important;}
  html.av-dark td.na{color:#555 !important;}`,
    /* ng */ `
  tr.row-ko td{ background:rgba(130,130,130,.06) !important; color:var(--dim) !important; }
  tr.row-ko td a{ color:var(--dim) !important; }
  tr.row-ko:hover td{ background:rgba(130,130,130,.11) !important; }
  .dot-ko{ background:#9aa0a6 !important; }
  html.av-dark tr.row-ko:hover td{ background:rgba(170,170,170,.10) !important; }`,
    /* stylInd */ `
  .dot-live{ background:#19b562 !important; animation:av-ok-ping 1.7s ease-out infinite; }
  @keyframes av-ok-ping{
    0%{ box-shadow:0 0 0 0 rgba(25,181,98,.55); }
    70%{ box-shadow:0 0 0 5px rgba(25,181,98,0); }
    100%{ box-shadow:0 0 0 0 rgba(25,181,98,0); } }
  .dot-pulse{ animation:av-soft-blink 1.6s ease-in-out infinite; }
  @keyframes av-soft-blink{ 0%,100%{opacity:1;} 50%{opacity:.42;} }
  .dot-wait{ background:#c9c3bb !important; animation:av-soft-blink 2s ease-in-out infinite; }
  .warn-tri{ display:inline-flex; width:14px; height:14px; flex-shrink:0; line-height:0; animation:av-warn-blink 1.05s ease-in-out infinite; }
  @keyframes av-warn-blink{ 0%,100%{opacity:1;} 50%{opacity:.22;} }
  thead th.av-sortable{ cursor:pointer; user-select:none; transition:color .12s; }
  thead th.av-sortable:hover{ color:var(--text); }
  thead th.sorted{ color:var(--text); }
  thead th .sort-arrow{ font-size:10px; }`,
    /* lm */ `
  html:not(.av-dark) .av-modal{background:#fdfcfa;color:#1a1a1a;border-color:#e2ddd6;box-shadow:0 24px 60px -20px rgba(0,0,0,.22)}
  html:not(.av-dark) .av-head{border-bottom-color:#ece7df}
  html:not(.av-dark) .av-head h2{color:#b07d2a}
  html:not(.av-dark) .av-foot,html:not(.av-dark) .av-adv,html:not(.av-dark) .av-adv>summary{border-color:#ece7df}
  html:not(.av-dark) .av-field label,html:not(.av-dark) .av-hint,html:not(.av-dark) .av-check small,html:not(.av-dark) .av-x{color:#6b6560}
  html:not(.av-dark) .av-field input,html:not(.av-dark) .av-field select,html:not(.av-dark) .av-field textarea{background:#f4f1ea;border-color:#e2ddd6;color:#1a1a1a}
  html:not(.av-dark) .av-check span,html:not(.av-dark) .av-ac-item b{color:#1a1a1a}
  html:not(.av-dark) .av-btn.ghost,html:not(.av-dark) .av-btn.save,html:not(.av-dark) .av-btn.go,html:not(.av-dark) .av-btn.test{border-color:#ddd6cb;color:#6b6560}
  html:not(.av-dark) .av-btn.ghost:hover,html:not(.av-dark) .av-btn.save:hover,html:not(.av-dark) .av-btn.go:hover,html:not(.av-dark) .av-btn.test:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  html:not(.av-dark) .av-ac{background:#fff;border-color:#e2ddd6}
  html:not(.av-dark) .av-ac-item:hover,html:not(.av-dark) .av-ac-item.hl{background:#f0ece4}
  html:not(.av-dark) .av-act{background:#f4f1ea;border-color:#e2ddd6}
  html:not(.av-dark) .av-actions .av-act:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  html:not(.av-dark) .av-tbtn{color:#6b6560;border-color:#d8d2c8;background:#efece6}
  html:not(.av-dark) .av-tbtn:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  html:not(.av-dark) .av-summary{background:rgba(45,122,79,.08)}
  html:not(.av-dark) .av-result.ok{background:rgba(21,128,61,.10);border-color:#15803d;color:#136a33}
  html:not(.av-dark) .av-result.ko{background:rgba(192,57,43,.09);border-color:#c0392b;color:#a83124}
  html:not(.av-dark) .av-result pre{color:#3a3a3a}`,
    /* cfgStyle */ `
  .av-switch{display:inline-flex;align-items:center;cursor:pointer;height:38px}
  .av-switch input{position:absolute;opacity:0;width:0;height:0}
  .av-sw-track{position:relative;width:50px;height:28px;border-radius:16px;background:#cdc8bb;transition:background .2s;display:inline-flex;align-items:center;border:1px solid rgba(0,0,0,.10)}
  html.av-dark .av-sw-track{background:#39414e;border-color:#2a3140}
  .av-sw-thumb{position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .2s;z-index:1}
  .av-switch input:checked + .av-sw-track .av-sw-thumb{transform:translateX(22px)}
  .av-switch input:checked + .av-sw-track{background:var(--ok,#2d7a4f)}
  .av-sw-ic{position:absolute;top:0;bottom:0;display:flex;align-items:center;color:#fff;opacity:.8}
  .av-sw-ic svg{width:13px;height:13px}
  .av-sw-ic.sun{left:6px}.av-sw-ic.moon{right:6px}
  html:not(.av-dark) .av-sw-ic.sun{color:#8a6d2f}
  html:not(.av-dark) .av-sw-ic.moon{color:#a59f93}

  .av-coltheme{display:flex;align-items:center;gap:26px;flex-wrap:wrap;margin:6px 0 4px}
  .av-ct-item{display:flex;align-items:center;gap:11px}
  .av-ct-item>label{margin:0;font-size:13px;color:#d8dde6;cursor:pointer;white-space:nowrap}
  html:not(.av-dark) .av-ct-item>label{color:#1a1a1a}
  .av-ct-color{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:48px;height:30px;padding:2px;
    border:1px solid var(--border,#2a3140);border-radius:7px;background:transparent;cursor:pointer;flex:0 0 auto}
  .av-ct-color:hover{border-color:var(--ok,#e0892b)}
  .av-ct-color::-webkit-color-swatch-wrapper{padding:0}
  .av-ct-color::-webkit-color-swatch{border:none;border-radius:4px}
  .av-ct-color::-moz-color-swatch{border:none;border-radius:4px}

  .cfg-page{position:fixed;inset:0;z-index:9990;display:none;overflow:auto;background:#14171d;color:#e6e9ef;font-family:inherit}
  html:not(.av-dark) .cfg-page{background:#f3f0e9;color:#23211d}
  .cfg-page.open{display:block}
  .cfg-shell{display:flex;min-height:100vh;width:100%;align-items:stretch}
  .cfg-side{width:248px;flex:0 0 248px;display:flex;flex-direction:column;gap:4px;padding:26px 18px;border-right:1px solid #262d38}
  html:not(.av-dark) .cfg-side{border-right-color:#e0dacd}
  .cfg-brand{display:flex;align-items:center;gap:12px;font-weight:700;letter-spacing:.16em;font-size:13px;color:#f0c485;margin-bottom:18px;text-transform:uppercase}
  html:not(.av-dark) .cfg-brand{color:#b07d2a}
  .cfg-brand img{width:52px;height:52px;object-fit:contain;background:transparent;border:0}
  .cfg-nav{display:flex;flex-direction:column;gap:3px;flex:1}
  .cfg-tab{text-align:left;padding:10px 13px;border-radius:9px;border:1px solid transparent;background:transparent;color:#aeb6c2;cursor:pointer;font-size:14px;font-family:inherit}
  .cfg-tab:not(.active):hover{background:color-mix(in srgb,var(--ok,#e0892b) 12%,transparent);border-color:var(--ok,#e0892b);color:var(--ok,#e0892b)}
  .cfg-tab.active{background:var(--ok,#2d7a4f);color:#fff;font-weight:600}
  html:not(.av-dark) .cfg-tab{color:#6b6560}
  html:not(.av-dark) .cfg-tab.active{color:#fff;font-weight:600}
  html:not(.av-dark) .cfg-tab:not(.active):hover{background:color-mix(in srgb,var(--ok,#e0892b) 12%,transparent);border-color:var(--ok,#e0892b);color:var(--ok,#e0892b)}
  .cfg-back{margin-top:10px;width:100%}
  .av-btn.cfg-back:hover{background:var(--ok,#e0892b);color:#fff;border-color:var(--ok,#e0892b)}
  .cfg-main{flex:1;min-width:0;padding:28px 34px 60px}
  .cfg-sec{display:none}.cfg-sec.active{display:block}
  .al-block{border:1px solid var(--border,#2a3140);border-radius:10px;padding:13px 14px;margin:0 0 14px}
  .al-set{font-size:11px;opacity:.7;font-weight:400}
  .al-set.on{color:var(--good,#22c55e);opacity:.95}
  .cfg-sec h2{margin:0 0 18px;font-size:19px}
  .cfg-pre{background:#0e1014;color:#cdd3dc;border:1px solid #2a3140;border-radius:10px;padding:12px 14px;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap;word-break:break-word;max-height:62vh;overflow:auto;margin:0}
  html:not(.av-dark) .cfg-pre{background:#fbfaf6;color:#33312c;border-color:#e0dacd}
  #lg-out{background:#0a0d12;color:#c6ccd6;border:1px solid #1b2230;max-height:none;height:calc(100vh - 248px);min-height:340px;border-radius:10px;font:12.5px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;user-select:text;-webkit-user-select:text}
  html:not(.av-dark) #lg-out:not([class*="lt-"]){background:#0a0d12;color:#c6ccd6;border-color:#1b2230}   /* v201 : les thèmes du journal gardent leur fond */
  #lg-out .lg-ts{color:#5b6472}
  #lg-out .lg-info{color:#56b6d6}
  #lg-out .lg-ok{color:#74c98a}
  #lg-out .lg-err{color:#e0796f}
  #lg-out .lg-warn{color:#e3b341}
  #lg-out .lg-site{color:#e0a253;font-weight:600}
  #lg-out .lg-dim{color:#7d8694}
  .cfg-toolrow{display:flex;gap:8px;margin-bottom:10px;align-items:center}
  .cfg-toolrow select{padding:7px 10px;border-radius:8px;background:#1a202b;color:#e6e9ef;border:1px solid #2a3140}
  html:not(.av-dark) .cfg-toolrow select{background:#fff;color:#23211d;border-color:#d8d2c8}
  .cfg-actions{margin-top:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
  .cfg-list{display:flex;flex-direction:column;gap:8px;margin-top:16px}
  .cfg-row{display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid #262d38;border-radius:10px;background:#1a202b}
  html:not(.av-dark) .cfg-row{background:#fbfaf6;border-color:#e6e0d3}
  .cfg-row .nm{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #se-css{width:100%;box-sizing:border-box;background:#0e1014;color:#cdd3dc;border:1px solid #2a3140;border-radius:9px;padding:10px 12px;font:12.5px/1.5 ui-monospace,monospace;resize:vertical}
  html:not(.av-dark) #se-css{background:#fbfaf6;color:#33312c;border-color:#e0dacd}
  .av-switch-row{display:flex;align-items:center;gap:10px;cursor:pointer}
  .cfg-main .av-result{position:static;margin:0 0 16px}
  @media(max-width:720px){.cfg-shell{flex-direction:column}.cfg-side{width:auto;flex:none;border-right:0;border-bottom:1px solid #262d38;flex-direction:row;flex-wrap:wrap}.cfg-nav{flex-direction:row;flex-wrap:wrap}.cfg-back{width:auto}.cfg-main{padding:22px 18px 50px}}`,
    /* lgStyle */ `
  #lg-page{position:fixed;inset:0;z-index:9998;display:none;align-items:center;justify-content:center;padding:20px;
    background:radial-gradient(1100px 560px at 50% -12%, rgba(176,125,42,.20), transparent), #14171d;font-family:inherit}
  #lg-page.open{display:flex}
  .lg-card{width:100%;max-width:380px;background:#1b2029;border:1px solid #2a3140;border-radius:18px;
    padding:34px 30px 30px;box-shadow:0 30px 80px -24px rgba(0,0,0,.6)}
  .lg-brand{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:24px}
  .lg-logo{width:56px;height:56px;border-radius:14px;object-fit:contain;background:transparent}
  .lg-name{font-size:21px;font-weight:700;letter-spacing:.22em;color:#f0c485}
  .lg-sub{font-size:12.5px;color:#8b93a3}
  .lg-field{margin-bottom:14px}
  .lg-field label{display:block;font-size:12px;color:#8b93a3;margin-bottom:6px}
  .lg-field input{width:100%;box-sizing:border-box;padding:11px 13px;border-radius:10px;border:1px solid #2a3140;background:#11151c;color:#e6eaf1;font-size:15px;outline:none}
  .lg-field input:focus{border-color:var(--ok,#e0892b)}
  .lg-remember{display:flex;align-items:center;gap:8px;font-size:13px;color:#cdd3dd;margin:2px 0 18px;cursor:pointer;user-select:none}
  .lg-remember input{width:15px;height:15px;accent-color:var(--ok,#e0892b)}
  .lg-btn{width:100%;padding:12px;border:none;border-radius:10px;background:var(--ok,#e0892b);color:#fff;font-size:15px;font-weight:600;cursor:pointer}
  .lg-btn:disabled{opacity:.6;cursor:default}
  .lg-msg{margin-top:12px;font-size:13px;text-align:center;min-height:16px;color:#8b93a3}
  .lg-msg.ko{color:#e0796f}
  html:not(.av-dark) #lg-page{background:radial-gradient(1100px 560px at 50% -12%, rgba(176,125,42,.14), transparent), #f3f1ec}
  html:not(.av-dark) .lg-card{background:#fff;border-color:#e6e0d7;box-shadow:0 30px 80px -28px rgba(0,0,0,.25)}
  html:not(.av-dark) .lg-name{color:#b07d2a}
  html:not(.av-dark) .lg-sub,html:not(.av-dark) .lg-field label{color:#6b6560}
  html:not(.av-dark) .lg-field input{background:#f6f4ef;border-color:#e2ddd6;color:#1a1a1a}
  html:not(.av-dark) .lg-remember{color:#3a3a3a}`
  ].join("\n");
  document.head.appendChild(mlCss1);
  var loginOv = el(`
  <div id="lg-page">
    <div class="lg-card" role="dialog" aria-modal="true" aria-label="Connexion">
      <div class="lg-brand">
        <img class="lg-logo" id="lg-logo" alt="" style="display:none">
        <div class="lg-name" id="lg-name">MALINOIS</div>
        <div class="lg-sub">Accès au tableau de bord</div>
      </div>
      <div class="lg-field"><label>Mot de passe</label><input id="lg-pass" type="password" autocomplete="current-password"></div>
      <div class="lg-field" id="lg-codefield" style="display:none"><label>Code 2FA</label><input id="lg-code" inputmode="numeric" autocomplete="one-time-code" placeholder="123456"></div>
      <label class="lg-remember"><input type="checkbox" id="lg-remember" checked> Se souvenir de moi</label>
      <button class="lg-btn" id="lg-go" type="button">Se connecter</button>
      <div class="lg-msg" id="lg-result"></div>
    </div>
  </div>`);
  /* v138 : l'overlay de login n'est plus géré ici — login.js (public) s'en charge AVANT
     de charger addsite.js. On ne l'injecte donc pas dans le DOM (évite un doublon #lg-page). */
  /* document.body.appendChild(loginOv); */
  function LQ(s){ return loginOv.querySelector(s); }
  function showLogin(){
    var ic=document.querySelector('link[rel*="icon"]'); var lo=LQ("#lg-logo");
    if(ic&&ic.href){ lo.src=ic.href; lo.style.display="block"; }
    var t=(document.title||"").split("—")[0].trim(); if(t) LQ("#lg-name").textContent=t;
    loginOv.classList.add("open"); setTimeout(function(){ LQ("#lg-pass").focus(); }, 50);
  }
  function updateAuthBtn(){ bLogout.style.display = (authState.configured && authState.authed) ? "flex" : "none"; }
  function doLogin(){
    var btn=LQ("#lg-go"); if(btn.disabled) return;   // v226 : Entrée pendant une connexion en cours : pas de second envoi (ni d'essai 2FA perdu)
    btn.disabled=true; btn.textContent="…";
    post("/auth/login",{password:LQ("#lg-pass").value, code:LQ("#lg-code").value, remember:LQ("#lg-remember").checked}).then(function(j){
      btn.disabled=false; btn.textContent="Se connecter";
      if(j.ok){ loginOv.classList.remove("open"); authState.authed=true; updateAuthBtn(); init2(); }
      else if(j.need_2fa){ LQ("#lg-codefield").style.display="block"; LQ("#lg-code").focus();
        LQ("#lg-result").className="lg-msg"+(j.error?" ko":""); LQ("#lg-result").textContent=j.error||"Entre le code de ton application 2FA."; }
      else { LQ("#lg-result").className="lg-msg ko"; LQ("#lg-result").textContent=j.error||"Échec de connexion."; }
    }).catch(function(){ btn.disabled=false; btn.textContent="Se connecter"; LQ("#lg-result").className="lg-msg ko"; LQ("#lg-result").textContent="Service injoignable."; });
  }
  LQ("#lg-go").addEventListener("click", doLogin);
  loginOv.addEventListener("keydown", function(e){ if(e.key==="Enter"){ e.preventDefault(); doLogin(); } });

  /* ---------- MODALE PARAMÈTRES ---------- */
  var sov = el(`
  <div class="cfg-page" role="dialog" aria-modal="true">
    <div class="cfg-shell">
      <aside class="cfg-side">
        <div class="cfg-brand"><img id="cfg-logo" alt="" src="/favicon.png?v=0" onerror="this.style.display='none'"><span>Configuration</span></div>
        <nav class="cfg-nav">
          <button class="cfg-tab active" type="button" data-tab="apparence">Apparence</button>
          <button class="cfg-tab" type="button" data-tab="logs">Logs</button>
          <button class="cfg-tab" type="button" data-tab="securite">Sécurité</button>
          <button class="cfg-tab" type="button" data-tab="alertes">Alertes</button>
        </nav>
        <button class="av-btn ghost cfg-back" type="button" id="cfg-back">← Retour au dashboard</button>
      </aside>
      <main class="cfg-main">
        <div class="av-result" id="se-result"></div>

        <section class="cfg-sec active" data-sec="apparence">
          <h2>Apparence & général</h2>
          <div class="av-field"><label>Nom du dashboard</label><input id="se-name" type="text" placeholder="MALINOIS"></div>
          <div class="av-field"><label>URL du site (lien du titre, optionnel)</label><input id="se-url" type="text" placeholder="https://…"></div>
          <div class="av-field" hidden style="display:none"><label>Logo / favicon (favicon généré automatiquement)</label>
            <div class="av-fav"><img id="se-favimg" alt="" src="/favicon.png?v=0" onerror="this.style.visibility='hidden'"><input id="se-favfile" type="file" accept="image/*"></div>
            <button class="av-btn ghost" type="button" id="se-favdel" style="margin-top:8px;display:none">Supprimer le logo</button></div>
          <div class="av-coltheme">
            <div class="av-ct-item"><label for="se-accent">Colorisation</label><input id="se-accent" type="color" value="#2d7a4f" class="av-ct-color"></div>
            <div class="av-ct-item"><label for="se-dark">Thème sombre par défaut</label><label class="av-switch"><input type="checkbox" id="se-dark"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></label></div>
          </div>
          <div class="av-field" style="margin-top:16px"><label>CSS personnalisé (avancé)</label>
            <textarea id="se-css" rows="7" spellcheck="false" placeholder=":root{ --ok:#e0892b; }"></textarea>
            <p class="av-hint">Injecté en direct dans la page. Laisse vide pour le style par défaut.</p></div>
          <div class="cfg-actions"><button class="av-btn save" type="button" id="se-save">Enregistrer</button></div>
        </section>


        <section class="cfg-sec" data-sec="logs">
          <h2>Logs</h2>
          <div class="cfg-toolrow"><select id="lg-file"></select><button class="av-btn ghost" type="button" id="lg-reload">Recharger</button><button class="av-btn ghost" type="button" id="lg-clear" title="Vider le journal affiché">Vider</button><select id="lg-theme" title="Couleur du terminal"><option value="">Sombre (défaut)</option><option value="lt-green">Vert terminal</option><option value="lt-amber">Ambre</option><option value="lt-blue">Bleu nuit</option><option value="lt-light">Clair</option></select><label class="av-switch-row" style="margin:0 0 0 6px"><span class="av-switch"><input type="checkbox" id="lg-live"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></span><span>Live</span></label></div>
          <pre class="cfg-pre" id="lg-out">…</pre>
        </section>



        <section class="cfg-sec" data-sec="securite">
          <h2>Sécurité (connexion + 2FA)</h2>
          <div id="se-pwblock">
            <div class="av-field" id="se-curblock" style="display:none"><label>Mot de passe actuel</label><input id="se-cur" type="password" autocomplete="current-password"></div>
            <div class="av-field"><label id="se-newlabel">Définir un mot de passe</label><input id="se-new" type="password" autocomplete="new-password" placeholder="min. 8 caractères"></div>
            <div id="se-pwmeter" style="margin:-4px 0 12px;display:none">
              <div style="height:6px;border-radius:4px;background:rgba(130,130,130,.18);overflow:hidden"><div id="se-pwbar" style="height:100%;width:0;border-radius:4px;transition:width .2s ease,background .2s ease"></div></div>
              <p class="av-hint" id="se-pwlabel" style="margin:5px 0 0"></p>
            </div>
            <div class="av-field"><label>Confirmer le mot de passe</label><input id="se-new2" type="password" autocomplete="new-password" placeholder="min. 8 caractères"></div>
            <div class="av-field" id="se-pwcodeblock" style="display:none"><label for="se-pwcode">Code 2FA actuel</label><input id="se-pwcode" inputmode="numeric" autocomplete="one-time-code" maxlength="8"></div>
            <p class="av-hint" id="se-pwmatch" style="margin:-6px 0 10px"></p>
            <button class="av-btn save" type="button" id="se-pwbtn">Enregistrer le mot de passe</button>
          </div>
          <div id="se-2fablock" style="margin-top:18px;display:none">
            <p class="av-hint" id="se-2fastate" style="margin:0 0 8px"></p>
            <div id="se-2fasetup" style="display:none">
              <p class="av-hint" style="margin:0 0 6px">Scanne ce code dans ton app (ou saisis le secret), puis entre le code à 6 chiffres :</p>
              <div class="av-field"><label>Secret</label><input id="se-2fasecret" type="text" readonly></div>
              <div class="av-field"><label>Code de vérification</label><input id="se-2facode" inputmode="numeric" placeholder="123456"></div>
            </div>
            <button class="av-btn save" type="button" id="se-2fabtn">Activer le 2FA</button>
          </div>
          <div id="se-tlsblock" style="margin-top:22px;border-top:1px solid var(--border,#2a3140);padding-top:16px">
            <label class="av-switch-row" style="margin-bottom:2px"><span class="av-switch"><input type="checkbox" id="se-tls-on"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></span><span>HTTPS — chiffrer l'accès au dashboard</span></label>
            <p class="av-hint" id="se-tls-state" style="margin:4px 0 8px">…</p>
            <div class="av-hint" id="se-tls-cert" style="margin:0 0 10px"></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="av-btn ghost" type="button" id="se-tls-gen">Générer un certificat local (auto-signé)</button>
              <button class="av-btn ghost" type="button" id="se-tls-import">Importer un certificat…</button>
              <button class="av-btn ghost" type="button" id="se-tls-certbot">Let's Encrypt (domaine public)…</button>
            </div>
            <div id="se-tls-certbotbox" style="display:none;margin-top:10px;border:1px solid var(--border,#2a3140);border-radius:8px;padding:12px">
              <p class="av-hint" style="margin:0 0 10px">Nécessite un <b>vrai nom de domaine public</b> pointant vers ce conteneur, avec le <b>port 80 joignable depuis Internet</b> (validation HTTP-01). Le renouvellement est ensuite automatique.</p>
              <div class="av-field"><label>Domaine</label><input id="se-tls-domain" type="text" spellcheck="false" placeholder="ex. malinois.mondomaine.fr"></div>
              <div class="av-field"><label>Email (avis d'expiration Let's Encrypt)</label><input id="se-tls-email" type="email" spellcheck="false" placeholder="toi@exemple.fr"></div>
              <label class="av-check" style="margin:2px 0 10px"><input type="checkbox" id="se-tls-staging"><span>Mode test (staging) — certificat non reconnu, pour vérifier sans consommer le quota</span></label>
              <button class="av-btn save" type="button" id="se-tls-certbot-go">Obtenir le certificat</button>
            </div>
            <div id="se-tls-genbox" style="display:none;margin-top:10px;border:1px solid var(--border,#2a3140);border-radius:8px;padding:12px">
              <p class="av-hint" style="margin:0 0 10px">Renseigne les informations du certificat auto-signé.</p>
              <div class="av-field"><label>Nom commun (CN) — hôte principal</label><input id="se-tls-cn" type="text" spellcheck="false" placeholder="ex. malinois.lan ou l'IP"></div>
              <div class="av-field"><label>Noms alternatifs (SAN) — IP/domaines séparés par des virgules</label><input id="se-tls-san" type="text" spellcheck="false" placeholder="ex. 192.168.0.10, malinois.lan"></div>
              <div class="av-field"><label>Organisation (O) — optionnel</label><input id="se-tls-org" type="text" spellcheck="false" placeholder="ex. Homelab"></div>
              <div class="av-field"><label>Pays (C) — code 2 lettres, optionnel</label><input id="se-tls-country" type="text" spellcheck="false" maxlength="2" placeholder="FR" style="max-width:90px"></div>
              <div class="av-field"><label>Validité (jours)</label><input id="se-tls-days" type="number" min="1" max="3650" value="825" style="max-width:120px"></div>
              <button class="av-btn save" type="button" id="se-tls-gen-go">Générer le certificat</button>
            </div>
            <div id="se-tls-importbox" style="display:none;margin-top:10px;border:1px solid var(--border,#2a3140);border-radius:8px;padding:12px">
              <div class="av-field"><label>Certificat (PEM — fullchain)</label><textarea id="se-tls-cert-in" rows="4" spellcheck="false" placeholder="-----BEGIN CERTIFICATE-----&#10;…"></textarea></div>
              <div class="av-field"><label>Clé privée (PEM)</label><textarea id="se-tls-key-in" rows="4" spellcheck="false" placeholder="-----BEGIN PRIVATE KEY-----&#10;…"></textarea></div>
              <button class="av-btn save" type="button" id="se-tls-import-save">Valider et installer</button>
            </div>
            <p class="av-hint" id="se-tls-msg" style="margin:8px 0 0"></p>
          </div>
        </section>
        <section class="cfg-sec" data-sec="alertes">
          <h2>Alertes &amp; notifications</h2>
          <p class="av-hint" style="margin:-4px 0 14px">Reçois une notification quand une visite échoue. Active un ou plusieurs canaux, puis teste l'envoi.</p>

          <div class="al-block">
            <label class="av-switch-row"><span class="av-switch"><input type="checkbox" id="al-em-on"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></span><span>E-mail (SMTP)</span></label>
            <div style="margin-top:10px">
              <div class="av-field"><label>Serveur SMTP</label><input id="al-em-host" type="text" spellcheck="false" placeholder="ex. smtp.gmail.com"></div>
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                <div class="av-field" style="flex:1;min-width:90px"><label>Port</label><input id="al-em-port" type="number" min="1" max="65535" placeholder="587"></div>
                <div class="av-field" style="flex:2;min-width:150px"><label>Sécurité</label><select id="al-em-sec"><option value="starttls">STARTTLS (587)</option><option value="ssl">SSL/TLS (465)</option><option value="none">Aucune</option></select></div>
              </div>
              <div class="av-field"><label>Utilisateur</label><input id="al-em-user" type="text" spellcheck="false" autocomplete="off" placeholder="souvent ton adresse e-mail"></div>
              <div class="av-field"><label>Mot de passe <span class="al-set" id="al-em-pwset"></span></label><input id="al-em-pass" type="password" autocomplete="new-password" placeholder="laisser vide pour conserver"></div>
              <div class="av-field"><label>Expéditeur (From)</label><input id="al-em-from" type="text" spellcheck="false" placeholder="malinois@mondomaine.fr"></div>
              <div class="av-field"><label>Destinataire(s) — séparés par des virgules</label><input id="al-em-to" type="text" spellcheck="false" placeholder="moi@exemple.fr"></div>
              
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px"><button class="av-btn save" type="button" id="al-em-save">Enregistrer</button><button class="av-btn ghost" type="button" id="al-em-test">Tester l'e-mail</button><span class="av-hint" id="al-em-msg"></span></div>
            </div>
          </div>

          <div class="al-block">
            <label class="av-switch-row"><span class="av-switch"><input type="checkbox" id="al-tg-on"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></span><span>Telegram</span></label>
            <div style="margin-top:10px">
              <p class="av-hint" style="margin:0 0 8px">Crée un bot via @BotFather pour le token, puis récupère ton chat_id (via @userinfobot).</p>
              <div class="av-field"><label>Token du bot <span class="al-set" id="al-tg-tokset"></span></label><input id="al-tg-token" type="password" autocomplete="off" spellcheck="false" placeholder="laisser vide pour conserver"></div>
              <div class="av-field"><label>Chat ID</label><input id="al-tg-chat" type="text" spellcheck="false" placeholder="ex. 123456789"></div>
              
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px"><button class="av-btn save" type="button" id="al-tg-save">Enregistrer</button><button class="av-btn ghost" type="button" id="al-tg-test">Tester Telegram</button><span class="av-hint" id="al-tg-msg"></span></div>
            </div>
          </div>

          <div class="al-block">
            <label class="av-switch-row"><span class="av-switch"><input type="checkbox" id="al-wh-on"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></span><span>Webhook / ntfy (ou passerelle SMS)</span></label>
            <div style="margin-top:10px">
              <p class="av-hint" style="margin:0 0 8px">POST du message (titre dans l'en-tête <code>Title</code>). Compatible ntfy et toute passerelle SMS acceptant un POST HTTP.</p>
              <div class="av-field"><label>URL</label><input id="al-wh-url" type="text" spellcheck="false" placeholder="https://ntfy.sh/mon-topic"></div>
              <div class="av-field"><label>En-tête Authorization <span class="al-set" id="al-wh-authset"></span> — optionnel</label><input id="al-wh-auth" type="password" autocomplete="off" spellcheck="false" placeholder="ex. Bearer xxx (laisser vide pour conserver)"></div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px"><button class="av-btn save" type="button" id="al-wh-save">Enregistrer</button><button class="av-btn ghost" type="button" id="al-wh-test">Tester le webhook</button><span class="av-hint" id="al-wh-msg"></span></div>
            </div>
          </div>

          <div class="al-block">
            <label class="av-switch-row"><span class="av-switch"><input type="checkbox" id="al-br-on"><span class="av-sw-track"><span class="av-sw-thumb"></span></span></span><span>Notifications navigateur</span></label>
            <div style="margin-top:10px">
              <p class="av-hint" style="margin:0 0 8px">Affiche une notification système quand le dashboard est ouvert dans ce navigateur et qu'un site passe en échec ou que des statistiques ne sont plus récupérées. L'autorisation est demandée par navigateur/appareil.</p>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px"><button class="av-btn ghost" type="button" id="al-br-test">Tester la notification</button><span class="av-hint" id="al-br-msg"></span></div>
            </div>
          </div>

          <div class="al-block">
            <div style="font-weight:600; margin:0 0 3px">Quand alerter</div>
            <p class="av-hint" style="margin:0 0 12px">Conditions évaluées après chaque visite planifiée (cron) et à chaque rafraîchissement manuel.</p>
            <label class="av-check" style="margin:0 0 8px"><input type="checkbox" id="al-onfail"><span>Un site passe en échec</span></label>
            <label class="av-check" style="margin:0 0 8px"><input type="checkbox" id="al-onrecover"><span>Un site se rétablit (de nouveau OK)</span></label>
            <label class="av-check" style="margin:0 0 8px"><input type="checkbox" id="al-oneach"><span>Résumé après chaque visite (même sans changement)</span></label>
            <label class="av-check" style="margin:0"><input type="checkbox" id="al-onstatsna"><span>Statistiques non récupérées (N/A — probable cookie expiré)</span></label>
            <div id="al-statsna-fields" style="margin:10px 0 0; padding:11px 13px; border:1px solid var(--border,#2a2f37); border-radius:9px; display:flex; flex-wrap:wrap; gap:9px 16px; align-items:center">
              <span class="av-hint" style="width:100%; margin:0 0 3px">Champs surveillés — alerte si l'un revient N/A :</span>
              <label class="av-check" style="margin:0"><input type="checkbox" class="al-naf" value="upload" checked><span>Upload</span></label>
              <label class="av-check" style="margin:0"><input type="checkbox" class="al-naf" value="download"><span>Download</span></label>
              <label class="av-check" style="margin:0"><input type="checkbox" class="al-naf" value="ratio"><span>Ratio</span></label>
              <label class="av-check" style="margin:0"><input type="checkbox" class="al-naf" value="bonus"><span>Bonus</span></label>
              <label class="av-check" style="margin:0"><input type="checkbox" class="al-naf" value="seeding"><span>En seed</span></label>
              <label class="av-check" style="margin:0"><input type="checkbox" class="al-naf" value="class"><span>Rang</span></label>
            </div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:13px">
              <button class="av-btn save" type="button" id="al-types-save">Enregistrer</button>
              <span class="av-hint" id="al-types-msg"></span>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="av-btn ghost" type="button" id="al-test">Tester tous les canaux actifs</button>
          </div>
          <p class="av-hint" id="al-msg" style="margin:10px 0 0"></p>
        
          <div class="al-block">
            <label class="av-switch-row" style="cursor:default"><span>Modèle du message (commun à tous les canaux)</span></label>
            <div style="margin-top:10px">
              <p class="av-hint" style="margin:0 0 6px">Un seul modèle, utilisé pour l'e-mail, Telegram et ntfy. Clique une variable ou un émoji pour l'insérer au curseur. Laisser vide = message par défaut (selon l'événement).</p>
              <div class="av-hint" style="margin:2px 0 4px">Émojis : <span class="al-emobar" id="al-msg-emobar"></span></div>
              <div class="av-hint" style="margin:2px 0 6px">Variables (clic pour insérer) : <span class="al-varbar" id="al-msg-varbar"></span></div>
              <label style="display:block;font-size:.82em;opacity:.75;margin:6px 0 2px">Entête</label><textarea id="al-msg-hdr" spellcheck="false" style="width:100%;min-height:44px;font:12.5px ui-monospace,Menlo,Consolas,monospace;resize:vertical" placeholder="ex. 🔔 MALINOIS — alerte tracker"></textarea>
              <label style="display:block;font-size:.82em;opacity:.75;margin:6px 0 2px">Corps</label><textarea id="al-msg-tpl" spellcheck="false" style="width:100%;min-height:84px;font:12.5px ui-monospace,Menlo,Consolas,monospace;resize:vertical" placeholder="ex. {site} est {statut} — {stats}"></textarea>
              <label style="display:block;font-size:.82em;opacity:.75;margin:6px 0 2px">Bas de page</label><textarea id="al-msg-ftr" spellcheck="false" style="width:100%;min-height:44px;font:12.5px ui-monospace,Menlo,Consolas,monospace;resize:vertical" placeholder="ex. 🕓 {date} {heure}"></textarea>
              <div class="av-hint" style="margin:6px 0 2px">Aperçu :</div><pre id="al-msg-tpl-prev" style="white-space:pre-wrap;word-break:break-word;border:1px dashed;opacity:.8;border-radius:8px;padding:8px;margin:0;font:12.5px ui-monospace,Menlo,Consolas,monospace;min-height:18px"></pre>
              <div class="cfg-actions" style="margin-top:12px"><button class="av-btn save" type="button" id="al-msg-save">Enregistrer le modèle</button><span class="av-hint" id="al-msg-msg" style="margin-left:8px"></span></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>`);
  document.body.appendChild(sov);
  function SQ(s){return sov.querySelector(s);}
  bindAlerts();

  function setTab(tab){
    sov.querySelectorAll(".cfg-tab").forEach(function(x){ x.classList.toggle("active", x.getAttribute("data-tab")===tab); });
    sov.querySelectorAll(".cfg-sec").forEach(function(s){ s.classList.toggle("active", s.getAttribute("data-sec")===tab); });
    var rr=SQ("#se-result"); if(rr){ rr.className="av-result"; rr.textContent=""; }
    if(tab!=="logs"){ stopLive(); var lv=SQ("#lg-live"); if(lv) lv.checked=false; }
    if(tab==="logs") loadLogs();
  }
  function openSettings(){
    fetch("/settings").then(function(r){return r.json();}).then(function(j){
      var s = (j&&j.ok)?j.settings:settings;
      SQ("#se-name").value = s.name||""; SQ("#se-url").value = s.url||"";
      SQ("#se-accent").value = s.accent||"#e0892b";
      SQ("#se-dark").checked = !!s.dark; SQ("#se-css").value = s.css||"";
      var img=SQ("#se-favimg"); img.style.visibility = s.favicon?"visible":"hidden";
      var clogo=SQ("#cfg-logo"); if(false){ clogo.style.display="block"; clogo.src="/favicon.png?v="+Date.now(); } else clogo.style.display="none";
      if (s.favicon) img.src = "/favicon.png?v="+Date.now();
      var favdel=SQ("#se-favdel"); if(favdel) favdel.style.display = s.favicon?"inline-flex":"none";
      SQ("#se-result").className="av-result"; SQ("#se-favfile").value="";
      refreshSecurityUI();
      loadAlerts();
      setTab(mlCfgWant || "ml-vue"); mlCfgWant = null;   // v163 : écran demandé, sinon la vue d'ensemble
      sov.classList.add("open");   // v171 : la Configuration est une page, la page défile normalement
      mlCfgRender();
    }).catch(function(){ sov.classList.add("open"); });
  }
  function closeSettings(){ sov.classList.remove("open"); document.body.style.overflow=""; try{ stopLive(); var lv=SQ("#lg-live"); if(lv) lv.checked=false; applySettings(settings); }catch(e){} }
  function readFile(file){ return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(r.result);};r.onerror=rej;r.readAsDataURL(file);}); }

  SQ("#se-favfile").addEventListener("change", function(){
    var f=this.files&&this.files[0]; if(!f) return;
    readFile(f).then(function(d){ var img=SQ("#se-favimg"); img.src=d; img.style.visibility="visible"; });
  });
  bSettings.addEventListener("click", openSettings);
  SQ("#cfg-back").addEventListener("click", closeSettings);
  SQ("#se-accent").addEventListener("input", function(){ document.documentElement.style.setProperty("--ok", this.value, "important"); });
  sov.querySelectorAll(".cfg-tab").forEach(function(b){
    b.addEventListener("click", function(){ setTab(b.getAttribute("data-tab")); });
  });
  SQ("#se-save").addEventListener("click", function(){
    var btn=this; btn.disabled=true; btn.textContent="…";
    var payload={name:SQ("#se-name").value.trim(),url:SQ("#se-url").value.trim(),
      accent:SQ("#se-accent").value,dark:SQ("#se-dark").checked,
      css:SQ("#se-css").value};
    var f=SQ("#se-favfile").files&&SQ("#se-favfile").files[0];
    var chain = f ? readFile(f).then(function(d){return post("/favicon",{data:d});}) : Promise.resolve({ok:true});
    chain.then(function(){ return post("/settings", payload); }).then(function(j){
      btn.disabled=false; btn.textContent="Enregistrer";
      if (j&&j.ok){ applySettings(j.settings); if(f){ settings.favicon=true; var cl=SQ("#cfg-logo"); cl.style.display="block"; cl.src="/favicon.png?v="+Date.now(); var fd=SQ("#se-favdel"); if(fd) fd.style.display="inline-flex"; var fi=SQ("#se-favimg"); fi.style.visibility="visible"; fi.src="/favicon.png?v="+Date.now(); }
        SQ("#se-result").className="av-result show ok"; SQ("#se-result").textContent="Enregistré."; }
      else { SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent="Erreur : "+((j&&j.error)||"inconnue"); }
    }).catch(function(){ btn.disabled=false; btn.textContent="Enregistrer";
      SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent="Service injoignable."; });
  });
  SQ("#se-favdel").addEventListener("click", function(){
    var btn=this; btn.disabled=true;
    post("/favicon", {delete:true}).then(function(j){
      btn.disabled=false;
      if(j&&j.ok){
        settings.favicon=false; applySettings(settings);
        var im=SQ("#se-favimg"); im.style.visibility="hidden"; im.removeAttribute("src");
        var cl=SQ("#cfg-logo"); if(cl) cl.style.display="none";
        SQ("#se-favfile").value=""; btn.style.display="none";
        SQ("#se-result").className="av-result show ok"; SQ("#se-result").textContent="Logo supprimé.";
      } else { SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent="Erreur : "+((j&&j.error)||"inconnue"); }
    }).catch(function(){ btn.disabled=false; SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent="Service injoignable."; });
  });

  /* ---------- SECTIONS DE CONFIG (logs / icônes / stats) ---------- */
  function colorizeLog(text){
    return (text||"").split("\n").map(function(ln){
      var m=ln.match(/^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\s+(\S+)\s+([\s\S]*)$/);
      if(!m){ return '<span class="lg-dim">'+esc(ln)+'</span>'; }
      var ts=m[1], lvl=m[2], msg=m[3];
      var lvlCls="lg-info";
      if(/ECHEC|ERROR|ERREUR|KO|FAIL/i.test(lvl)) lvlCls="lg-err";
      else if(/WARN|ATTEN/i.test(lvl)) lvlCls="lg-warn";
      else if(/^OK$/i.test(lvl)) lvlCls="lg-ok";
      var msgCls="";
      if(/(echec|échec|erreur|error|invalide|introuvable|fail|refus|\bKO\b|N\/A)/i.test(msg)) msgCls="lg-err";
      else if(/(\bOK\b|reussie|réussie|succes|succès)/i.test(msg)) msgCls="lg-ok";
      var emsg=esc(msg).replace(/\[([^\]]+)\]/g,'<span class="lg-site">[$1]</span>');
      if(msgCls) emsg='<span class="'+msgCls+'">'+emsg+'</span>';
      return '<span class="lg-ts">'+esc(ts)+'</span> <span class="'+lvlCls+'">'+esc(lvl)+'</span> '+emsg;
    }).join("\n");
  }
  var lgBusy=false;
  function loadLogs(file){
    var out=SQ("#lg-out"); if(!out.innerHTML) out.textContent="Chargement…";
    // Ne pas réécrire le contenu pendant que l'utilisateur sélectionne du texte :
    // sinon le rafraîchissement (live) efface la sélection en cours.
    try{ var sel=window.getSelection(); if(sel && !sel.isCollapsed && sel.rangeCount && out.contains(sel.getRangeAt(0).commonAncestorContainer)){ return; } }catch(e){}
    if(lgBusy) return;   // évite d'empiler des requêtes /logs (sature les connexions)
    lgBusy=true;
    fetch("/logs"+(file?("?file="+encodeURIComponent(file)):"")).then(function(r){return r.json();}).then(function(j){
      lgBusy=false;
      if(!j||!j.ok){ out.textContent="(indisponible)"; return; }
      var sel=SQ("#lg-file");
      if(sel && !sel.dataset.filled && j.files && j.files.length){
        sel.innerHTML=j.files.map(function(f){return '<option'+(f===j.file?' selected':'')+'>'+esc(f)+'</option>';}).join("");
        sel.dataset.filled="1";
      }
      var atBottom = (out.scrollHeight - out.scrollTop - out.clientHeight) < 40;
      out.innerHTML = (j.log && j.log.trim()) ? colorizeLog(j.log) : '<span class="lg-dim">(journal vide)</span>';
      if(atBottom) out.scrollTop = out.scrollHeight;
    }).catch(function(){ lgBusy=false; out.textContent="(service injoignable)"; });
  }
  SQ("#lg-reload").addEventListener("click", function(){ loadLogs(SQ("#lg-file").value); });
  SQ("#lg-clear").addEventListener("click", function(){
    var file=SQ("#lg-file").value||"cron.log";
    if(!window.confirm("Vider le journal « "+file+" » ? Cette action est irréversible.")) return;
    var b=this, o=b.textContent; b.disabled=true; b.textContent="…";
    post("/logsclear",{file:file}).then(function(j){
      b.disabled=false; b.textContent=o;
      if(j&&j.ok){ loadLogs(file); } else { window.alert((j&&j.error)||"Vidage impossible."); }
    }).catch(function(){ b.disabled=false; b.textContent=o; window.alert("Service injoignable."); });
  });
  SQ("#lg-file").addEventListener("change", function(){ loadLogs(this.value); });
  var lgTimer=null;
  function stopLive(){ if(lgTimer){ clearInterval(lgTimer); lgTimer=null; } }
  function startLive(){ stopLive(); loadLogs(SQ("#lg-file").value); lgTimer=setInterval(function(){ loadLogs(SQ("#lg-file").value); }, 3000); }
  SQ("#lg-live").addEventListener("change", function(){ if(this.checked) startLive(); else stopLive(); });
  (function(){ var sel=SQ("#lg-theme"), out=SQ("#lg-out"); if(!sel||!out) return;
    function applyLogTheme(v){ out.className=out.className.replace(/\blt-\S+/g,"").replace(/\s+/g," ").trim(); if(v) out.classList.add(v); }
    var saved=""; try{ saved=localStorage.getItem("malinois_log_theme")||""; }catch(e){}
    sel.value=saved; applyLogTheme(saved);
    sel.addEventListener("change", function(){ try{ localStorage.setItem("malinois_log_theme", this.value); }catch(e){} applyLogTheme(this.value); });
  })();

  function siteDomain(s){
    var url=(s.url||"").toLowerCase(), best=null;
    TRACKERS.forEach(function(t){ if(t.d&&url.indexOf(t.d.toLowerCase())>=0){ if(!best||t.d.length>best.d.length) best=t; }});
    if(best) return best.d;
    try{ return new URL(/^https?:/.test(s.url)?s.url:("https://"+s.url)).hostname; }catch(e){ return ""; }
  }


  // v206 : « Lancer une collecte maintenant » (plus de bouton caché) ; suivi jusqu'à la fin, une seule à la fois
  var mlRunAllOn = false;
  function mlRunAll(){
    if(mlRunAllOn) return mlToast("Une collecte est déjà en cours");
    mlRunAllOn = true; mlToast("Collecte lancée : les données se mettront à jour à la fin");
    var fin = function(t){ mlRunAllOn = false; if(t) mlToast(t); refresh(true); if(typeof mlHistLoad==="function") mlHistLoad(true); };
    post("/refreshall", {}, 15000).then(function(j){
      if(j && j.ok===false) return fin("Collecte non lancée : "+(j.error || "refusée"));
      var n = 0, poll = function(){ fetch("/refreshstate", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(st){
        if(st && st.running && ++n < 300) return setTimeout(poll, 4000); fin(n >= 300 ? "La collecte continue : les données arriveront ensuite" : "Collecte terminée"); }).catch(function(){ if(++n < 300) setTimeout(poll, 8000); else fin(""); }); };
      setTimeout(poll, 3000);
    }).catch(function(){ fin("Service injoignable"); });
  }
  function refreshSecurityUI(){
    var configured=authState.configured, twofa=authState.twofa;
    SQ("#se-curblock").style.display = configured ? "block" : "none";
    if(SQ("#se-pwcodeblock")){ SQ("#se-pwcodeblock").style.display = configured && twofa ? "block" : "none"; SQ("#se-pwcode").value = ""; }   // v202
    SQ("#se-newlabel").textContent = configured ? "Nouveau mot de passe" : "Définir un mot de passe";
    SQ("#se-cur").value=""; SQ("#se-new").value=""; SQ("#se-new2").value="";
    SQ("#se-pwmeter").style.display="none"; SQ("#se-pwmatch").textContent="";
    SQ("#se-2fablock").style.display = configured ? "block" : "none";
    SQ("#se-2fasetup").style.display="none"; SQ("#se-2facode").value="";
    SQ("#se-2fastate").textContent = twofa ? "2FA activé." : "2FA désactivé.";
    SQ("#se-2fabtn").textContent = twofa ? "Désactiver le 2FA" : "Activer le 2FA";
    SQ("#se-2fabtn").className = "av-btn "+(twofa?"ghost":"save"); SQ("#se-2fabtn").style.padding="8px 14px";
    loadTLS();
  }
  var tlsState=null;
  function loadTLS(){
    fetch("/tls/status").then(function(r){return r.json();}).then(function(j){
      if(!j||!j.ok) return;
      tlsState=j;
      var _leb=SQ("#se-tls-certbot"); if(_leb) _leb.style.display = j.letsencrypt===false ? "none" : "";   // v232 : image Docker, pas de Let's Encrypt
      SQ("#se-tls-on").checked = !!j.enabled;
      SQ("#se-tls-on").disabled = !j.has_cert;
      SQ("#se-tls-state").textContent = j.enabled
        ? "HTTPS actif."
        : (j.has_cert ? "Certificat prêt — active le toggle pour passer en HTTPS."
                      : "Aucun certificat. Génère-en un en local, ou importe le tien.");
      if(j.cert){
        var c=j.cert;
        SQ("#se-tls-cert").innerHTML = "Certificat : <b>"+esc(c.cn||"?")+"</b>"
          + (c.self_signed?" (auto-signé)":" — émis par "+esc(c.issuer||"?"))
          + "<br>Noms couverts : "+esc((c.san||[]).join(", ")||"—")
          + "<br>Expire : "+esc(c.not_after||"?");
      } else { SQ("#se-tls-cert").innerHTML=""; }
    }).catch(function(){});
  }
  function tlsMsg(txt,ok){ var m=SQ("#se-tls-msg"); m.style.color=ok?"var(--good,#22c55e)":"var(--ko,#e0796f)"; m.textContent=txt; }
  SQ("#se-tls-on").addEventListener("change", function(){
    var on=this.checked, self=this; self.disabled=true; tlsMsg(on?"Activation HTTPS…":"Désactivation…", true);
    post(on?"/tls/enable":"/tls/disable",{}).then(function(j){
      self.disabled=false;
      if(j&&j.ok){
        if(on){ tlsMsg("HTTPS activé. Bascule vers https:// (certificat auto-signé : ton navigateur affichera un avertissement à accepter une fois).", true);
          setTimeout(function(){ location.href=location.href.replace(/^http:/,"https:"); }, 1600); }
        else { tlsMsg("HTTPS désactivé — retour en HTTP.", true);
          setTimeout(function(){ location.href=location.href.replace(/^https:/,"http:"); }, 1200); }
        loadTLS();
      } else { self.checked=!on; tlsMsg("Échec : "+((j&&j.error)||"inconnue"), false); }
    }).catch(function(){ self.disabled=false; self.checked=!on; tlsMsg("Service injoignable.", false); });
  });
  SQ("#se-tls-gen").addEventListener("click", function(){
    var bx=SQ("#se-tls-genbox"); var open=(bx.style.display==="none");
    bx.style.display = open ? "block" : "none";
    if(open){
      SQ("#se-tls-importbox").style.display="none"; SQ("#se-tls-certbotbox").style.display="none";
      var ip=(tlsState&&tlsState.ct_ip)||location.hostname;
      if(!SQ("#se-tls-cn").value) SQ("#se-tls-cn").value=ip;
      if(!SQ("#se-tls-san").value) SQ("#se-tls-san").value=ip;
    }
  });
  SQ("#se-tls-gen-go").addEventListener("click", function(){
    var b=this, o=b.textContent; b.disabled=true; b.textContent="Génération…";
    post("/tls/selfsigned",{
      cn: SQ("#se-tls-cn").value.trim(),
      san: SQ("#se-tls-san").value.trim(),
      org: SQ("#se-tls-org").value.trim(),
      country: SQ("#se-tls-country").value.trim(),
      days: parseInt(SQ("#se-tls-days").value,10)||825
    }).then(function(j){
      b.disabled=false; b.textContent=o;
      if(j&&j.ok){ tlsMsg("Certificat auto-signé généré. Active le toggle HTTPS.", true);
        SQ("#se-tls-genbox").style.display="none"; loadTLS(); }
      else tlsMsg("Échec : "+((j&&j.error)||"inconnue"), false);
    }).catch(function(){ b.disabled=false; b.textContent=o; tlsMsg("Service injoignable.", false); });
  });
  SQ("#se-tls-import").addEventListener("click", function(){
    var bx=SQ("#se-tls-importbox"); var open=(bx.style.display==="none");
    bx.style.display = open ? "block" : "none";
    if(open){ SQ("#se-tls-genbox").style.display="none"; SQ("#se-tls-certbotbox").style.display="none"; }
  });
  SQ("#se-tls-import-save").addEventListener("click", function(){
    var b=this, o=b.textContent; b.disabled=true; b.textContent="Vérification…";
    post("/tls/import",{cert:SQ("#se-tls-cert-in").value, key:SQ("#se-tls-key-in").value}).then(function(j){
      b.disabled=false; b.textContent=o;
      if(j&&j.ok){ tlsMsg("Certificat importé et validé. Active le toggle HTTPS.", true);
        SQ("#se-tls-importbox").style.display="none"; SQ("#se-tls-cert-in").value=""; SQ("#se-tls-key-in").value=""; loadTLS(); }
      else tlsMsg("Échec : "+((j&&j.error)||"inconnue"), false);
    }).catch(function(){ b.disabled=false; b.textContent=o; tlsMsg("Service injoignable.", false); });
  });
  SQ("#se-tls-certbot").addEventListener("click", function(){
    var bx=SQ("#se-tls-certbotbox"); var open=(bx.style.display==="none");
    bx.style.display = open ? "block" : "none";
    if(open){ SQ("#se-tls-genbox").style.display="none"; SQ("#se-tls-importbox").style.display="none"; }
  });
  SQ("#se-tls-certbot-go").addEventListener("click", function(){
    var b=this, o=b.textContent; b.disabled=true; b.textContent="Demande en cours… (peut prendre ~30 s)";
    tlsMsg("Demande Let's Encrypt en cours…", true);
    post("/tls/certbot",{domain:SQ("#se-tls-domain").value.trim(), email:SQ("#se-tls-email").value.trim(), staging:SQ("#se-tls-staging").checked}).then(function(j){
      b.disabled=false; b.textContent=o;
      if(j&&j.ok){
        tlsMsg("Certificat Let's Encrypt obtenu et HTTPS activé pour "+(j.domain||"")+". Renouvellement automatique en place. Bascule vers https://…", true);
        SQ("#se-tls-certbotbox").style.display="none"; loadTLS();
        if(j.domain){ setTimeout(function(){ location.href="https://"+j.domain+"/"; }, 1800); }
      } else tlsMsg("Échec : "+((j&&j.error)||"inconnue"), false);
    }).catch(function(){ b.disabled=false; b.textContent=o; tlsMsg("Service injoignable (ou délai dépassé).", false); });
  });
  function pwStrength(p){
    var s=0;
    if(p.length>=8) s++;
    if(p.length>=12) s++;
    if(/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
    if(/[0-9]/.test(p)) s++;
    if(/[^A-Za-z0-9]/.test(p)) s++;
    var L=[{l:"Très faible",c:"#e0796f",p:15},{l:"Très faible",c:"#e0796f",p:22},
           {l:"Faible",c:"#e0a13f",p:42},{l:"Moyen",c:"#d8c23a",p:66},
           {l:"Bon",c:"#7bc46c",p:85},{l:"Fort",c:"#2d9d4f",p:100}][Math.min(s,5)];
    return {score:s,label:L.l,color:L.c,pct:L.p};
  }
  function updatePwMeter(){
    var p=SQ("#se-new").value, m=SQ("#se-pwmeter");
    if(!p){ m.style.display="none"; updatePwMatch(); return; }
    m.style.display="block";
    var st=pwStrength(p);
    SQ("#se-pwbar").style.width=st.pct+"%"; SQ("#se-pwbar").style.background=st.color;
    SQ("#se-pwlabel").textContent="Robustesse : "+st.label+(p.length<8?" — min. 8 caractères":"");
    SQ("#se-pwlabel").style.color=st.color;
    updatePwMatch();
  }
  function updatePwMatch(){
    var p=SQ("#se-new").value, c=SQ("#se-new2").value, el=SQ("#se-pwmatch");
    if(!c){ el.textContent=""; return; }
    if(p===c){ el.textContent="✓ Les mots de passe correspondent"; el.style.color="var(--good,#22c55e)"; }
    else { el.textContent="✗ Les mots de passe ne correspondent pas"; el.style.color="var(--ko,#e0796f)"; }
  }
  SQ("#se-new").addEventListener("input", updatePwMeter);
  SQ("#se-new2").addEventListener("input", updatePwMatch);
  SQ("#se-pwbtn").addEventListener("click", function(){
    var btn=this, np=SQ("#se-new").value, cp=SQ("#se-new2").value;
    function ko(t){ SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent=t; }
    if(np.length<8){ ko("Mot de passe trop court (min. 8 caractères)."); return; }
    if(pwStrength(np).score<3){ ko("Mot de passe trop faible — mélange majuscules, minuscules, chiffres et symboles, ou allonge-le."); return; }
    if(np!==cp){ ko("Les deux mots de passe ne correspondent pas."); return; }
    btn.disabled=true;
    post("/auth/password",{current:SQ("#se-cur").value,new:np,code:(SQ("#se-pwcode")||{}).value||""}).then(function(j){
      btn.disabled=false;
      if(j.ok){ authState.configured=true; updateAuthBtn(); refreshSecurityUI();
        SQ("#se-result").className="av-result show ok"; SQ("#se-result").textContent="Mot de passe enregistré."; }
      else ko("Erreur : "+(j.error||""));
    }).catch(function(){ btn.disabled=false; ko("Service injoignable."); });
  });
  SQ("#se-2fabtn").addEventListener("click", function(){
    var btn=this;
    if(authState.twofa){ // désactiver : v201, le code actuel est exigé
      var cin = SQ("#se-2faoff");
      if(!cin){
        btn.insertAdjacentHTML("beforebegin", '<label class="ml-lab" for="se-2faoff" id="se-2faofflab">Code actuel de ton application (6 chiffres)</label><input class="ml-inp" id="se-2faoff" inputmode="numeric" autocomplete="one-time-code" maxlength="8" style="max-width:220px">');
        btn.textContent = "Confirmer la désactivation"; SQ("#se-2faoff").focus(); return;
      }
      btn.disabled=true;
      post("/auth/2fa/disable",{code:cin.value.trim()}).then(function(j){ btn.disabled=false;
        if(j.ok){ authState.twofa=false; cin.remove(); var l=SQ("#se-2faofflab"); if(l) l.remove(); refreshSecurityUI(); mlToast("Double authentification désactivée"); }
        else { mlToast(j.error || "Refusé"); cin.select(); } }).catch(function(){ btn.disabled=false; mlToast("Service injoignable"); });
      return;
    }
    if(SQ("#se-2fasetup").style.display==="none"){ // lancer la config
      // v227 : activer la 2FA demande le mot de passe de Malinois (une session seule ne suffit pas)
      var pin = SQ("#se-2fapw");
      if(!pin && authState.configured!==false){
        btn.insertAdjacentHTML("beforebegin", '<label class="ml-lab" for="se-2fapw" id="se-2fapwlab">Mot de passe de Malinois</label><input class="ml-inp" id="se-2fapw" type="password" autocomplete="current-password" style="max-width:320px">');
        btn.textContent = "Continuer"; SQ("#se-2fapw").focus(); return;
      }
      btn.disabled=true;
      post("/auth/2fa/init",{current:pin ? pin.value : ""}).then(function(j){ btn.disabled=false;
        if(j.ok){ if(pin){ pin.remove(); var pl = SQ("#se-2fapwlab"); if(pl) pl.remove(); } SQ("#se-2fasecret").value=j.secret; SQ("#se-2fasetup").style.display="block"; btn.textContent="Confirmer le code"; SQ("#se-2facode").focus(); }
        else { SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent="Erreur : "+(j.error||""); if(pin) pin.select(); }
      }).catch(function(){ btn.disabled=false; });
    } else { // confirmer le code
      btn.disabled=true;
      post("/auth/2fa/enable",{code:SQ("#se-2facode").value}).then(function(j){ btn.disabled=false;
        if(j.ok){ authState.twofa=true; refreshSecurityUI(); SQ("#se-result").className="av-result show ok"; SQ("#se-result").textContent="2FA activé."; }
        else { SQ("#se-result").className="av-result show ko"; SQ("#se-result").textContent="Erreur : "+(j.error||""); }
      }).catch(function(){ btn.disabled=false; });
    }
  });

  /* ---------- MODALE AJOUT / ÉDITION ---------- */
  var ov = el(`
  <div class="av-overlay"><div class="av-modal" role="dialog" aria-modal="true">
    <div class="av-head"><h2 id="av-title">Ajouter un site</h2><button class="av-x" type="button" aria-label="Fermer">×</button></div>
    <div class="av-body">
      <div class="av-field"><label id="av-namelabel">Tracker <span style="color:#6b7383">— tape le nom (ex. The Old School)</span></label>
        <input id="av-name" type="text" placeholder="The Old School…" autocomplete="off">
        <div class="av-ac" id="av-ac"></div></div>
      <p class="av-hint" id="av-manualrow" style="margin:-6px 0 4px">Pas dans la liste ? <a id="av-manual" href="#" style="color:#74d0d6">Configuration manuelle →</a></p>

      <div id="av-config" style="display:none">
        <div id="av-summary" class="av-summary" style="display:none"></div>
        <!-- v154 : choix EXPLICITE de la méthode d'authentification. Remplace l'ancien lien de
             bascule « se connecter par cookies → », qui n'affichait pas l'état courant et laissait
             croire à un mode hybride. Les deux modes sont exclusifs : cf. buildSite(). -->
        <div class="av-field" id="av-authpick">
          <label>Méthode d'authentification</label>
          <div class="av-authseg" role="radiogroup" aria-label="Méthode d'authentification">
            <label class="av-authopt" id="av-authopt-user"><input type="radio" name="av-authmode" id="av-auth-user" value="user"><span><b>🔑 Identifiants (POST)</b><small>Le bot se connecte seul, par formulaire ou API.</small></span></label>
            <label class="av-authopt" id="av-authopt-cookie"><input type="radio" name="av-authmode" id="av-auth-cookie" value="cookie"><span><b>🍪 Cookies de session</b><small>Réutilise une session ouverte à la main dans le navigateur (captcha, Cloudflare, 2FA bloquants).</small></span></label>
          </div>
          <p class="av-hint" id="av-authhint" style="margin:7px 0 0"></p>
        </div>
        <div class="av-row">
          <div class="av-field" id="av-userfield"><label id="av-userlabel">Identifiant</label><input id="av-user" type="text" autocomplete="off"></div>
          <div class="av-field"><label id="av-passlabel">Mot de passe</label><input id="av-pass" type="password" autocomplete="new-password"></div>
        </div>
        <div id="av-cookieblock" style="display:none">
          <div id="av-ckinfo" style="display:none;margin:0 0 12px;padding:10px 12px;border-radius:8px;border:1px solid #2c3646;background:#1a2130;font-size:12.5px;line-height:1.5">
            <b style="color:#e0892b">Authentification par cookies de session</b>
            <div id="av-ckdate" style="color:#8b93a3;margin-top:3px"></div>
            <div id="av-ckexp" style="display:none;margin-top:8px;padding-top:8px;border-top:1px solid #2c3646;color:#e2b05a"></div>
          </div>
          <div class="av-field"><label>Cookies de session</label><textarea id="av-cookies" rows="5" spellcheck="false" autocomplete="off" style="width:100%;box-sizing:border-box;font-family:ui-monospace,monospace;font-size:12.5px;white-space:pre" placeholder="Colle ici le bloc copié depuis F12 — une ligne par cookie, tel quel :&#10;__ygg_sess&#9;&quot;.eJwVyDEOwjAMBdC7…&quot;&#10;cf_clearance&#9;&quot;sdrGQ4jHlVO.zcpC3n…&quot;&#10;remember_token&#9;&quot;28720|384d3aaefcfb…&quot;"></textarea>
          <p class="av-hint" style="margin:6px 0 0">Colle le bloc <b>tel quel</b> depuis <code>F12 → Réseau → Cookies de la requête</code> (ou <code>Stockage → Cookies</code>) : guillemets, tabulations, colonnes en trop et <b>JSON « Copier tout »</b> sont gérés automatiquement. ⚠️ Le JSON de l'onglet Réseau <b>tronque parfois les valeurs longues</b> (un <code>cf_clearance</code> fait plusieurs centaines de caractères) : en cas de valeur coupée, relève-la depuis <code>Stockage → Cookies</code>, qui donne toujours la valeur complète. Connecte-toi en cochant <b>« Se souvenir de moi »</b> <i>avant</i> de relever les cookies, et n'oublie pas le cookie persistant (souvent <code>remember_*</code> ou <code>remember_web_*</code>) : sans lui, la session expire en quelques heures et les stats repassent en N/A.</p></div>
          <div class="av-field"><label>User-Agent (celui du navigateur d'où viennent les cookies)</label><input id="av-ua" type="text" autocomplete="off" placeholder="Mozilla/5.0 ..."></div>
        </div>
        <div class="av-field" id="av-2farow" style="display:none"><label>Secret 2FA (base32)</label><input id="av-totp" type="text" placeholder="SECRET_BASE32 de ton app d'authentification" autocomplete="off"><p class="av-hint">Ce tracker demande un code 2FA. Colle ici le <b>secret</b> (la clé base32 affichée à l'activation du 2FA, ex. <code>JBSWY3DP…</code>) — pas un code à 6 chiffres : le bot tournant en continu, il génère lui-même le code à chaque visite.</p></div>
        <details class="av-adv" id="av-adv"><summary id="av-advsum">Configuration du tracker (modifier)</summary>
          <div class="av-field"><label>Domaine (sans https://)</label><input id="av-domain" type="text" placeholder="theoldschool.cc" autocomplete="off"></div>
          <div class="av-row">
            <div class="av-field"><label>Plateforme</label>
              <select id="av-platform">
                <option value="form">Form classique (POST)</option>
                <option value="unit3d">UNIT3D / Laravel</option>
                <option value="gazelle">Gazelle</option>
                <option value="aspnet">ASP.NET</option>
                <option value="xenforo">XenForo</option>
                <option value="symfony">Symfony</option>
                <option value="apijson">API JSON</option>
              </select></div>
            <div class="av-field"><label>Vérifier la connexion via</label>
              <select id="av-vmode"><option value="auto">Détection automatique</option><option value="kw">Mot-clé dans la page (HTML)</option><option value="url">Texte dans l'URL après login</option></select></div>
          </div>
          <div class="av-field"><label id="av-verifylabel">Mot-clé de succès</label><input id="av-verify" type="text" placeholder="(défaut : ton pseudo)" autocomplete="off"><p class="av-hint" id="av-verifyhint"></p></div>
          <div class="av-field"><label>Chemin de login</label><input id="av-path" type="text" placeholder="/login"></div>
          <div class="av-field"><label>Stats (JSON de regex appliquées au HTML connecté)</label><textarea id="av-stats" placeholder='{ "ratio": "Ratio:\\\\s*([\\\\d.]+)" }'></textarea><p class="av-hint" id="av-statshint">Laisse vide si tu ne veux pas de stats. Pré-rempli pour un tracker connu.</p></div>
          <div class="av-checks">
            <label class="av-check" id="av-curlrow"><input type="checkbox" id="av-curl"><span>Cloudflare léger (curl_cffi)<small>empreinte TLS Firefox</small></span></label>
            <label class="av-check"><input type="checkbox" id="av-pw"><span>Captcha invisible (Playwright)<small>Firefox headless</small></span></label>
            <label class="av-check"><input type="checkbox" id="av-cf"><span>Challenge Cloudflare (Byparr)<small>conteneur Byparr requis</small></span></label>
            <p class="av-hint av-excl" id="av-curlnote">Les deux méthodes sont exclusives : avec Byparr, l'identité complète (User-Agent <em>et</em> cf_clearance) vient du solveur. Une empreinte TLS imposée à côté ne ferait que la contredire.</p>
          </div>
        </details>
      </div>
    </div>
    <div class="av-result" id="av-result"></div>
    <div class="av-foot"><button class="av-btn ghost" type="button" id="av-cancel">Annuler</button><button class="av-btn test" type="button" id="av-primary">Tester</button></div>
  </div></div>`);
  document.body.appendChild(ov);

  var cf = el(`
  <div class="av-overlay"><div class="av-modal small" role="dialog" aria-modal="true">
    <div class="av-head"><h2 id="av-cf-title">Confirmer</h2><button class="av-x" type="button" aria-label="Fermer">×</button></div>
    <div class="av-body"><p class="av-msg" id="av-cf-msg" style="margin:4px 0"></p></div>
    <div class="av-foot"><button class="av-btn ghost" type="button" id="av-cf-no">Annuler</button><button class="av-btn danger" type="button" id="av-cf-yes">Confirmer</button></div>
  </div></div>`);
  document.body.appendChild(cf);

  // modale d'inspection : montre le contenu brut (HTML/JSON) que le bot reçoit
  var iov = el(`
  <div class="av-overlay"><div class="av-modal" role="dialog" aria-modal="true" style="max-width:900px;width:92%">
    <div class="av-head"><h2 id="av-iov-title">Inspecter</h2><button class="av-x" type="button" aria-label="Fermer">×</button></div>
    <div class="av-body">
      <p class="av-hint" id="av-iov-info" style="margin:0 0 8px">Ceci est exactement ce que le bot reçoit de la page de stats.</p>
      <div style="margin:0 0 10px"><button class="av-btn go" type="button" id="av-iov-run">▶ Lancer l'inspection</button></div>
      <pre id="av-iov-pre" style="max-height:42vh;overflow:auto;white-space:pre-wrap;word-break:break-word;background:rgba(130,130,130,.08);border:1px solid var(--border);border-radius:8px;padding:10px;font-size:12px;margin:0">…</pre>
      <div style="margin-top:12px;display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <label class="av-hint" style="display:block;margin-bottom:4px">Autre page <span style="opacity:.7" id="av-iov-extra-hint">(aide aux regex — les stats sont lues sur l'accueil)</span></label>
          <input id="av-iov-extra" type="text" spellcheck="false" placeholder="/mystats.php  ou  https://site.tld/stats" style="width:100%;box-sizing:border-box;background:rgba(130,130,130,.08);border:1px solid var(--border);border-radius:8px;padding:9px 10px;font:13px ui-monospace,SFMono-Regular,Menlo,monospace;color:inherit">
        </div>
        <button class="av-btn ghost" type="button" id="av-iov-reinspect">Inspecter cette page</button>
      </div>
      <!-- v148 : la page inspectée peut devenir la SOURCE des stats (extra_url), pas seulement
           un dump d'aide aux regex. Cas d'usage : KaraGarga, stats sur userdetails.php. -->
      <label id="av-iov-extra-userow" class="av-hint" style="display:flex;align-items:center;gap:7px;margin-top:9px;cursor:pointer">
        <input type="checkbox" id="av-iov-extra-use" style="margin:0">
        <span>Lire les stats sur cette page <span style="opacity:.7">(au lieu de l'accueil) — pour les trackers dont le profil porte les stats</span></span>
      </label>
      <div style="margin-top:14px" id="av-iov-asstwrap">
        <button class="av-btn ghost" type="button" id="av-iov-asst-toggle">🧩 Assistant regex — générer depuis la page</button>
        <div id="av-iov-asst" style="display:none;margin-top:10px;border:1px solid var(--border);border-radius:8px;padding:12px">
          <p class="av-hint" style="margin:0 0 10px">Pour chaque info, indique le <b>texte qui précède la valeur</b> dans le HTML ci-dessus (ex. « Ratio », « Up : », « Bonus », « Class »). Clique <b>Générer</b> : la regex est créée et ajoutée au JSON. Tu peux ensuite Enregistrer &amp; réactualiser pour tester.</p>
          <div class="av-asst-grid"></div>
        </div>
      </div>
      <div style="margin-top:16px">
        <label class="av-hint" id="av-iov-json-label" style="display:block;margin-bottom:6px">Regex de stats (modifiable) — édite, enregistre, et le site est revisité avec tes nouvelles regex :</label>
        <textarea id="av-iov-json" spellcheck="false" style="width:100%;box-sizing:border-box;min-height:150px;background:rgba(130,130,130,.08);border:1px solid var(--border);border-radius:8px;padding:10px;font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:inherit;resize:vertical"></textarea>
        <div id="av-iov-msg" class="av-hint" style="margin-top:6px"></div>
      </div>
    </div>
    <div class="av-foot"><button class="av-btn ghost" type="button" id="av-iov-default">↩ Regex par défaut</button><button class="av-btn ghost" type="button" id="av-iov-restore">↩ Restaurer la sauvegarde</button><button class="av-btn ghost" type="button" id="av-iov-copy">Copier le HTML</button><button class="av-btn ghost" type="button" id="av-iov-cancel">Annuler</button><button class="av-btn save" type="button" id="av-iov-save">Enregistrer &amp; fermer</button><button class="av-btn go" type="button" id="av-iov-close">Fermer</button></div>
  </div></div>`);
  document.body.appendChild(iov);
  // Helpers de l'inspecteur — au NIVEAU MODULE pour être accessibles à la fois par
  // l'assistant (dans l'IIFE) et par le bouton « Enregistrer » (hors IIFE).
  function iovExtra(){ return (iov.querySelector("#av-iov-extra").value||"").trim(); }
  function iovUseExtra(){ var c=iov.querySelector("#av-iov-extra-use"); return !!(c && c.checked && iovExtra()); }
  function iovStatsPayload(slug, obj){
    // v148 : la page inspectée peut devenir la source réelle des stats.
    //  - case cochée + URL renseignée -> extra_url + regex dans extra_stats (le backend
    //    vide alors "stats" lui-même : les stats ne sont plus lues sur l'accueil) ;
    //  - sinon -> comportement historique : stats sur l'accueil, extra_url purgé (""),
    //    ce qui évite les 404 en visite pour les trackers dont l'accueil porte les stats.
    var k=iov.dataset.statskind||"stats";
    // stats_json (trackers apijson : TR4KER, C411…) : les « stats » sont des chemins dans
    // du JSON, pas des regex HTML. La branche extra_url du backend purge stats_json —
    // l'y envoyer DÉTRUIRAIT la config. On ne bascule donc jamais ce type sur extra_url.
    if(k==="stats_json"){ var pj={slug:slug, extra_url:""}; pj.stats_json=obj; return pj; }
    if(iovUseExtra()) return {slug:slug, extra_url:iovExtra(), extra_stats:obj};
    if(k==="extra_stats") k="stats";
    var p={slug:slug, extra_url:""}; p[k]=obj; return p;
  }
  // Le libellé doit refléter la page RÉELLEMENT utilisée pour les stats, jamais une
  // affirmation figée « toujours l'accueil » (c'était trompeur pour KaraGarga).
  function iovSyncExtraLabel(){
    var h=iov.querySelector("#av-iov-extra-hint"), row=iov.querySelector("#av-iov-extra-userow");
    var isJson=(iov.dataset.statskind==="stats_json");
    if(row) row.style.display=isJson?"none":"flex";
    if(!h) return;
    if(isJson) h.textContent="(stats lues dans le JSON de l'API — sans rapport avec cette page)";
    else if(iovUseExtra()) h.textContent="(les stats sont lues sur CETTE page)";
    else h.textContent="(aide aux regex — les stats sont lues sur l'accueil)";
  }
  var asstFill=null, asstRetest=null;
  // v146 : adapte l'inspecteur selon le type de stats du site.
  //  - stats_json (trackers apijson : C411, TR4KER, Torr9…) : les stats sont des CHEMINS
  //    pointes dans du JSON (ex. "user.uploaded"), pas des regex HTML. L'assistant regex et
  //    l'inspection de page n'ont aucun sens -> on les masque, et on change le libelle pour
  //    lever l'ambiguite (c'est ce qui poussait a coller des regex qui cassaient stats_json).
  function iovApplyMode(){
    var isJson = (iov.dataset.statskind==="stats_json");
    var asst=iov.querySelector("#av-iov-asstwrap"); if(asst) asst.style.display=isJson?"none":"";
    var lbl=iov.querySelector("#av-iov-json-label");
    if(lbl) lbl.innerHTML = isJson
      ? "Champs JSON (chemins pointés — ex. <code>user.uploaded</code>) — édite, enregistre, le site est revisité :"
      : "Regex de stats (modifiable) — édite, enregistre, et le site est revisité avec tes nouvelles regex :";
    var toggle=iov.querySelector("#av-iov-asst-toggle");
    if(toggle && isJson){ var box=iov.querySelector("#av-iov-asst"); if(box) box.style.display="none"; }
    iovSyncExtraLabel();
  }
  (function(){
    var FIELDS=[["upload","Upload","size"],["download","Download","size"],["ratio","Ratio","ratio"],
                ["bonus","Bonus / Points","num"],["rang","Rang / Classe","text"],["seeding","En seed","num"],
                ["autres","Autres","text"]];
    var grid=iov.querySelector(".av-asst-grid"); var valEls={};
    FIELDS.forEach(function(f){
      var lab=document.createElement("label"); lab.textContent=f[1];
      var val=document.createElement("span"); val.className="av-asst-val"; val.textContent="—"; valEls[f[0]]=val;
      var inp=document.createElement("input"); inp.type="text"; inp.placeholder="texte avant la valeur"; inp.dataset.fld=f[0]; inp.dataset.kind=f[2];
      var b=document.createElement("button"); b.type="button"; b.className="av-btn go"; b.textContent="Générer";
      b.addEventListener("click", function(){ genInto(f[0], f[2], inp.value.trim(), b); });
      grid.appendChild(lab); grid.appendChild(val); grid.appendChild(inp); grid.appendChild(b);
    });
    function setBadge(k, v, tested){
      var el=valEls[k]; if(!el) return;
      if(v===undefined){ el.textContent="…"; el.classList.remove("has"); el.title="Inspecte d'abord la page (le HTML doit être affiché ci-dessus)"; return; }
      if(v!=null && (""+v).trim()!=="" && v!=="N/A"){ el.textContent=(""+v).trim(); el.classList.add("has"); el.title=tested?"Valeur extraite par cette regex sur la page inspectée":"Valeur déjà extraite par le bot"; }
      else { el.textContent=tested?"N/A":"—"; el.classList.remove("has"); el.title=tested?"Cette regex n'a rien trouvé sur la page inspectée":"Aucune valeur — utilise l'assistant"; }
    }
    asstFill=function(vals){
      Object.keys(valEls).forEach(function(k){ setBadge(k, vals?vals[k]:null, false); });
    };
    function dumpReady(){ var t=(iov.querySelector("#av-iov-pre").textContent||""); return t.length>50 && !/^Visite en cours/.test(t) && !/^Erreur/.test(t); }
    function testRx(rxStr){
      if(!dumpReady()) return undefined;                 // dump pas encore chargé
      var html=iov.querySelector("#av-iov-pre").textContent||"";
      try{ var m=new RegExp(rxStr).exec(html); if(!m) return null; var v=(m[1]!=null?m[1]:m[0]); return (""+v).replace(/\s+/g," ").trim(); }
      catch(e){ return null; }
    }
    // Recalcule les badges en appliquant les regex du JSON à la page dumpée.
    asstRetest=function(){
      if(!dumpReady()) return;
      var cur; try{ cur=JSON.parse(iov.querySelector("#av-iov-json").value||"{}"); }catch(e){ return; }
      if(typeof cur!=="object"||Array.isArray(cur)) return;
      ["upload","download","ratio","bonus","seeding"].forEach(function(k){ if(cur[k]!=null) setBadge(k, testRx(cur[k]), true); });
      var rk=(cur.rang!=null)?cur.rang:cur["class"]; if(rk!=null) setBadge("rang", testRx(rk), true);
    };
    iov.querySelector("#av-iov-asst-toggle").addEventListener("click", function(){
      var p=iov.querySelector("#av-iov-asst"); p.style.display = p.style.display==="none" ? "block" : "none";
    });
    // Bouton « Inspecter cette page » : recapture le dump sur l'URL saisie.
    function runInspect(b, payload){
      var slug=iov.dataset.slug||"", myGen=++iovGen;
      b.disabled=true; var o=b.innerHTML; b.innerHTML='<span class="av-spin"></span>';
      iov.querySelector("#av-iov-pre").textContent = "Visite en cours… (connexion + page de stats, ~10-30 s)";
      payload.slug=slug;
      inspectPost(payload, 3, function(){ return myGen===iovGen; }).then(function(j){
        b.disabled=false; b.innerHTML=o;
        if(myGen!==iovGen) return;   // modale fermée ou relancée -> réponse périmée
        if(j && j.ok){ iov.querySelector("#av-iov-pre").textContent = j.content + (j.truncated?"\n\n… (tronqué à 200 000 caractères)":""); if(asstRetest) asstRetest(); }
        else { iov.querySelector("#av-iov-pre").textContent = (j && j.error) ? j.error : "Aucun contenu capturé."; }
      }).catch(function(){ b.disabled=false; b.innerHTML=o; if(myGen!==iovGen) return; iov.querySelector("#av-iov-pre").textContent="Erreur réseau pendant l'inspection."; });
    }
    iov.querySelector("#av-iov-run").addEventListener("click", function(){ runInspect(this, {}); });
    iov.querySelector("#av-iov-reinspect").addEventListener("click", function(){ runInspect(this, {extra_url:iovExtra()}); });
    // v148 : le libellé suit l'état réel (case cochée / URL saisie).
    iov.querySelector("#av-iov-extra-use").addEventListener("change", iovSyncExtraLabel);
    iov.querySelector("#av-iov-extra").addEventListener("input", iovSyncExtraLabel);
    function genRegex(kind, anchor){
      var a=anchor.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s+/g,"\\s*");
      if(kind==="size")  return a+"[\\s\\S]{0,80}?(\\d[\\d\\s.,]*\\s*(?:[KMGTPE](?:i?B|io|o)|B|o))";
      if(kind==="ratio") return a+"[\\s\\S]{0,80}?(\\d[\\d.,]*)";
      if(kind==="num")   return a+"[\\s\\S]{0,80}?(\\d[\\d\\s.,]*\\d|\\d)";
      if(kind==="text")  return a+"[\\s\\S]{0,80}?>\\s*([^<]+?)\\s*<";
      return a+"[\\s\\S]{0,80}?(\\S+)";
    }
    function genInto(fld, kind, anchor, btn){
      if(iov.dataset.ready!=="1"){ btn.textContent="⏳ patiente"; setTimeout(function(){btn.textContent="Générer";},1300); return; }
      if(!anchor){ btn.textContent="↑ texte ?"; setTimeout(function(){btn.textContent="Générer";},1200); return; }
      var ta=iov.querySelector("#av-iov-json"), cur={};
      try{ cur=JSON.parse(ta.value||"{}"); if(typeof cur!=="object"||Array.isArray(cur)) cur={}; }catch(e){ cur={}; }
      cur[fld]=genRegex(kind, anchor);
      ta.value=JSON.stringify(cur,null,2);
      // Teste la regex sur le HTML dumpé et affiche la valeur (ou N/A) dans le badge.
      var res=testRx(cur[fld]); setBadge(fld, res, true);
      // L'insertion est LOCALE ; clique « Enregistrer & fermer » pour l'appliquer au bot.
      var msg=iov.querySelector("#av-iov-msg");
      if(msg){
        if(res===undefined){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="⚠ Inspecte d'abord la page (le HTML doit s'afficher ci-dessus) pour vérifier la regex."; }
        else if(res===null){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="Regex « "+fld+" » ajoutée, mais elle ne trouve RIEN sur la page (N/A). Ajuste le texte avant la valeur."; }
        else { msg.style.color="var(--good,#22c55e)"; msg.textContent="✓ « "+fld+" » = "+res+" — clique « Enregistrer & fermer » pour l'appliquer."; }
      }
      btn.textContent="✓"; setTimeout(function(){ btn.textContent="Générer"; },1200);
    }
  })();
  var iovGen=0;
  function closeInspect(){ iovGen++; iov.classList.remove("open"); }
  iov.querySelector(".av-x").addEventListener("click", closeInspect);
  iov.querySelector("#av-iov-close").addEventListener("click", closeInspect);
  iov.querySelector("#av-iov-cancel").addEventListener("click", closeInspect);
  iov.addEventListener("click", function(e){ if(e.target===iov) closeInspect(); });
  function copyText(txt, btn, okLabel, baseLabel){
    function done(ok){ btn.textContent = ok?okLabel:"Échec copie"; setTimeout(function(){ btn.textContent=baseLabel; }, 1500); }
    if(navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(txt).then(function(){done(true);},function(){fallback();});
    } else { fallback(); }
    function fallback(){
      try{ var ta=document.createElement("textarea"); ta.value=txt;
        ta.style.position="fixed"; ta.style.top="-1000px"; ta.setAttribute("readonly","");
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
        var ok=document.execCommand("copy"); document.body.removeChild(ta); done(ok);
      }catch(e){ done(false); }
    }
  }
  iov.querySelector("#av-iov-copy").addEventListener("click", function(){
    copyText(iov.querySelector("#av-iov-pre").textContent||"", this, "Copié ✓", "Copier le HTML");
  });
  // « Regex par défaut » : recharge les regex d'usine du tracker (base intégrée),
  // pour revenir à une config par défaut si on a cassé les regex. À enregistrer ensuite.
  iov.querySelector("#av-iov-default").addEventListener("click", function(){
    var msg=iov.querySelector("#av-iov-msg");
    if(iov.dataset.ready!=="1"){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="Patiente : la config du site n'est pas encore chargée."; return; }
    var hay=iov.dataset.dom||"", t=null, best=-1;
    for(var i=0;i<TRACKERS.length;i++){ var d=(TRACKERS[i].d||"").toLowerCase(); if(d && hay.indexOf(d)>=0 && d.length>best){ t=TRACKERS[i]; best=d.length; } }
    if(!t){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="Aucun tracker par défaut reconnu pour ce site (ajouté manuellement ?)."; return; }
    var def=null, kind="stats";
    if(t.s && Object.keys(t.s).length){ def=t.s; kind="stats"; }
    else if(t.sj && Object.keys(t.sj).length){ def=t.sj; kind="stats_json"; }
    else if(t.xf && t.xf.s && Object.keys(t.xf.s).length){ def=t.xf.s; kind="stats"; }
    if(!def){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="« "+(t.n||t.d)+" » n'a pas de regex par défaut intégrées."; return; }
    if(!window.confirm("Remplacer les regex actuelles par celles par défaut de « "+(t.n||t.d)+" » ?\n(rien n'est appliqué tant que tu n'as pas cliqué « Enregistrer & fermer »)")) return;
    iov.querySelector("#av-iov-json").value = JSON.stringify(def, null, 2);
    iov.dataset.statskind=kind;
    iovApplyMode();
    if(asstRetest) asstRetest();
    msg.style.color="var(--good,#22c55e)"; msg.textContent="↩ Regex par défaut de « "+(t.n||t.d)+" » chargées — clique « Enregistrer & fermer » pour appliquer.";
  });
  // « Restaurer la sauvegarde » : remet la config de stats d'avant le dernier
  // enregistrement (data/.statsbak), via le backend, puis revisite.
  iov.querySelector("#av-iov-restore").addEventListener("click", function(){
    var btn=this, slug=iov.dataset.slug||"", msg=iov.querySelector("#av-iov-msg");
    if(!slug) return;
    if(!window.confirm("Restaurer la sauvegarde (config d'avant ta dernière modification) pour ce site ?")) return;
    var o=btn.textContent; btn.disabled=true; btn.innerHTML='<span class="av-spin"></span>';
    function restore(){ btn.disabled=false; btn.textContent=o; }
    post("/siterestore",{slug:slug},12000).then(function(j){
      restore();
      if(!j||!j.ok){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="Erreur : "+((j&&j.error)||"inconnue"); return; }
      // recharge le JSON restauré dans la zone d'édition + badges
      mlSiteGet(slug).then(function(s){
        if(s&&s.ok){ var st=s.site||{}; var cur=(st.stats&&Object.keys(st.stats).length)?st.stats:(st.stats_json||st.extra_stats||{}); iov.querySelector("#av-iov-json").value=JSON.stringify(cur,null,2); iov.dataset.ready="1"; if(asstRetest) asstRetest(); }
      }).catch(function(){});
      msg.style.color="var(--good,#22c55e)"; msg.textContent="↩ Sauvegarde restaurée ["+((j.keys&&j.keys.length)?j.keys.join(", "):"")+"] — réactualisation en cours…";
      refresh();
      post("/revisit",{slug:slug},12000).catch(function(){});
      setTimeout(refresh,6000); setTimeout(refresh,15000); setTimeout(refresh,30000);
    }).catch(function(){ restore(); msg.style.color="var(--ko,#e0796f)"; msg.textContent="Service injoignable."; });
  });
  iov.querySelector("#av-iov-save").addEventListener("click", function(){
    var btn=this, slug=iov.dataset.slug||"", kind=iov.dataset.statskind||"stats";
    var msg=iov.querySelector("#av-iov-msg"); var raw=iov.querySelector("#av-iov-json").value.trim();
    if(iov.dataset.ready!=="1"){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="Patiente : les regex du site ne sont pas encore chargées."; return; }
    var obj;
    try { obj = raw ? JSON.parse(raw) : {}; if(typeof obj!=="object"||Array.isArray(obj)) throw new Error("objet attendu"); }
    catch(e){ msg.style.color="var(--ko,#e0796f)"; msg.textContent="JSON invalide : "+e.message; return; }
    btn.disabled=true; var o=btn.dataset.label||btn.textContent; btn.dataset.label=o;
    btn.innerHTML='<span class="av-spin"></span> Enregistrement…'; msg.style.color=""; msg.textContent="Enregistrement…";
    function restore(){ btn.disabled=false; btn.textContent=o; }
    var payload=iovStatsPayload(slug, obj);
    post("/sitestats", payload, 12000).then(function(j){
      if(!j||!j.ok){ restore(); msg.style.color="var(--ko,#e0796f)"; msg.textContent="Erreur : "+((j&&j.error)||"inconnue"); return; }
      // Modif ENREGISTRÉE : on affiche la confirmation un court instant, puis on ferme
      // (la revisite tourne en arrière-plan et le tableau se met à jour ensuite).
      restore(); msg.style.color="var(--good,#22c55e)";
      msg.textContent="✓ Enregistré ["+((j.keys&&j.keys.length)?j.keys.join(", "):"aucune clé")+"] — réactualisation en cours…";
      refresh();
      post("/revisit",{slug:slug}, 12000).catch(function(){});
      setTimeout(refresh, 6000); setTimeout(refresh, 15000); setTimeout(refresh, 30000);
      setTimeout(closeInspect, 1100);
    }).catch(function(){ restore(); msg.style.color="var(--ko,#e0796f)"; msg.textContent="Service injoignable."; });
  });
  function openInspect(slug, name){
    var myGen=++iovGen;
    iov.dataset.slug=slug; iov.dataset.statskind="stats"; iov.dataset.name=name||"";
    iov.querySelector("#av-iov-title").textContent = "Inspecter — "+name;
    iov.querySelector("#av-iov-pre").textContent = "Inspection non lancée.\n\nClique sur « ▶ Lancer l'inspection » pour récupérer le HTML de la page. Cela déclenche une visite réelle du tracker (~10-30 s).";
    iov.querySelector("#av-iov-info").textContent = "Ceci est exactement ce que le bot reçoit de la page de stats.";
    iov.querySelector("#av-iov-msg").textContent = "";
    iov.querySelector("#av-iov-json").value = "Chargement des regex…";
    iov.querySelector("#av-iov-extra").value = "";
    iov.dataset.ready="0";
    // Réinitialise l'assistant pour CE site : sinon les saisies « texte avant la
    // valeur » du site précédent persistent (le DOM de l'inspecteur est réutilisé).
    var _ai=iov.querySelectorAll(".av-asst-grid input"); for(var _k=0;_k<_ai.length;_k++){ _ai[_k].value=""; }
    var _ap=iov.querySelector("#av-iov-asst"); if(_ap) _ap.style.display="none";
    if(asstFill){
      var stx=((lastStatus&&lastStatus.sites)||[]).filter(function(x){return (x.name||"").toLowerCase()===(name||"").toLowerCase();})[0];
      var rs=(stx&&stx.ok)?rowStats(stx):null;
      asstFill(rs?{upload:rs.up,download:rs.dl,ratio:rs.ra,bonus:rs.bo,rang:rs.rang,seeding:rs.se,autres:(rs.oth&&rs.oth.length?rs.oth.join(" | "):"")}:{});
    }
    iov.classList.add("open");
    mlSiteGet(slug).then(function(j){
      if(myGen!==iovGen) return;
      var s=(j&&j.ok)?j.site:{};
      var cur, kind="stats";
      // v148 : si le site lit déjà ses stats sur une page dédiée (extra_url + extra_stats),
      // on restitue cet état — champ pré-rempli ET case cochée — au lieu de laisser croire
      // que les stats viennent de l'accueil. Test sur Object.keys : un "{}" est non vide
      // comme texte mais vide comme objet.
      var ckUse=iov.querySelector("#av-iov-extra-use"), inExtra=iov.querySelector("#av-iov-extra");
      var hasExtra = !!(s.extra_url && s.extra_stats && Object.keys(s.extra_stats).length);
      if(inExtra) inExtra.value = hasExtra ? s.extra_url : "";
      if(ckUse) ckUse.checked = hasExtra;
      // Ordre des branches inchangé vs v147 (un site à la fois "stats" et "stats_json" doit
      // continuer à éditer ses regex HTML) ; hasExtra s'insère sans rien déplacer, car le
      // backend garantit stats={} et stats_json purgé dès qu'extra_url est posé.
      if(s.stats && Object.keys(s.stats).length){ cur=s.stats; kind="stats"; }
      else if(s.stats_json && Object.keys(s.stats_json).length){ cur=s.stats_json; kind="stats_json"; }
      else if(hasExtra){ cur=s.extra_stats; kind="stats"; }
      else if(s.extra_stats && Object.keys(s.extra_stats).length){ cur=s.extra_stats; kind="stats"; }
      else { cur={}; }
      iov.dataset.statskind=kind;
      iovApplyMode();
      iov.dataset.dom = ((s.url||"")+" "+(s.login_url||"")+" "+(s.verify_url||"")+" "+(s.post_url||"")).toLowerCase();
      iov.querySelector("#av-iov-json").value = JSON.stringify(cur, null, 2);
      iov.dataset.ready="1";
      if(asstRetest) asstRetest();
    }).catch(function(){ iov.querySelector("#av-iov-json").value = "{}"; iov.dataset.ready="1"; });
    // Plus de récupération automatique du HTML : l'inspection ne se lance qu'au clic
    // sur « ▶ Lancer l'inspection » (évite une visite réelle à chaque ouverture).
  }

  var Q = function (s) { return ov.querySelector(s); };
  var result = Q("#av-result"), primary = Q("#av-primary"), acBox = Q("#av-ac");
  var editOrig = null, staged = null, mode = "test", buildErr = "", picked = null, origSite = null;
  /* v153 : authMode est la SOURCE DE VÉRITÉ du mode d'authentification
     ("user" | "cookie" | "key"). Avant, l'état était éclaté entre picked.au (figé par la
     fiche du tracker, ou forcé par openEdit dès qu'un fichier de cookies existait) et
     cookieMode : un site enregistré en cookies ne pouvait PLUS revenir aux identifiants
     (lien de bascule masqué, et buildSite relisait picked.au). Cas réel : KaraGarga, dont
     le captcha a été retiré — le PHPSESSID n'existe plus, seul le login form fonctionne. */
  var authMode = "user";
  /* Le bandeau #av-ckinfo est imbriqué DANS #av-cookieblock : il se masque et se réaffiche
     avec lui à chaque bascule, sans état JS à mémoriser. */

  function cleanDomain(d){return d.trim().replace(/^https?:\/\//i,"").replace(/\/.*$/,"");}

  function updateVerifyLabel(){
    var m = Q("#av-vmode").value, url = m==="url", auto = m==="auto";
    Q("#av-verify").disabled = auto;
    Q("#av-verify").style.opacity = auto ? ".5" : "1";
    Q("#av-verifylabel").textContent = url ? "Texte attendu dans l'URL" : "Mot-clé de succès";
    Q("#av-verify").placeholder = auto ? "(non requis en détection auto)" : (url ? "ex. index.php" : "(défaut : ton pseudo)");
    Q("#av-verifyhint").textContent = auto ? "autovisit détecte la connexion via les marqueurs de la page (déconnexion / logout / mon compte…). Choisis « mot-clé » ou « URL » seulement si l'auto échoue."
      : url ? "Login validé si l'URL après connexion contient ce texte."
      : "Texte présent uniquement une fois connecté (souvent : logout, /logout, ton pseudo).";
  }
  /* v155 : « Challenge Cloudflare (Byparr) » et « Cloudflare léger (curl_cffi) » sont EXCLUSIFS.
     Un site avec solveur passe par visit_site_session(), qui prend son identité complète
     (User-Agent + cf_clearance) chez Byparr et ne touche jamais à curl_cffi. Les laisser cochés
     tous les deux affichait une empreinte TLS Firefox qui n'était en réalité jamais appliquée —
     c'est ce qui a fait chercher le bug YGGReborn du mauvais côté. write_site() applique la
     même règle côté serveur : l'UI et le backend ne peuvent pas diverger. */
  function syncCfExclusive(){
    var cf=Q("#av-cf"), cu=Q("#av-curl"), row=Q("#av-curlrow"), note=Q("#av-curlnote");
    if(!cf||!cu) return;
    if(cf.checked) cu.checked=false;
    cu.disabled=cf.checked;
    if(row) row.classList.toggle("off", cf.checked);
    if(note) note.style.display=cf.checked?"block":"";
  }
  function applyPreset(p){
    var pr = PRESET[p] || PRESET.form;
    Q("#av-path").value = pr.path; Q("#av-vmode").value = pr.vmode;
    Q("#av-verify").value = pr.verify; Q("#av-curl").checked = pr.curl; updateVerifyLabel();
    syncCfExclusive();
  }
  function detectPlatform(s){
    if(s.api_json) return "apijson";
    if(s.csrf_field==="_xfToken") return "xenforo";
    if(s.csrf_field==="__RequestVerificationToken") return "aspnet";
    if(s.csrf_field==="_csrf_token") return "symfony";
    if(s.csrf_field==="_token"||s.extract_hidden_fields) return "unit3d";
    if((s.url||"").indexOf("login.php")>=0) return "gazelle";
    return "form";
  }
  function setMode(m){
    mode = m;
    primary.className = "av-btn " + (m==="add"?"go":m==="fail"?"fail":"test");
    primary.textContent = m==="add" ? (editOrig?"Enregistrer":"Ajouter") : m==="fail" ? "Échec — retester" : "Tester";
    primary.disabled = false;
  }
  function updateAuthSwitch(){
    /* v154 : le sélecteur (radios) reflète authMode et annonce ce que l'enregistrement va écrire.
       Il n'est masqué que pour l'auth par CLÉ PRIVÉE (Nostradamus), qui n'a pas d'équivalent en
       cookies. Un site en mode cookies garde donc la bascule : c'est ce qui permet de revenir aux
       identifiants quand le tracker retire son captcha (cas réel KaraGarga). */
    var pick=Q("#av-authpick"); if(!pick) return;
    if(authMode==="key"){ pick.style.display="none"; return; }
    pick.style.display="block";
    var isCk=(authMode==="cookie");
    Q("#av-auth-user").checked=!isCk; Q("#av-auth-cookie").checked=isCk;
    Q("#av-authopt-user").classList.toggle("on", !isCk);
    Q("#av-authopt-cookie").classList.toggle("on", isCk);
    Q("#av-authhint").innerHTML = isCk
      ? "Mode actif : <b>cookies de session</b>. À l'enregistrement, les champs de login (identifiant, mot de passe, URL de POST, CSRF, champs cachés) sont <b>retirés</b> de la config — plus de mode hybride."
      : "Mode actif : <b>identifiants (POST)</b>. À l'enregistrement, l'auth par cookies est <b>retirée</b> de la config ; le fichier de cookies reste sur le disque pour un retour en arrière.";
  }
  // v148 : bandeau d'état de l'auth par cookies — date du dernier import + diagnostic
  // « session probablement expirée » quand la dernière visite a reçu une page de login
  // (motif produit par le patch MALINOIS-LOGIN-PAGE côté autovisit).
  function setCookieInfo(at, msg, n){
    var box=Q("#av-ckinfo"); if(!box) return;
    var exp=Q("#av-ckexp");
    at=parseInt(at,10)||0; n=parseInt(n,10)||0;
    if(!at && !msg){ box.style.display="none"; exp.style.display="none"; return; }
    box.style.display="block";
    if(at){
      var d=new Date(at*1000), j=Math.floor((Date.now()-at*1000)/86400000);
      /* v154 : le NOMBRE de cookies complète la date — un import qui n'aurait ramené qu'un
         cookie sur trois se voit immédiatement. Les noms/valeurs, eux, restent côté serveur. */
      Q("#av-ckdate").textContent="Dernier import de cookies : "+d.toLocaleString()+(j>0?"  ("+j+" jour"+(j>1?"s":"")+")":"")
        +(n?"  —  "+n+" cookie"+(n>1?"s":"")+" enregistré"+(n>1?"s":""):"");
    } else {
      Q("#av-ckdate").textContent="Aucun fichier de cookies trouvé pour ce site.";
    }
    // v151 : on matche sur « reimporter les cookies », present dans TOUS les motifs de session
    // morte (page de login renvoyee, page de stats redirigee, HTTP 401/403). Ne PAS matcher une
    // formulation exacte : le libelle a deja change entre v148 et v149, ce qui avait mis
    // l'indicateur hors service sans que rien ne le signale.
    if(msg && /reimporter les cookies/i.test(msg)){
      exp.style.display="block";
      exp.innerHTML="<b>Session probablement expirée.</b> La dernière visite a reçu une page de login au lieu du contenu."+
        "<br>Réimporte les cookies : <code>F12 → Réseau → Cookies de la requête</code>, en te reconnectant avec "+
        "<b>« Se souvenir de moi »</b> coché <i>avant</i> de les relever.";
    } else { exp.style.display="none"; }
  }

  function setAuthMode(mode){ // "key" -> clé privée ; "cookie" -> cookies de session ; sinon identifiant/mot de passe
    var isKey=mode==="key", isCookie=mode==="cookie";
    authMode = isKey ? "key" : isCookie ? "cookie" : "user";   // v153 : seul état lu en aval
    // v148 : en auth-cookies, le chemin de login (donc l'URL de POST déduite) ne sert à rien.
    // v154 : idem pour la plateforme, qui ne pilote que le CSRF et les champs cachés du POST.
    var _pf=Q("#av-path");
    if(_pf){ _pf.disabled=isCookie; _pf.style.opacity=isCookie?"0.45":"";
             _pf.title=isCookie?"Inutilisé : ce site s'authentifie par cookies de session":""; }
    var _plf=Q("#av-platform");
    if(_plf){ _plf.disabled=isCookie; _plf.style.opacity=isCookie?"0.45":"";
              _plf.title=isCookie?"Inutilisé : ce site s'authentifie par cookies de session":""; }
    // needPseudo : un site en mode cookie peut quand même demander le pseudo (URL de stats paramétrée par {{username}})
    var needPseudo = isCookie && picked && picked.xf && /\{\{username\}\}/.test(picked.xf.u||"");
    Q("#av-userfield").style.display=((isKey||isCookie) && !needPseudo)?"none":"";
    Q("#av-pass").parentNode.style.display=isCookie?"none":"";
    Q("#av-cookieblock").style.display=isCookie?"block":"none";
    if(needPseudo){
      Q("#av-userlabel").textContent="Pseudo sur le tracker (pour l'URL de stats)";
      Q("#av-user").placeholder="ton pseudo exact (ex. MonPseudo)";
    } else {
      Q("#av-userlabel").textContent="Identifiant";
      Q("#av-user").placeholder="";
    }
    if(isKey){
      Q("#av-passlabel").textContent="Clé privée";
      Q("#av-pass").type="password"; Q("#av-pass").placeholder="ta clé privée";
    } else if(!isCookie){
      Q("#av-passlabel").textContent=editOrig?"Mot de passe (vide = inchangé)":"Mot de passe";
      Q("#av-pass").type="password"; Q("#av-pass").placeholder="";
    }
    if((isKey||isCookie) && !needPseudo) Q("#av-user").value="";
    updateAuthSwitch();
  }
  function showConfig(open){
    Q("#av-config").style.display = "block";
    Q("#av-adv").open = !!open;
  }
  function setSummary(t){
    var sum = Q("#av-summary");
    if(!t){ sum.style.display="none"; sum.innerHTML=""; return; }
    var logo = t.lg ? '<img src="/.logos/'+t.id+'.png" onerror="this.style.display=\'none\'">' : '';
    sum.innerHTML = logo + '<span style="display:flex;flex-direction:column"><b>'+esc(t.n)+'</b><span>'+esc(t.d)+' · '+esc(t.p)+(t.s||t.sj?' · stats incluses':'')+'</span></span><span class="av-chg">changer</span>';
    sum.style.display="flex";
    var chg = sum.querySelector(".av-chg");
    if(chg) chg.addEventListener("click", function(){ goManual(true); });
  }
  function show2FA(on){ Q("#av-2farow").style.display = on ? "block" : "none"; }
  function knownByDomain(dom){
    dom=(dom||"").replace(/^www\./,"");
    if(!dom) return null;
    return TRACKERS.filter(function(t){ var d=(t.d||"").replace(/^www\./,""); return d && (dom===d || dom.indexOf(d)>=0 || d.indexOf(dom)>=0); })[0] || null;
  }
  /* v140 : cookies en zone de collage unique (#av-cookies) — le bloc F12 est collé tel quel,
     parseCookies() se charge du décodage (tabulations, guillemets, colonnes en trop). */
  var ML_CKERR="Aucun cookie reconnu dans le texte collé : copie le bloc depuis F12 → Réseau → une page du site → Cookies → « Copier tout » (requête ou réponse), ou depuis Stockage → Cookies.";
  function ckReset(){ var t=Q("#av-cookies"); if(t) t.value=""; }
  function ckHasData(){ var t=Q("#av-cookies"); return !!(t && t.value.trim()); }
  function reset(){
    ["av-name","av-domain","av-user","av-pass","av-verify","av-path","av-totp","av-stats","av-ua"].forEach(function(id){Q("#"+id).value="";});
    ckReset(); setCookieInfo(0, "");
    ["av-curl","av-pw","av-cf"].forEach(function(id){Q("#"+id).checked=false;});
    Q("#av-platform").value="form"; applyPreset("form"); picked=null; origSite=null; hideAc(); show2FA(false);
    Q("#av-config").style.display="none"; Q("#av-adv").open=false; setSummary(null);
    Q("#av-manualrow").style.display="block"; setAuthMode("user");
    Q("#av-namelabel").innerHTML='Tracker <span style="color:#6b7383">— tape le nom (ex. The Old School)</span>';
    Q("#av-name").placeholder="The Old School…";
    Q("#av-totp").placeholder="SECRET_BASE32";
    var _rm=Q("#av-totprm-row"); if(_rm){ _rm.style.display="none"; Q("#av-totprm").checked=false; }
    result.className="av-result"; result.innerHTML=""; staged=null; setMode("test");
  }
  function goManual(keepName){
    picked=null; setSummary(null); setAuthMode("user");
    Q("#av-namelabel").innerHTML='Nom du site';
    Q("#av-manualrow").style.display="none";
    show2FA(true); // config manuelle : on ne peut pas deviner, on laisse le champ 2FA disponible
    if(!keepName){ /* garde ce qui est tapé */ }
    showConfig(true); hideAc();
    setTimeout(function(){ Q("#av-domain").focus(); }, 0);
  }

  /* ----- auto-complétion trackers ----- */
  var acItems = [], acIdx = -1;
  function hideAc(){ acBox.classList.remove("show"); acBox.innerHTML=""; acItems=[]; acIdx=-1; }
  function fillFromTracker(t){
    picked = t;
    Q("#av-name").value = t.n; Q("#av-domain").value = t.d;
    Q("#av-platform").value = t.p; applyPreset(t.p);
    Q("#av-path").value = (t.lp && t.lp.charAt(0)==="/") ? t.lp : "/login";
    if (t.s) { try { Q("#av-stats").value = JSON.stringify(t.s, null, 2); } catch(e){} }
    else { Q("#av-stats").value = ""; }
    Q("#av-statshint").textContent = (t.au==="cookie")
      ? ((t.xf && /\{\{username\}\}/.test(t.xf.u||""))
         ? "Auth par cookies de session : colle les cookies exportés + le User-Agent, et renseigne ton pseudo (pour l'URL de stats)."
         : "Auth par cookies de session : colle les cookies exportés de ton navigateur + le User-Agent correspondant.")
      : (t.p==="apijson")
      ? "Tracker API JSON : login et stats via l'API, repris automatiquement du dashboard."
      : (t.br ? "Stats via rendu Playwright (Firefox) : elles fonctionnent, mais le test et la visite sont plus lents (~20-30 s)."
      : (t.sj ? "Stats JSON récupérées automatiquement."
      : (t.s ? "Regex pré-remplies depuis « "+t.n+" »." : "Pas de stats définies pour ce tracker dans le dashboard.")));
    if(t.br && t.au!=="cookie") Q("#av-pw").checked = true;
    if(t.cf){ Q("#av-cf").checked = true;
      Q("#av-statshint").textContent = "Tracker derrière Cloudflare : challenge résolu automatiquement via Byparr (conteneur requis sur 127.0.0.1:8191)."; }
    syncCfExclusive();
    show2FA(!!t.to);
    Q("#av-totp").placeholder = t.to ? "SECRET_BASE32 (2FA requis pour ce tracker)" : "SECRET_BASE32";
    Q("#av-manualrow").style.display="none";
    setAuthMode(t.au||"user");
    setSummary(t); showConfig(false); hideAc();
    setTimeout(function(){ (t.au==="cookie"?(Q("#av-cookies")||Q("#av-name")):t.au==="key"?Q("#av-pass"):Q("#av-user")).focus(); }, 0);
    if (mode!=="test") setMode("test");
  }
  function renderAc(q){
    var ql = q.trim().toLowerCase();
    if (ql.length < 1) { hideAc(); return; }
    var m = TRACKERS.filter(function(t){ return t.n.toLowerCase().indexOf(ql)>=0 || (t.d||"").toLowerCase().indexOf(ql)>=0; }).slice(0,8);
    if (!m.length) { hideAc(); return; }
    acItems = m; acIdx = -1;
    acBox.innerHTML = m.map(function(t,i){
      return '<div class="av-ac-item" data-i="'+i+'"><span style="display:flex;flex-direction:column"><b>'+esc(t.n)+'</b><span>'+esc(t.d)+'</span></span><span class="av-ac-tag">'+esc(t.p)+'</span></div>';
    }).join("");
    Array.prototype.forEach.call(acBox.querySelectorAll(".av-ac-item"), function(it){
      it.addEventListener("mousedown", function(e){ e.preventDefault(); fillFromTracker(acItems[+it.dataset.i]); });
    });
    acBox.classList.add("show");
  }
  Q("#av-name").addEventListener("input", function(){ picked=null; renderAc(this.value); });
  Q("#av-name").addEventListener("keydown", function(e){
    if (!acBox.classList.contains("show")) return;
    if (e.key==="ArrowDown"){ e.preventDefault(); acIdx=Math.min(acIdx+1,acItems.length-1); hl(); }
    else if (e.key==="ArrowUp"){ e.preventDefault(); acIdx=Math.max(acIdx-1,0); hl(); }
    else if (e.key==="Enter" && acIdx>=0){ e.preventDefault(); fillFromTracker(acItems[acIdx]); }
    else if (e.key==="Escape"){ hideAc(); }
  });
  function hl(){ Array.prototype.forEach.call(acBox.children, function(c,i){ c.classList.toggle("hl", i===acIdx); }); }
  Q("#av-name").addEventListener("blur", function(){ setTimeout(hideAc, 150); });
  Q("#av-manual").addEventListener("click", function(e){ e.preventDefault(); goManual(false); });
  /* v154 : le sélecteur de méthode est la SEULE commande de bascule (l'ancien lien
     « se connecter par cookies → » a disparu : deux commandes concurrentes pour un même
     état, c'est exactement ce qui rendait le mode illisible). */
  ["av-auth-user","av-auth-cookie"].forEach(function(id){
    Q("#"+id).addEventListener("change", function(){
      if(!this.checked || authMode==="key") return;    // clé privée : pas de bascule cookies
      setAuthMode(this.value==="cookie" ? "cookie" : "user");
      if(authMode==="cookie"){ var _f=Q("#av-cookies"); if(_f) _f.focus(); }
      else if(Q("#av-userfield").style.display!=="none"){ Q("#av-user").focus(); }
    });
  });
  /* v140 : plus de bouton « + Ajouter un cookie » — zone de collage unique #av-cookies. */

  function openAdd(){ editOrig=null; reset(); Q("#av-title").textContent="Ajouter un site"; Q("#av-passlabel").textContent="Mot de passe"; ov.classList.add("open"); Q("#av-name").focus(); }
  function openEdit(slug){
    mlSiteGet(slug).then(function(j){
      if(!j.ok){alert("Site introuvable");return;}
      var s=j.site; editOrig=slug; reset(); origSite=s;
      Q("#av-title").textContent="Modifier « "+(s.name||slug)+" »";
      Q("#av-namelabel").innerHTML="Nom du site"; Q("#av-manualrow").style.display="none";
      Q("#av-passlabel").textContent="Mot de passe (vide = inchangé)";
      var u=(s.url||"").replace(/^https?:\/\//i,""), sl=u.indexOf("/");
      var dom = sl>=0?u.slice(0,sl):u;
      Q("#av-name").value=s.name||""; Q("#av-domain").value=dom;
      Q("#av-path").value=sl>=0?u.slice(sl):"/login"; Q("#av-user").value=s.username||"";
      Q("#av-platform").value=detectPlatform(s);
      Q("#av-curl").checked=!!s.use_curl_cffi; Q("#av-pw").checked=!!s.use_playwright; Q("#av-cf").checked=!!s.cf_solver;
      syncCfExclusive();
      Q("#av-totp").value="";   // v170 : le secret 2FA ne sort plus du serveur (indicateur totp_set)
      if(j.totp_set){ Q("#av-totp").placeholder="secret enregistré — laisser vide pour le conserver"; var _rm=Q("#av-totprm-row"); if(_rm) _rm.style.display=""; }
      // reconnaissance du tracker -> base picked (réinjecte totp_url, csrf, api, etc. à l'enregistrement)
      var known=knownByDomain(dom);
      if(known) picked=Object.assign({}, known);
      if(s.success_url_contains){ Q("#av-vmode").value="url"; Q("#av-verify").value=s.success_url_contains; }
      else if(s.success_keywords && s.success_keywords.length){ Q("#av-vmode").value="kw"; var kw=s.success_keywords[0]||""; Q("#av-verify").value=(kw===s.username)?"":kw; }
      else { Q("#av-vmode").value="auto"; Q("#av-verify").value=""; }
      updateVerifyLabel();
      if(s.stats){ try{ Q("#av-stats").value=JSON.stringify(s.stats,null,2); }catch(e){} }
      else if(s.stats_json){ picked=Object.assign(picked||{},{sj:s.stats_json}); }
      if(s.username_field && s.username_field!=="username") picked=Object.assign(picked||{},{uf:s.username_field});
      if(s.password_field && s.password_field!=="password") picked=Object.assign(picked||{},{pf:s.password_field});
      /* v154 : le bandeau est renseigné dans TOUS les cas — il vit dans #av-cookieblock, donc
         il n'apparaît qu'en mode cookies, y compris après une bascule manuelle vers ce mode
         sur un site dont la config avait perdu session_cookies_file (fichier resté sur disque). */
      setCookieInfo(j.cookies_at, j.last_msg, j.cookies_n);
      if(s.session_cookies_file){ picked=Object.assign(picked||{},{au:"cookie"}); setAuthMode("cookie"); if(s.user_agent) Q("#av-ua").value=s.user_agent;
        // v225 : la session se vérifie sur verify_url : c'est elle que montre et règle le champ « page visitée »
        if(s.verify_url){ var _vu = String(s.verify_url).replace(/^https?:\/\/[^\/]+/i, ""); Q("#av-path").value = (_vu==="/" ? "" : _vu); } }
      else if(s.playwright_password_selector){ picked=Object.assign(picked||{},{au:"key",pks:s.playwright_password_selector}); setAuthMode("key"); }
      else setAuthMode("user");
      show2FA(!!(s.totp_url || s.totp_secret || j.totp_set || (known && known.to)));
      showConfig(true);
      mlEditShow(j);   // v224 : page « Connexion de … » de la refonte (l'ancienne fenêtre ne s'ouvre plus)
    }).catch(function(){alert("Service injoignable.");});
  }
  function mlEditShow(){ ov.classList.add("open"); }   // remplacée en v224

  function absURL(u, base){ if(!u) return null; return (/^https?:/i).test(u) ? u : (base + (u.charAt(0)==="/"?u:"/"+u)); }

  function buildSite(){
    buildErr="";
    var name=Q("#av-name").value.trim(), domain=cleanDomain(Q("#av-domain").value);
    var user=Q("#av-user").value.trim(), pass=Q("#av-pass").value;
    var keyauth = authMode==="key";
    var cookieauth = authMode==="cookie";
    if(!name||!domain) return null;
    if(!editOrig){
      if(cookieauth){ if(!ckHasData()) return null; }
      else { if(!keyauth && !user) return null; if(!pass) return null; }
    }
    var platform=Q("#av-platform").value;
    var pathRaw=Q("#av-path").value.trim()||(PRESET[platform]||PRESET.form).path;
    if(!/^https?:/i.test(pathRaw) && pathRaw[0]!=="/") pathRaw="/"+pathRaw;
    var base="https://"+domain;
    var urlFromPath = /^https?:/i.test(pathRaw)?pathRaw:(base+pathRaw);

    // helper cookies : lit les lignes nom/valeur du formulaire
    function parseCookies(){
      var dom=cleanDomain(Q("#av-domain").value);
      var raw=(Q("#av-cookies")?Q("#av-cookies").value:"").replace(/\r/g,"");
      if(!raw.trim()) return null;
      /* Méta-lignes du panneau détaillé F12 (expires: …, httpOnly: …). Ignorées UNIQUEMENT
         au format « nom: valeur » — un vrai cookie nommé "session" collé en tabulé est gardé. */
      var META={expires:1,httponly:1,path:1,samesite:1,secure:1,domain:1,size:1,priority:1,
                partitionkey:1,hostonly:1,session:1,lastaccessed:1,creation:1,value:1};
      var out=[];
      function unq(v){ v=(v||"").trim(); if(v.length>1&&v.charAt(0)==='"'&&v.charAt(v.length-1)==='"') v=v.slice(1,-1); return v; }
      function push(n,v,colonSep){
        n=(n||"").trim(); v=unq(v);
        if(!n) return;
        if(colonSep && META[n.toLowerCase()]) return;
        if(n==="Nom"||n==="Name") return; /* ligne d'en-tête d'un tableau copié */
        out.push({name:n, value:v, domain:dom, path:"/", secure:true, httpOnly:true});
      }
      /* v153 : JSON du bouton « Copier tout » de F12, collé tel quel. Trois formes :
           { "Cookies de la requête": {nom:valeur, …} }  libellé VARIABLE (langue, requête/réponse)
           { nom:valeur, … }                             objet plat
           [ {name:…, value:…, domain:…}, … ]            export extension / Playwright
         Détection volontairement non intrusive : on ne tente le parse que si le texte commence
         par { ou [, et en cas d'échec de JSON.parse on retombe SILENCIEUSEMENT sur le parsing
         ligne à ligne — un collage tabulé ne doit jamais produire une erreur « JSON invalide ».
         Les paires extraites repassent par push() puis par le dédoublonnage et le garde-fou
         anti-troncature en aval : rien n'est court-circuité. */
      function isPlainObj(o){ return !!o && typeof o==="object" && !Array.isArray(o); }
      function jsonPairs(txt){
        var t=txt.trim(), c=t.charAt(0);
        if(c!=="{" && c!=="[") return null;
        var data; try{ data=JSON.parse(t); }catch(e){ return null; }
        var pairs=[];
        if(Array.isArray(data)){
          /* Le nom est porté par un champ dédié : PAS de filtrage META ici, sinon un cookie
             réellement nommé "domain"/"session" serait perdu. Les autres attributs (domain,
             path, expiry…) sont ignorés — le domaine est recalculé depuis le formulaire. */
          data.forEach(function(e){
            if(!isPlainObj(e)) return;
            var n=(e.name!==undefined)?e.name:e.Name, v=(e.value!==undefined)?e.value:e.Value;
            if(typeof n==="string" && typeof v==="string" && n.trim() && v.trim()) pairs.push([n,v,false]);
          });
          return pairs.length?pairs:null;
        }
        if(!isPlainObj(data)) return null;
        /* Objet-cookie unique (panneau de détail copié en JSON) : name/value explicites,
           le reste des clés n'est QUE de la méta. Traité comme un tableau à un élément. */
        if(typeof data.name==="string" && typeof data.value==="string")
          return data.name.trim() && data.value.trim() ? [[data.name,data.value,false]] : null;
        /* Un groupe par libellé imbriqué (+ les paires éventuellement posées à la racine).
           Les cookies de la REQUÊTE priment sur ceux de la réponse : on les pousse en DERNIER,
           le dédoublonnage en aval conservant la dernière occurrence.
           Filtrage META (m:true) UNIQUEMENT à la racine : sous un libellé, F12 ne liste que de
           vrais cookies, et filtrer y ferait disparaître SANS ERREUR un cookie légitimement
           nommé "session" (nom par défaut de Flask) ou "domain" — l'auth casserait en silence.
           À la racine en revanche, des clés expires/path/secure peuvent voisiner de vrais
           cookies (panneau de détail sans champ name) : le filtre y reste utile. */
        var groups=[], flat={};
        Object.keys(data).forEach(function(k){
          var v=data[k];
          if(isPlainObj(v)) groups.push({p:/requ[eê]/i.test(k)?2:(/r[ée]pon|respon/i.test(k)?0:1), m:false, o:v});
          else if(typeof v==="string") flat[k]=v;
        });
        if(Object.keys(flat).length) groups.push({p:1, m:true, o:flat});
        groups.sort(function(a,b){ return a.p-b.p; });
        groups.forEach(function(g){
          Object.keys(g.o).forEach(function(n){
            var v=g.o[n];
            /* v223 : « Cookies de la réponse » (Firefox) : chaque cookie est un objet
               {expires, httpOnly, path, samesite, secure, value}. On garde sa valeur, sauf
               cookie déjà expiré ou effacé par le site (valeur « deleted »). */
            if(isPlainObj(v) && typeof v.value==="string"){
              var ex=v.expires||v.expirationDate||v.Expires, tx=(typeof ex==="number") ? (ex<1e12 ? ex*1000 : ex) : Date.parse(ex||"");
              if(!isNaN(tx) && tx < Date.now()) return;
              if(/^deleted$/i.test(v.value.trim())) return;
              v=v.value;
            }
            /* autres valeurs non chaîne (objets, nombres) et clés sans valeur : ignorées */
            if(typeof v==="string" && n.trim() && v.trim()) pairs.push([n,v,g.m]);
          });
        });
        return pairs.length?pairs:null;
      }
      var jp=jsonPairs(raw);
      if(jp){ jp.forEach(function(p){ push(p[0], p[1], p[2]); }); }
      else raw.split("\n").forEach(function(L){
        if(!L.trim()) return;
        var m;
        if(L.indexOf("\t")>=0){ var f=L.split("\t"); push(f[0], f[1]); }                    /* copie tableau (Réseau / Stockage) */
        else if(/^[^\s:=]+=[^;]*;.*=/.test(L)){                                             /* en-tête Cookie: a=b; c=d */
          L.split(/;\s*/).forEach(function(p){ var k=p.indexOf("="); if(k>0) push(p.slice(0,k), p.slice(k+1)); });
        }
        else if((m=L.match(/^\s*([\w.%~\-]+)\s*(:|=)\s*(.+)$/))){ push(m[1], m[3], m[2]===":"); } /* nom: "valeur" / nom=valeur */
        else if((m=L.match(/^\s*([\w.%~\-]+)\s+(\S.*)$/))){ push(m[1], m[2]); }              /* nom  valeur (espaces) */
        else if(out.length){ out[out.length-1].value += L.trim(); }                          /* continuation d'une valeur repliée */
      });
      /* dédoublonnage (la dernière occurrence gagne) */
      var seen={}, res=[];
      for(var j=out.length-1;j>=0;j--){ if(seen[out[j].name]) continue; seen[out[j].name]=1; res.unshift(out[j]); }
      for(var k=0;k<res.length;k++){
        res[k].value=unq(res[k].value); /* dé-quotage final (valeurs repliées sur 2 lignes) */
        if(!res[k].value){ buildErr="Cookie « "+res[k].name+" » sans valeur : recolle la ligne complète."; return false; }
        if(/[^\x00-\x7F]/.test(res[k].value)){ buildErr="Valeur du cookie « "+res[k].name+" » tronquée (contient « … »). Recopie la valeur COMPLÈTE depuis F12."; return false; }
      }
      return res.length?res:null;
    }

    // ===== ÉDITION : repartir de la config réelle, n'écraser que ce qui change =====
    if(editOrig && origSite){
      var s=JSON.parse(JSON.stringify(origSite));
      s.name=name;
      s.url=urlFromPath;
      if(!origSite.post_url || origSite.post_url===origSite.url) s.post_url=urlFromPath;
      if(!keyauth) s.username=user;
      if(pass) s.password=pass;
      var vmodeE=Q("#av-vmode").value, vv=Q("#av-verify").value.trim();
      if(vmodeE==="auto"){ delete s.success_keywords; delete s.success_url_contains; }
      else if(vv){ if(vmodeE==="url"){ s.success_url_contains=vv; delete s.success_keywords; }
              else { s.success_keywords=[vv]; delete s.success_url_contains; } }
      var rawE=Q("#av-stats").value.trim();
      if(rawE){ try{ var st2=JSON.parse(rawE); if(st2&&typeof st2==="object"){
          /* v143 : "{}" est non vide comme TEXTE mais vide comme OBJET. Pour un tracker apijson
             (C411, TR4KER, Torr9…) le champ regex HTML est legitimement {} : le supprimer
             emportait stats_json et faisait disparaitre les stats. On ne remplace stats_json
             que si des regex HTML reelles sont fournies. */
          if(Object.keys(st2).length){ s.stats=st2; delete s.stats_json; }
          else { s.stats={}; }
        } else {buildErr="Stats : objet JSON attendu.";return null;} }catch(e){ buildErr="Stats : JSON invalide ("+e.message+")."; return null; } }
      var totpE=Q("#av-totp").value.trim().replace(/\s+/g,"").toUpperCase();
      if(totpE){ if(/^\d{6,8}$/.test(totpE)){ buildErr="Champ 2FA : entre le SECRET (clé base32), pas un code à 6 chiffres."; return null; } s.totp_secret=totpE; }
      else if(Q("#av-totprm") && Q("#av-totprm").checked){ delete s.totp_secret; s.totp_remove=true; }   // v170 : retrait volontaire
      // tracker reconnu : on (ré)injecte la config fidèle manquante (répare les anciens enregistrements)
      if(picked){
        /* v143 : stats_json perdu (ancien bug de sauvegarde) -> on le remet depuis la base
           TRACKERS quand aucune regex HTML reelle n'est definie. Repare C411 & co. */
        if(picked.sj && !(s.stats && Object.keys(s.stats).length) && !(s.stats_json && Object.keys(s.stats_json).length)) s.stats_json=picked.sj;
        if(picked.sf && !s.success_json_field) s.success_json_field=picked.sf;
        if(picked.mu) s.totp_url=absURL(picked.mu,base);
        if(picked.tf) s.totp_field=picked.tf;
        if(picked.pp && !origSite.post_url) s.post_url=absURL(picked.pp,base);
        if(picked.csrf && !s.csrf_field && s.api_json!==true) s.csrf_field=picked.csrf;
        if(picked.pv && !s.pre_visit_urls) s.pre_visit_urls=picked.pv.map(function(x){return absURL(x,base);});
        if(picked.mp && !s.mp_url){ s.mp_url=absURL(picked.mp.u,base); s.mp_json_field=picked.mp.f; }
        if(s.api_json && picked.sf && !s.success_json_field) s.success_json_field=picked.sf;
      }
      if(Q("#av-curl").checked) s.use_curl_cffi=true; else delete s.use_curl_cffi;
      if(Q("#av-pw").checked) s.use_playwright=true; else if(!s.playwright_password_selector) delete s.use_playwright;
      if(Q("#av-cf").checked) s.cf_solver="http://127.0.0.1:8191/v1"; else delete s.cf_solver;
      if(s.cf_solver) delete s.use_curl_cffi;   /* v155 : exclusivité solveur / curl_cffi */
      /* ===== v154 : les deux méthodes d'authentification sont EXCLUSIVES =====
         Le sélecteur de la modale fait foi. Une config ne peut plus porter les deux jeux de
         champs à la fois : c'est le mode « hybride » de visit_site_session() (cookies chargés
         PUIS login form retenté) qui cassait l'accès — login vide, 2FA, captcha — avec des
         messages trompeurs du type « champ manquant : username ». */
      var LOGIN_KEYS=["post_url","username","password","username_field","password_field",
                      "csrf_field","extract_hidden_fields","extra_fields"];
      if(cookieauth){
        var ck=parseCookies(); if(ck===false) return null;
        if(!ck && ckHasData()){ buildErr=ML_CKERR; return null; }
        if(ck) s.session_cookies=ck;                                  // nouveaux cookies collés
        else if(origSite.session_cookies_file) s.session_cookies_file=origSite.session_cookies_file;
        // rien de collé et pas de fichier connu : le backend réactive le mode via
        // data/cookies/<slug>.json s'il existe, et refuse proprement sinon.
        var uae=Q("#av-ua").value.trim(); if(uae) s.user_agent=uae;
        LOGIN_KEYS.forEach(function(k){ delete s[k]; });
        /* v225 : en mode cookies la session se vérifie sur verify_url (autovisit, mode session) : le champ
           « page visitée » la règle (vide : l'accueil) ; url reste l'accueil du site (cible du solveur). */
        if(!(picked && picked.vp)){ s.verify_url = Q("#av-path").value.trim() ? urlFromPath : base+"/"; s.url = base+"/"; }
      } else {
        /* Retour explicite aux identifiants. s est un clone d'origSite : sans ces suppressions
           il repartirait avec session_cookies_file, le backend le conserverait, et le site
           resterait en auth-cookies malgré le choix de l'utilisateur. Le FICHIER de cookies,
           lui, n'est jamais supprimé du disque : le retour en arrière reste possible. */
        delete s.session_cookies; delete s.session_cookies_file;
        if(!keyauth){
          if(!user){ buildErr="Mode « Identifiants (POST) » : renseigne l'identifiant du tracker."; return null; }
          /* Un site qui sort du mode cookies n'a plus aucun champ de login : autovisit lit
             site["username_field"] sans défaut (KeyError), on les repose donc explicitement. */
          if(!s.username_field) s.username_field=(picked&&picked.uf)||"username";
          if(!s.password_field) s.password_field=(picked&&picked.pf)||"password";
          if(!s.post_url) s.post_url=urlFromPath;
        }
      }
      // v147 : signal explicite du mode d'auth voulu -> le backend sait s'il doit préserver
      // (cookie) ou au contraire respecter un retour volontaire au formulaire (form).
      s.auth_mode = cookieauth ? "cookie" : "form";
      return s;
    }

    // ===== AJOUT par cookies de session (tracker cookieOnly ou bascule manuelle) =====
    if(cookieauth){
      var ck2=parseCookies(); if(!ck2){ if(buildErr) return null; buildErr=ckHasData() ? ML_CKERR : "Colle les cookies de session."; return null; }
      /* v176 : sans chemin donné, la session se vérifie sur l'accueil du site, pas sur la page de connexion
         (inutile avec des cookies, et parfois absente : Zxxclub répondait 404 sur /login). */
      var vpath = (picked&&picked.vp) ? absURL(picked.vp,base) : (Q("#av-path").value.trim() ? urlFromPath : base+"/");
      /* v154 : auth_mode posé dès la création. Sans lui, un site recréé après suppression
         verrait le backend « restaurer » l'ancien data/cookies/<slug>.json resté sur le
         disque (filet v147) et repartirait dans un mode que l'utilisateur n'a pas choisi. */
      var cs={name:name, url:base+"/", verify_url:vpath, auth_mode:"cookie",
              enabled:true, alert_keywords:["new_message"], session_cookies:ck2};
      var ua2=Q("#av-ua").value.trim(); if(ua2) cs.user_agent=ua2;
      var rawC=Q("#av-stats").value.trim();
      if(rawC){ try{ var stc=JSON.parse(rawC); if(stc&&typeof stc==="object") cs.stats=stc; }catch(e){} }
      else if(picked&&picked.s) cs.stats=picked.s;
      if(picked&&picked.sj) cs.stats_json=picked.sj;
      if(picked&&picked.mp){ cs.mp_url=absURL(picked.mp.u,base); cs.mp_json_field=picked.mp.f; }
      if(picked&&picked.xf){
        // Si l'URL de stats est parametree par le pseudo, on EXIGE le pseudo (sinon extra_url cassee)
        if(/\{\{username\}\}/.test(picked.xf.u||"") && !user){ buildErr="Renseigne ton pseudo sur le tracker (necessaire pour l'URL de stats)."; return null; }
        cs.extra_url=absURL(picked.xf.u.replace(/\{\{username\}\}/g,encodeURIComponent(user||"")),base);
        cs.extra_format=picked.xf.fmt||"html";
        if(picked.xf.s && typeof picked.xf.s==="object"){ cs.extra_stats=Object.assign({},picked.xf.s); }
        else { cs.extra_stats={}; cs.extra_stats[picked.xf.f]=picked.xf.fmt==="json"?picked.xf.pa:picked.xf.rx; } }
      if(Q("#av-cf").checked) cs.cf_solver="http://127.0.0.1:8191/v1";
      return cs;
    }

    // ===== AJOUT : formulaire + config exacte du tracker =====
    // auth_mode:"form" -> même raison qu'en mode cookies : le choix de l'utilisateur prime
    // sur un éventuel fichier de cookies orphelin d'un site homonyme supprimé.
    var s={name:name,auth_mode:"form",url:urlFromPath,post_url:urlFromPath,
      username_field:(picked&&picked.uf)||"username",password_field:(picked&&picked.pf)||"password",
      username:user,password:pass,alert_keywords:["new_message"],verify_url:base+"/",enabled:true};
    var vmode=Q("#av-vmode").value, vval=Q("#av-verify").value.trim();
    if(vmode==="auto"){ /* autovisit détecte via les marqueurs de page (logout/déconnexion…) */ }
    else if(vmode==="url"){ s.success_url_contains = vval || (PRESET[platform]||{}).verify || "index.php"; }
    else { s.success_keywords = [vval || user]; }
    if(platform==="unit3d"){ s.csrf_field="_token"; s.extract_hidden_fields=true; }
    else if(platform==="aspnet"){ s.csrf_field="__RequestVerificationToken"; s.extract_hidden_fields=true; }
    else if(platform==="xenforo"){ s.csrf_field="_xfToken"; s.extract_hidden_fields=true; }
    else if(platform==="symfony"){ s.csrf_field="_csrf_token"; }
    else if(platform==="apijson"){ s.api_json=true; s.success_json_field="success"; }
    if(Q("#av-curl").checked) s.use_curl_cffi=true;
    if(Q("#av-pw").checked) s.use_playwright=true;
    if(Q("#av-cf").checked) s.cf_solver="http://127.0.0.1:8191/v1";
    if(s.cf_solver) delete s.use_curl_cffi;   /* v155 : exclusivité solveur / curl_cffi */
    if(picked && picked.mu){ s.totp_url=absURL(picked.mu,base); }
    if(picked && picked.tf){ s.totp_field=picked.tf; }
    var totp=Q("#av-totp").value.trim().replace(/\s+/g,"").toUpperCase();
    if(totp){
      if(/^\d{6,8}$/.test(totp)){ buildErr="Champ 2FA : entre le SECRET (clé base32, ex. JBSWY3DP…), pas un code à 6 chiffres."; return null; }
      s.totp_secret=totp; if(!s.totp_field) s.totp_field=(platform==="xenforo")?"code":"mfa";
      if(!s.totp_url && platform==="xenforo") s.totp_url=base+"/login/two-step"; }
    var raw=Q("#av-stats").value.trim();
    if(raw){ try{ var stt=JSON.parse(raw); if(stt&&typeof stt==="object") s.stats=stt; else {buildErr="Stats : objet JSON attendu.";return null;} }catch(e){ buildErr="Stats : JSON invalide ("+e.message+")."; return null; } }
    /* v143 : "{}" (objet vide) ne doit pas empecher stats_json d'etre pose (trackers apijson). */
    if(picked && picked.sj && !(s.stats && Object.keys(s.stats).length)){ s.stats_json = picked.sj; }
    // surcharges fidèles au tracker connu (config exacte du dashboard git)
    if(picked){
      if(picked.lp) s.url = absURL(picked.lp, base);
      s.post_url = picked.pp ? absURL(picked.pp, base) : s.url;
      if(picked.vp) s.verify_url = absURL(picked.vp, base);
      if(picked.csrf) s.csrf_field = picked.csrf;
      if(picked.hid) s.extract_hidden_fields = true;
      if(picked.ef) s.extra_fields = picked.ef;
      if(picked.pv && picked.pv.length) s.pre_visit_urls = picked.pv.map(function(u){return absURL(u,base);});
      if(picked.mp){ s.mp_url=absURL(picked.mp.u,base); s.mp_json_field=picked.mp.f; }
      if(picked.xf){
        s.extra_url=absURL(picked.xf.u.replace(/\{\{username\}\}/g,encodeURIComponent(user||"")),base);
        s.extra_format=picked.xf.fmt||"html";
        s.extra_stats={}; s.extra_stats[picked.xf.f]= picked.xf.fmt==="json" ? picked.xf.pa : picked.xf.rx;
      }
      if(picked.br && picked.au!=="key"){
        s.use_playwright=true; s.playwright_fetch_verify=true;
        if(picked.vp) s.verify_url=absURL(picked.vp,base);
        s.playwright_post_verify_wait=4;
        delete s.success_keywords; delete s.success_url_contains; // succès = page rendue
      }
      if(platform==="apijson"){ s.api_json=true; delete s.success_keywords; delete s.success_url_contains; s.success_json_field=picked.sf||"success"; }
      if(picked.au==="key"){
        s.username=""; delete s.username_field;
        s.use_playwright=true; s.playwright_password_selector=picked.pks||"#private-key-input";
        s.playwright_wait_url_change=30; s.playwright_post_login_wait=5; s.playwright_fetch_verify=true;
        if(picked.vp) s.verify_url=absURL(picked.vp,base);
        delete s.success_keywords; delete s.success_url_contains;
        s.success_url_contains=(picked.vp||"/activity").replace(/^https?:\/\/[^/]+/,"").replace(/^\//,"")||"activity";
      }
    }
    return s;
  }
  function showResult(ok,html){result.className="av-result show "+(ok?"ok":"ko");result.innerHTML=html;}

  function runTest(){
    if(Q("#av-config").style.display==="none"){ goManual(false); return; }
    var site=buildSite();
    if(!site){ showResult(false, buildErr || ("Remplis le nom, le domaine, l'identifiant"+(editOrig?"":" et le mot de passe")+".")); return; }
    primary.disabled=true; primary.textContent="Test en cours…"; result.className="av-result";
    var prev=staged;
    post("/test",{site:site,original_slug:editOrig,draft_slug:prev && prev.slug}).then(function(j){
      if(!j.ok){setMode("fail");showResult(false,"<b>Erreur :</b> "+esc(j.error||"")); return;}
      if(prev && prev.created && prev.slug!==j.slug){ post("/cancel",{slug:prev.slug,created:true}); }
      staged={slug:j.slug,created:j.created || !!(prev && prev.created && prev.slug===j.slug)};   // v225 : un second essai garde « créé »
      if(j.login_ok){ setMode("add"); showResult(true,"<b>✓ Connexion réussie.</b> Clique sur « "+(editOrig?"Enregistrer":"Ajouter")+" » pour valider.<pre>"+esc(j.log)+"</pre>"); }
      else { setMode("fail"); showResult(false,"<b>Login en échec.</b> Ajuste plateforme / vérification / options puis reteste. Rien n'est enregistré tant que ce n'est pas validé.<pre>"+esc(j.log)+"</pre>"); }
    }).catch(function(e){setMode("fail");showResult(false,"<b>Service injoignable.</b> ("+e+")");});
  }
  function doConfirm(){
    if(!staged) return; primary.disabled=true; primary.textContent="…";
    var payload={slug:staged.slug,original_slug:editOrig};
    if(picked && picked.lg && picked.id){ payload.logo=picked.id; payload.icon_key=(Q("#av-name").value||"").trim().toLowerCase(); }
    post("/confirm",payload).then(function(j){
      if(j.ok){ staged=null; ov.classList.remove("open"); refresh(); }
      else { setMode("add"); showResult(false,"<b>Erreur :</b> "+esc(j.error||"")); }
    }).catch(function(){setMode("add");showResult(false,"Service injoignable.");});
  }
  function closeAdd(doCleanup){
    if(doCleanup && staged){ post("/cancel",{slug:staged.slug,original_slug:editOrig,created:staged.created}); }
    staged=null; ov.classList.remove("open");
  }

  primary.addEventListener("click", function(){ if(mode==="add") doConfirm(); else runTest(); });
  Q("#av-cancel").addEventListener("click", function(){ closeAdd(true); });
  Q(".av-x").addEventListener("click", function(){ closeAdd(true); });
  ov.addEventListener("click", function(e){ if(e.target===ov) closeAdd(true); });
  Q("#av-platform").addEventListener("change", function(){ applyPreset(this.value); if(mode!=="test") setMode("test"); });
  Q("#av-vmode").addEventListener("change", function(){ updateVerifyLabel(); if(mode!=="test") setMode("test"); });
  Q("#av-cf").addEventListener("change", function(){ syncCfExclusive(); if(mode!=="test") setMode("test"); });
  Q("#av-curl").addEventListener("change", function(){ if(this.checked) Q("#av-cf").checked=false; syncCfExclusive(); if(mode!=="test") setMode("test"); });
  ov.querySelectorAll("input,textarea").forEach(function(inp){ if(inp.id==="av-name") return; inp.addEventListener("input", function(){ if(mode!=="test") setMode("test"); }); });

  /* ---------- CONFIRM générique ---------- */
  var cfYes=null;
  function askConfirm(msg, danger, onYes){
    cf.querySelector("#av-cf-msg").textContent=msg;
    var yes=cf.querySelector("#av-cf-yes"); yes.className="av-btn "+(danger?"danger":"go"); yes.textContent=danger?"Confirmer":"Oui";
    cfYes=onYes; cf.classList.add("open");
  }
  function closeConfirm(){cf.classList.remove("open");cfYes=null;}
  cf.querySelector("#av-cf-yes").addEventListener("click", function(){ var f=cfYes; closeConfirm(); if(f) f(); });
  cf.querySelector("#av-cf-no").addEventListener("click", closeConfirm);
  cf.querySelector(".av-x").addEventListener("click", closeConfirm);
  cf.addEventListener("click", function(e){ if(e.target===cf) closeConfirm(); });

  /* ---------- RENDU DU TABLEAU (liste réelle + stats fusionnées) ---------- */
  var tbody = document.getElementById("tbody");
  var updatedEl = document.getElementById("updated");

  var COL_UPLOAD=["upload"], COL_DOWN=["download"], COL_RATIO=["ratio"],
      COL_BONUS=["bonus","points","theias","credits","bonus_upload","gift_lvl","chocos","gold"],
      COL_SEED=["seed","seeds","seeding"],
      COL_RANG=["class","classe","rang","rank","role"];
  function deEnt(v){ return typeof v==="string" ? v.replace(/&nbsp;|&#160;|&#xa0;/gi," ").replace(/\u00a0/g," ").replace(/\s+/g," ").trim() : v; }
  function parseStats(str){ if(!str) return {};
    if(typeof str==="object"){ var o={}; Object.keys(str).forEach(function(k){o[k]=deEnt(str[k]);}); return o; }
    var r={};
    String(str).split("|").forEach(function(p){var i=p.indexOf(":"); if(i<0) return; r[p.slice(0,i).trim().toLowerCase()]=deEnt(p.slice(i+1).trim());}); return r; }
  function matchCol(k,cols){ return cols.some(function(c){ return k===c||k.indexOf(c)>=0; }); }

  function toNum(raw){ if(raw==null) return null;
    var s=String(raw).replace(/[\s\u00a0]/g,"").trim();
    if(!s||s==="—"||s==="-"||/^n\/?a$/i.test(s)) return null;
    if(s==="∞") return Infinity;
    if(s.indexOf(".")>=0 && s.indexOf(",")>=0){ s=s.replace(/,/g,""); }
    else if(s.indexOf(",")>=0){ var pa=s.split(","); s=(pa.length===2&&pa[1].length<=2)?(pa[0]+"."+pa[1]):s.replace(/,/g,""); }
    s=s.replace(/[^0-9.\-]/g,""); var n=parseFloat(s); return isNaN(n)?null:n; }
  function toBytes(raw){ if(raw==null) return null;
    var s=String(raw).replace(/\u00a0/g," ").trim();
    if(!s||s==="—"||s==="-"||/^n\/?a$/i.test(s)) return null;
    if(s==="∞") return Infinity;
    var m=s.match(/([\d.,\s]+)\s*([kmgtpe])?\s*i?\s*(?:b|o)\b/i);
    if(!m) return toNum(s);
    var num=toNum(m[1]); if(num==null) return null;
    var mult={"":1,k:1e3,m:1e6,g:1e9,t:1e12,p:1e15,e:1e18}[(m[2]||"").toLowerCase()]||1;
    return num*mult; }

  function rowStats(st){
    var stats=parseStats(st.stats); var up=null,dl=null,ra=null,bo=null,se=null,rang=null,oth=[];
    Object.keys(stats).forEach(function(k){ var v=stats[k];
      if(matchCol(k,COL_UPLOAD)&&!up) up=v;
      else if(matchCol(k,COL_DOWN)&&!dl) dl=v;
      else if(matchCol(k,COL_RATIO)&&!ra) ra=v;
      else if(matchCol(k,COL_BONUS)&&!bo) bo=v;
      else if(matchCol(k,COL_SEED)&&!se) se=v;
      else if(matchCol(k,COL_RANG)&&!rang){ if(v&&v!=="N/A") rang=v; }
      else if(v&&v!=="N/A") oth.push(k+": "+v);
    });
    return {up:up,dl:dl,ra:ra,bo:bo,se:se,rang:rang,oth:oth};
  }

  var WARN_TRI = '<span class="warn-tri" title="Hors ligne / échec de connexion">'+
    '<svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'+
    '<path d="M12 3 L22.5 21 H1.5 Z" fill="#e8543a" stroke="#b23a23" stroke-width="1.4" stroke-linejoin="round"/>'+
    '<rect x="11" y="9" width="2" height="6" rx="1" fill="#fff"/>'+
    '<circle cx="12" cy="17.7" r="1.15" fill="#fff"/></svg></span>';
  function statusIndicator(kind){
    if(kind==="ko") return WARN_TRI;
    var c = kind==="ok" ? "dot dot-live"
          : kind==="alert" ? "dot dot-alert dot-pulse"
          : kind==="wait" ? "dot dot-wait"
          : "dot dot-off";
    return '<span class="'+c+'"></span>';
  }

  // ---- tri des colonnes ----
  var sortState = { col:null, dir:1 };
  function colVal(site, byName, col){
    if(col==="name") return {t:"s", v:(site.name||"").toLowerCase(), empty:false};
    var st=byName[(site.name||"").toLowerCase()];
    if(col==="date"){ var iso=st&&st.last_ok; var d=iso?Date.parse(iso):NaN; return {t:"n", v:isNaN(d)?null:d, empty:isNaN(d)}; }
    var strCol=(col==="rang"||col==="autres");
    if(site.enabled===false) return {t:(strCol?"s":"n"), v:(strCol?"":null), empty:true};
    if(!st || !st.ok) return {t:(strCol?"s":"n"), v:(strCol?"":null), empty:true};
    var rs=rowStats(st);
    if(col==="rang"){ var r=rs.rang; return {t:"s", v:(r||"").toLowerCase(), empty:!r}; }
    if(col==="autres"){ var o=(rs.oth&&rs.oth.length)?rs.oth.join(" | "):""; return {t:"s", v:o.toLowerCase(), empty:!o}; }
    var raw = col==="upload"?rs.up : col==="download"?rs.dl : col==="ratio"?rs.ra : col==="bonus"?rs.bo : col==="seed"?rs.se : null;
    var n=(col==="upload"||col==="download")?toBytes(raw):toNum(raw);
    return {t:"n", v:n, empty:(n==null)};
  }
  function applySort(sites, byName){
    if(!sortState.col) return sites;
    var arr=sites.slice(), col=sortState.col, dir=sortState.dir;
    arr.sort(function(a,b){
      var va=colVal(a,byName,col), vb=colVal(b,byName,col);
      if(va.empty&&vb.empty) return 0;     // valeurs absentes toujours en bas
      if(va.empty) return 1;
      if(vb.empty) return -1;
      if(va.t==="s"){ var c=va.v.localeCompare(vb.v); return c<0?-dir : c>0?dir : 0; }
      var na=va.v, nb=vb.v;
      return na<nb?-dir : na>nb?dir : 0;
    });
    return arr;
  }
  function normNum(raw){ if(raw==null) return raw; var s=String(raw).trim();
    if(s===""||s==="—"||s==="-"||s==="N/A"||s==="∞") return s; return s; }
  function fmtDate(iso){ if(!iso) return null; var m=String(iso).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/); return m?(m[3]+"/"+m[2]+"/"+m[1]+" "+m[4]+":"+m[5]):iso; }
  function placeholder(name){ var l=(name||"?").charAt(0).toUpperCase();
    var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#6b6560"/><text x="8" y="12" font-family="sans-serif" font-size="10" font-weight="700" fill="white" text-anchor="middle">'+l+'</text></svg>';
    return "data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svg))); }
  function cell(val,sec){ var cls=sec?"col-secondary ":""; return val?'<td class="'+cls+'">'+esc(normNum(val))+'</td>':'<td class="'+cls+'na">—</td>'; }

  function actionsCell(info){
    var td=document.createElement("td"); td.style.textAlign="right"; td.style.whiteSpace="nowrap";
    var wrap=document.createElement("span"); wrap.className="av-actions";
    var t=document.createElement("button"); t.type="button"; t.className="av-act "+(info.enabled?"on":"off");
    t.innerHTML=ICON.power; t.title=info.enabled?"Désactiver":"Activer";
    t.addEventListener("click",function(ev){ev.stopPropagation();
      askConfirm((info.enabled?"Désactiver":"Activer")+" « "+info.name+" » ?", false, function(){ post("/toggle",{slug:info.slug}).then(refresh); });});
    var e=document.createElement("button"); e.type="button"; e.className="av-act ed"; e.innerHTML=ICON.edit; e.title="Éditer";
    e.addEventListener("click",function(ev){ev.stopPropagation(); openEdit(info.slug);});
    var ins=document.createElement("button"); ins.type="button"; ins.className="av-act"; ins.innerHTML=ICON.inspect; ins.title="Inspecter (voir ce que le bot reçoit)";
    ins.addEventListener("click",function(ev){ev.stopPropagation(); openInspect(info.slug, info.name);});
    var d=document.createElement("button"); d.type="button"; d.className="av-act de"; d.innerHTML=ICON.trash; d.title="Supprimer";
    d.addEventListener("click",function(ev){ev.stopPropagation();
      askConfirm("Supprimer « "+info.name+" » ? Cette action est définitive.", true, function(){ post("/delete",{slug:info.slug}).then(refresh); });});
    wrap.appendChild(t); wrap.appendChild(e); wrap.appendChild(ins); wrap.appendChild(d); td.appendChild(wrap); return td;
  }
  window.mlIcoFallback = function(img){ var n = img.getAttribute("data-ico"); img.removeAttribute("data-ico"); if(n){ img.src = n; return; } img.onerror = null; img.src = img.getAttribute("data-ph") || ""; };
  function nameCell(name, url, kind, alert){
    var slug=(name||"").toLowerCase();
    var bust=iconBust?("?v="+iconBust):"";
    var proto=/^https?:/.test(url||"")?url:("https://"+(url||""));
    var mp=alert?'<span class="mp-flag" title="'+esc(alert)+'">MP</span>':'';
    return '<td class="left"><div class="site-name">'+statusIndicator(kind)+
      '<img class="favicon" src="icones/'+encodeURIComponent(slug)+'.png'+bust+'" '+
      'data-ico="'+esc('icones/'+encodeURIComponent(slug)+'.ico'+bust)+'" data-ph="'+esc(placeholder(name))+'" onerror="mlIcoFallback(this)">'+
      '<a href="'+esc(proto)+'" target="_blank" rel="noopener">'+esc(name)+'</a>'+mp+'</div></td>';
  }

  /* v154 : texte de l'info-bulle d'authentification d'une ligne. Le mode vient de /sites
     (deduit de la config reelle), le diagnostic « session expiree » du motif d'echec
     remonte dans status.json par le patch MALINOIS-LOGIN-PAGE. */
  function authTip(site, st){
    var a=(site&&site.auth)||"form";
    var t = a==="cookie" ? "Authentification : cookies de session"
          : a==="key"    ? "Authentification : clé privée (Playwright)"
          :                "Authentification : identifiants (POST)";
    if(a==="cookie"){
      t += site.cookies_at ? "\nDernier import : "+new Date(site.cookies_at*1000).toLocaleString()
                           : "\nAucun fichier de cookies trouvé.";
    }
    if(st && !st.ok && /reimporter les cookies/i.test(st.msg||"")){
      t += "\n⚠ Session expirée — réimporte les cookies (F12 → Stockage → Cookies, valeurs complètes).";
    }
    return t;
  }

  function renderRows(sites, status){
    var byName={}; ((status&&status.sites)||[]).forEach(function(s){ byName[(s.name||"").toLowerCase()]=s; });
    sites = applySort(sites, byName);
    tbody.innerHTML="";
    if(!sites.length){ tbody.innerHTML='<tr><td class="left" colspan="10" style="color:var(--dim);font-style:italic">Aucun site. Clique sur + pour en ajouter un.</td></tr>'; return; }
    sites.forEach(function(site){
      var st=byName[(site.name||"").toLowerCase()] || null;
      var info={slug:site.slug,name:site.name,enabled:site.enabled!==false};
      var tr=document.createElement("tr");
      var disabled = site.enabled===false;
      var kind = disabled?"off":(!st?"wait":(!st.ok?"ko":(st.alert?"alert":"ok")));
      var html = nameCell(site.name, (st&&st.url)||site.url, kind, (st&&!disabled)?st.alert:null);
      if(disabled){ tr.className="row-disabled"; html+='<td class="left off-info" colspan="8">Désactivé</td>'; }
      else if(!st){ tr.className="row-ko"; html+='<td class="left off-info" colspan="8" style="font-style:italic">En attente de la première visite…</td>'; }
      else if(!st.ok){ tr.className="row-ko"; var last=fmtDate(st.last_ok);
        html+='<td class="left ko-info" colspan="7">'+(last?("Échec — dernière connexion le "+last):"Échec — aucune connexion réussie")+'</td>'
            + cell(fmtDate(st.last_ok),true); }
      else {
        var rs=rowStats(st);
        html+=cell(rs.up,false)+cell(rs.dl,true)+cell(rs.ra,false)+cell(rs.bo,true)+cell(rs.se,true)
            + cell(rs.rang,false)+cell(rs.oth.length?rs.oth.join(" | "):null,true)+cell(fmtDate(st.last_ok),true);
      }
      tr.innerHTML=html;
      /* v154 : mode d'authentification en info-bulle (+ motif d'echec sur la ligne rouge).
         Pose en DOM et non dans le HTML : esc() n'echappe pas les guillemets, un nom de site
         ou un motif d'erreur en contenant casserait l'attribut title. */
      var nm=tr.querySelector(".site-name");
      if(nm){
        nm.title=authTip(site, st);
        if(site.auth==="cookie"){
          var expired=!!(st && !st.ok && /reimporter les cookies/i.test(st.msg||""));
          var fl=document.createElement("span");
          fl.className="ck-flag"+(expired?" expired":""); fl.textContent=expired?"🍪⚠":"🍪";
          fl.title=nm.title; nm.appendChild(fl);
        }
      }
      var koc=tr.querySelector(".ko-info");
      if(koc && st && st.msg) koc.title=st.msg;
      tr.appendChild(actionsCell(info));
      tbody.appendChild(tr);
    });
  }

  // câblage du tri sur les en-têtes
  var lastSites=[], lastStatus={};
  var iconBust=0;
  function rerender(){ renderRows(lastSites, lastStatus); }
  function updateSortArrows(){
    document.querySelectorAll("thead th[data-col]").forEach(function(th){
      var a=th.querySelector(".sort-arrow"); th.classList.remove("sorted");
      if(th.getAttribute("data-col")===sortState.col){ th.classList.add("sorted"); if(a) a.textContent=sortState.dir>0?" ▲":" ▼"; }
      else if(a){ a.textContent=""; }
    });
  }
  function wireSort(){
    document.querySelectorAll("thead th[data-col]").forEach(function(th){
      th.classList.add("av-sortable");
      if(!th.querySelector(".sort-arrow")){ var a=document.createElement("span"); a.className="sort-arrow"; th.appendChild(a); }
      th.addEventListener("click", function(){
        var col=th.getAttribute("data-col");
        if(sortState.col===col){ sortState.dir=-sortState.dir; }
        else { sortState.col=col; sortState.dir=(col==="name")?1:-1; }
        updateSortArrows(); rerender();
      });
    });
  }

  function syncLogos(sites){
    var pairs=[];
    (sites||[]).forEach(function(s){
      var url=(s.url||"").toLowerCase(), best=null;
      TRACKERS.forEach(function(t){ if(t.lg&&t.d&&url.indexOf(t.d.toLowerCase())>=0){ if(!best||t.d.length>best.d.length) best=t; }});
      if(best) pairs.push({key:(s.name||"").toLowerCase(), logo:best.id});
    });
    var sig = JSON.stringify(pairs);   // v201 : envoyé seulement quand la liste change (plus toutes les 30 s)
    if(pairs.length && sig!==syncLogos.last){ syncLogos.last = sig; post("/logosync",{pairs:pairs}).catch(function(){ syncLogos.last = ""; }); }
  }

  var refreshing=false;
  function refresh(silent){
    if(refreshing) return; refreshing=true;
    var _t0=Date.now();
    if(!silent && brand) brand.classList.add("refreshing");
    if(!silent && updatedEl) updatedEl.innerHTML='<span class="av-spin"></span>Actualisation…';
    Promise.all([
      fetch("/sites").then(function(r){return r.json();}).catch(function(){return null;}),
      fetch("status.json?_="+Date.now()).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;})
    ]).then(function(res){
      var sites=((res[0]&&res[0].sites)||[]);
      var status=res[1]||{};
      lastSites=sites; lastStatus=status;
      if(tbody && tbody.offsetParent) renderRows(sites, status);   // v201 : l'ancien tableau caché n'est plus reconstruit
      try{ mlData(sites, status); }catch(e){ try{ console.error(e); }catch(_){} }
      browserNotifyCheck(status);
      syncLogos(sites);
    }).catch(function(){}).then(function(){
      function _done(){
        refreshing=false;
        if(brand) brand.classList.remove("refreshing");
        if(updatedEl){
          var u=new Date().toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
          updatedEl.textContent="Actualisé : "+u;
        }
      }
      var _dt=Date.now()-_t0;
      if(!silent && _dt<600){ setTimeout(_done, 600-_dt); } else { _done(); }
    });
  }

  bAdd.addEventListener("click", openAdd);
  wireSort();
  document.addEventListener("keydown", function(e){ if(e.key==="Escape"){
    if(iov.classList.contains("open")) closeInspect();
    else if(cf.classList.contains("open")) closeConfirm();
    else if(ov.classList.contains("open")) closeAdd(true); }});      // v171 : la Configuration est une page (pas fermée par Échap)

  /* ================= v159 : SOCLE DE LA REFONTE (tranche 0) =================
     Jetons de design (maquette v25), thèmes clair / sombre / système, 4 accents (+ l'accent
     personnalisé existant), polices hébergées sur le serveur, nouvel en-tête et pages.
     Rien n'est retiré : le tableau devient la page « Sites », les Paramètres deviennent
     « Configuration ». Réglages d'interface : settings.ui côté serveur (jamais de secret),
     recopiés dans localStorage['malinois-ui'] pour éviter un éclair au chargement.
     Les variables de la refonte sont préfixées --m- : les anciennes (--bg, --ok…) les suivent. */
  var ML_ACCENTS = {
    ambre:    {nom:"Ambre",    clair:["#7C500A","#5E3B05","#E8D8B4","#F8F4EA"], sombre:["#C98A2B","#C98A2B","#2B2112","#0E0C09"]},
    indigo:   {nom:"Indigo",   clair:["#2B3A67","#202C52","#D5D9EC","#F8F4EA"], sombre:["#7B8BCB","#7B8BCB","#1B2038","#0E0C09"]},
    foret:    {nom:"Forêt",    clair:["#1E5C46","#154734","#CFE3D8","#F8F4EA"], sombre:["#4C9A78","#4C9A78","#12291F","#0E0C09"]},
    bordeaux: {nom:"Bordeaux", clair:["#7A2E3A","#5E2029","#EBD3D7","#F8F4EA"], sombre:["#C07A86","#C07A86","#2E1A1E","#0E0C09"]}
  };
  var ML_UI_DEF = {schema:1, theme:null, accent:"ambre", density:"confortable", anim:true};
  var ML_PAGES = [["accueil","Accueil"],["sites","Sites"],["calendrier","Calendrier"],["statistiques","Statistiques"]];
  var ML_DEFAULT = "sites";   // l'accueil arrive à la tranche 1
  var ML_SVG = {
    sun:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sync:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>',
    plus:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
  };

  var mlRouteHooks = [], mlDataHooks = [], mlUiHooks = [];   // v161 : rendus des pages ajoutées par les tranches suivantes
  var mlStyle = document.createElement("style");
  mlStyle.id = "ml-style";
  mlStyle.textContent = `
  @font-face{font-family:'Inter';font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/inter-latin-wght-normal.woff2) format('woff2-variations'),url(/fonts/inter-latin-wght-normal.woff2) format('woff2')}
  @font-face{font-family:'Space Grotesk';font-style:normal;font-weight:300 700;font-display:swap;src:url(/fonts/space-grotesk-latin-wght-normal.woff2) format('woff2-variations'),url(/fonts/space-grotesk-latin-wght-normal.woff2) format('woff2')}
  html.ml{--m-bg:#EDE7DA;--m-panel:#F8F4EA;--m-line:#D8CFBC;--m-track:#E4DCC9;--m-fg:#1D160C;--m-muted:#5F5240;
    --m-blue:#1F4466;--m-teal:#175C4E;--m-ok:#17603B;--m-ok-bg:#D4E6D9;--m-bad:#8F2018;--m-bad-bg:#F0D4D0;--m-hover:#F2EDE0;
    --bg:var(--m-bg);--border:var(--m-line);--text:var(--m-fg);--dim:var(--m-muted);--ko:var(--m-bad);--good:var(--m-ok);
    --alert:var(--m-accent);--row-ko-bg:var(--m-bad-bg);--row-hover:var(--m-hover);color-scheme:light}
  html.ml.av-dark{--m-bg:#0E0C09;--m-panel:#16130E;--m-line:#2A241B;--m-track:#221D15;--m-fg:#EDE4D3;--m-muted:#A39880;
    --m-blue:#3C6FA0;--m-teal:#278069;--m-ok:#4CB783;--m-ok-bg:#12261B;--m-bad:#E0675B;--m-bad-bg:#2E1512;--m-hover:#1B1711;color-scheme:dark}
  html.ml body{margin:0;padding:0;background:var(--m-bg);color:var(--m-fg);font-family:'Inter',system-ui,sans-serif;font-size:15px}
  html.ml body>header{display:none}
  html.ml button,html.ml input,html.ml select,html.ml textarea{font-family:inherit}
  html.ml button:focus-visible,html.ml a:focus-visible,html.ml input:focus-visible,html.ml select:focus-visible,
  html.ml textarea:focus-visible,html.ml [tabindex]:focus-visible{outline:2px solid var(--m-accent);outline-offset:2px}
  .ml-wrap{max-width:1440px;margin:0 auto;padding:16px 32px 64px;display:flex;flex-direction:column;gap:24px;box-sizing:border-box}
  .ml-head{display:flex;align-items:center;gap:12px 20px;flex-wrap:wrap;min-height:64px;padding-bottom:8px;border-bottom:1px solid var(--m-line)}
  .ml-brand{display:inline-flex;align-items:center;gap:12px;border:0;background:transparent;padding:0;color:inherit;cursor:pointer;min-height:44px}
  .ml-logo{height:52px;width:auto;display:block}
  .ml-word{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:18px;letter-spacing:.28em;text-transform:uppercase}
  .ml-nav{display:flex;gap:4px;flex-wrap:wrap;flex-grow:1}
  .ml-tab{min-height:44px;padding:0 16px;border:0;border-bottom:2px solid transparent;background:transparent;font-size:15px;font-weight:500;color:var(--m-muted);cursor:pointer}
  .ml-tab:hover{color:var(--m-fg)}
  .ml-tab[aria-current=page]{color:var(--m-fg);border-bottom-color:var(--m-accent);font-weight:600}
  .ml-acts{display:flex;gap:8px;align-items:center}
  .ml-ico{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:1px solid var(--m-line);border-radius:6px;background:var(--m-panel);color:var(--m-muted);cursor:pointer}
  .ml-ico:hover{background:var(--m-accent-bg);color:var(--m-accent-ink)}
  #ml-logout:hover{background:var(--m-bad-bg);color:var(--m-bad)}
  .ml-ico[hidden]{display:none}
  .ml-busy svg{animation:ml-spin 1s linear infinite}
  @keyframes ml-spin{to{transform:rotate(360deg)}}
  .ml-chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:8px;font-size:14px;font-weight:500;border:1px solid var(--m-line);background:transparent;color:var(--m-fg);cursor:pointer}
  .ml-chip:hover{border-color:var(--m-accent)}
  .ml-chip.on,.ml-chip[aria-pressed=true]{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  .ml-chip svg{flex-shrink:0}
  .ml-page{display:flex;flex-direction:column;gap:24px}
  .ml-page[hidden]{display:none}
  .ml-ph{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap}
  .ml-ph>div{flex-grow:1;display:flex;flex-direction:column;gap:4px}
  .ml-h1{margin:0;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:30px;letter-spacing:-.01em}
  .ml-h3{margin:0;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:17px}
  .ml-lab{font-size:13px;color:var(--m-muted)}
  html.ml #updated{font-size:13px;color:var(--m-muted);margin:0;min-height:0}
  html.ml #app-ver{opacity:1;padding:0}
  .ml-card{background:var(--m-panel);border:1px solid var(--m-line);border-radius:10px;padding:20px 22px;display:flex;flex-direction:column;gap:12px}
  .ml-soon p{margin:0;color:var(--m-muted);line-height:1.5;max-width:70ch}
  .ml-foot{font-size:12px;color:var(--m-muted);text-align:center;font-variant-numeric:tabular-nums}
  .ml-toast{position:fixed;right:24px;bottom:24px;z-index:10001;padding:8px 14px;border-radius:5px;background:var(--m-fg);color:var(--m-bg);font-size:13px;font-weight:600;opacity:0;transition:opacity .2s;pointer-events:none}
  .ml-toast.show{opacity:1}
  /* Page Sites : le tableau existant, rhabillé */
  html.ml .ml-tablecard{padding:6px 22px 10px;overflow-x:auto}
  html.ml .ml-tablecard table{font-variant-numeric:tabular-nums}
  html.ml .ml-tablecard th{color:var(--m-muted);font-size:12px;font-weight:600;letter-spacing:.08em;border-bottom-color:var(--m-line);padding-top:12px}
  html.ml .ml-tablecard th.sorted,html.ml .ml-tablecard th.av-sortable:hover{color:var(--m-fg)}
  html.ml .ml-tablecard td{color:var(--m-fg);border-bottom-color:var(--m-line);height:52px;padding-top:4px;padding-bottom:4px;font-size:15px}
  html.ml[data-density=compacte] .ml-tablecard td{height:40px;padding-top:2px;padding-bottom:2px;font-size:14px}
  html.ml .ml-tablecard tbody tr:hover td{background:var(--m-hover)!important}
  html.ml .ml-tablecard td.na{color:var(--m-muted)!important;opacity:.6}
  html.ml .ml-tablecard a{color:var(--m-fg)}
  html.ml .av-act{width:44px;height:44px;border-radius:6px;background:transparent;border:1px solid transparent;color:var(--m-muted)}
  html.ml .av-act.on{color:var(--m-ok)}
  html.ml .av-act.ed{color:var(--m-blue)}
  html.ml .av-act.de{color:var(--m-bad)}
  html.ml .av-actions{gap:2px}
  html.ml .av-actions .av-act:hover{background:var(--m-accent-bg);color:var(--m-accent-ink);border-color:transparent}
  html.ml .av-actions .av-act.de:hover{background:var(--m-bad-bg);color:var(--m-bad)}
  /* Fenêtres existantes (ajout, édition, inspecteur, confirmation) */
  html.ml .av-overlay{background:rgba(14,12,9,.62)}
  html.ml .av-modal{background:var(--m-panel);color:var(--m-fg);border-color:var(--m-line);border-radius:10px;font-family:'Inter',system-ui,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,.35)}
  html.ml .av-head,html.ml .av-foot,html.ml .av-adv{border-color:var(--m-line)}
  html.ml .av-head h2{color:var(--m-fg);font-family:'Space Grotesk',sans-serif}
  html.ml .av-field label,html.ml .av-hint,html.ml .av-check small,html.ml .av-x,html.ml .av-authopt small,html.ml .av-ac-item span{color:var(--m-muted)}
  html.ml .av-x:hover{color:var(--m-fg)}
  html.ml .av-field input:not([type=radio]):not([type=checkbox]):not([type=color]):not([type=file]),html.ml .av-field select,html.ml .av-field textarea{background:var(--m-bg);border-color:var(--m-line);color:var(--m-fg);border-radius:6px;min-height:44px;box-sizing:border-box}
  html.ml .av-field input:focus,html.ml .av-field select:focus,html.ml .av-field textarea:focus{border-color:var(--m-accent)}
  html.ml .av-check,html.ml .av-check span,html.ml .av-ac-item b,html.ml .av-msg{color:var(--m-fg)}
  html.ml .av-check input[type=checkbox]{border-color:var(--m-line)}
  html.ml .av-check input[type=checkbox]:checked{background:var(--m-accent);border-color:var(--m-accent)}
  html.ml .av-check input[type=checkbox]:checked::after{border-color:var(--m-onaccent)}
  html.ml .av-authopt{border-color:var(--m-line);background:transparent}
  html.ml .av-authopt.on{border-color:var(--m-accent);background:var(--m-accent-bg)}
  html.ml .av-adv>summary,html.ml .av-ac-tag,html.ml .av-summary .av-chg,html.ml #av-manual{color:var(--m-accent-ink)!important}
  html.ml .av-ac{background:var(--m-panel);border-color:var(--m-line)}
  html.ml .av-ac-item:hover,html.ml .av-ac-item.hl{background:var(--m-hover)}
  html.ml .av-summary{background:var(--m-ok-bg);border-color:var(--m-ok)}
  html.ml .av-summary b{color:var(--m-fg)} html.ml .av-summary span{color:var(--m-muted)}
  html.ml .av-btn{border-radius:8px;min-height:44px;font-family:inherit}
  html.ml .av-btn.ghost,html.ml .av-btn.save,html.ml .av-btn.go,html.ml .av-btn.test{background:transparent;border-color:var(--m-line);color:var(--m-fg)}
  html.ml .av-btn.ghost:hover,html.ml .av-btn.save:hover,html.ml .av-btn.go:hover,html.ml .av-btn.test:hover{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  html.ml .av-btn.danger,html.ml .av-btn.fail{background:var(--m-bad);border-color:var(--m-bad);color:#fff}
  html.ml .av-result.ok{background:var(--m-ok-bg);border-color:var(--m-ok);color:var(--m-ok)}
  html.ml .av-result.ko{background:var(--m-bad-bg);border-color:var(--m-bad);color:var(--m-bad)}
  html.ml .av-result pre{color:var(--m-fg)}
  html.ml .av-fav img{border-color:var(--m-line);background:var(--m-bg)}
  html.ml input[type=file]::file-selector-button{border-color:var(--m-line);color:var(--m-fg);min-height:40px}
  html.ml input[type=file]::file-selector-button:hover{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  /* Configuration (les Paramètres existants, en plein écran) */
  html.ml .cfg-page{background:var(--m-bg);color:var(--m-fg)}
  html.ml .cfg-side{border-right-color:var(--m-line);border-bottom-color:var(--m-line)}
  html.ml .cfg-brand{color:var(--m-fg);font-family:'Space Grotesk',sans-serif;letter-spacing:.2em}
  html.ml .cfg-tab{min-height:44px;border-radius:8px;font-size:15px;color:var(--m-muted)}
  html.ml .cfg-tab:not(.active):hover{background:var(--m-hover);color:var(--m-fg);border-color:transparent}
  html.ml .cfg-tab.active,html.ml .cfg-tab.active:hover{background:var(--m-accent);color:var(--m-onaccent)}
  html.ml .cfg-sec h2{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:24px}
  html.ml .cfg-row,html.ml .al-block{background:var(--m-panel);border-color:var(--m-line)}
  html.ml .cfg-toolrow select{background:var(--m-panel);color:var(--m-fg);border-color:var(--m-line);min-height:44px}
  html.ml #se-css,html.ml .cfg-pre:not(#lg-out){background:var(--m-panel);color:var(--m-fg);border-color:var(--m-line)}
  html.ml .av-ct-item>label{color:var(--m-fg)}
  html.ml .av-sw-track{background:var(--m-track);border-color:var(--m-line);border-radius:6px}
  html.ml .av-sw-thumb{border-radius:3px}
  html.ml .av-switch input:checked + .av-sw-track{background:var(--m-accent)}
  /* Apparence : réglages de la refonte */
  .ml-set{display:flex;flex-direction:column;gap:14px;margin:0 0 22px;padding:18px 20px;border:1px solid var(--m-line);border-radius:10px;background:var(--m-panel)}
  .ml-setrow{display:flex;align-items:center;gap:10px 18px;flex-wrap:wrap}
  .ml-setlab{min-width:150px;font-weight:600;font-size:14px}
  .ml-chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  .ml-swatch{width:44px;height:44px;padding:0;border-radius:8px;border:2px solid var(--m-panel);outline:2px solid transparent;cursor:pointer}
  .ml-swatch[aria-pressed=true]{outline-color:var(--m-fg)}
  .ml-sw{width:46px;height:26px;padding:0;border-radius:6px;border:1px solid var(--m-line);background:var(--m-track);position:relative;cursor:pointer;flex-shrink:0;transition:background .2s}
  .ml-sw::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:3px;background:var(--m-muted);transition:transform .2s cubic-bezier(.3,1.4,.5,1),background .2s}
  .ml-sw[aria-checked=true]{background:var(--m-accent);border-color:var(--m-accent)}
  .ml-sw[aria-checked=true]::after{transform:translateX(20px);background:var(--m-onaccent)}
  .ml-swbox{display:inline-flex;align-items:center;min-height:44px;cursor:pointer}
  /* Animations : réglage « Animations » et préférence système */
  html.ml[data-motion=off] .dot-live,html.ml[data-motion=off] .dot-pulse,html.ml[data-motion=off] .dot-wait,
  html.ml[data-motion=off] .warn-tri,html.ml[data-motion=off] .mp-flag,html.ml[data-motion=off] .ml-busy svg{animation:none!important}
  html.ml[data-motion=off] .ml-sw,html.ml[data-motion=off] .ml-sw::after,html.ml[data-motion=off] .ml-toast{transition:none!important}
  @media (prefers-reduced-motion: reduce){
    html.ml .dot-live,html.ml .dot-pulse,html.ml .dot-wait,html.ml .warn-tri,html.ml .mp-flag,html.ml .ml-busy svg{animation:none!important}
    html.ml .ml-sw,html.ml .ml-sw::after,html.ml .ml-toast{transition:none!important}}
  @media (max-width:900px){
    .ml-wrap{padding:12px 14px 48px;gap:18px}
    .ml-nav{order:3;width:100%;flex-wrap:nowrap;overflow-x:auto;gap:0}
    .ml-tab{padding:0 10px;font-size:14px;flex-shrink:0}
    .ml-acts{margin-left:auto}
    .ml-chip .ml-cfglab{display:none}
    .ml-h1{font-size:24px}
    html.ml .ml-tablecard{padding:4px 10px 8px}}`;
  document.head.appendChild(mlStyle);

  function mlUiFrom(s){
    var src = (s && s.ui && typeof s.ui==="object") ? s.ui : {}, u = {};
    Object.keys(src).forEach(function(k){ u[k]=src[k]; });            // clés des tranches suivantes : conservées
    Object.keys(ML_UI_DEF).forEach(function(k){ if(u[k]===undefined || u[k]===null) u[k]=ML_UI_DEF[k]; });
    if(["clair","sombre","systeme"].indexOf(u.theme)<0) u.theme = (s && s.dark) ? "sombre" : "clair";
    if(!ML_ACCENTS[u.accent] && u.accent!=="perso") u.accent = "ambre";
    if(u.density!=="compacte") u.density = "confortable";
    u.anim = (u.anim!==false);
    u.schema = 1;
    return u;
  }
  var mlMq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var mlUi = (function(){ try{ var c=JSON.parse(localStorage.getItem("malinois-ui")||"null"); if(c&&typeof c==="object") return mlUiFrom({ui:c}); }catch(e){} return null; })();
  function mlIsDark(){ var t = mlUi ? mlUi.theme : "clair"; return t==="systeme" ? !!(mlMq && mlMq.matches) : t==="sombre"; }
  function mlAccent(dark){
    if(mlUi && mlUi.accent==="perso"){
      var c = /^#[0-9a-fA-F]{6}$/.test(settings.accent||"") ? settings.accent : "#e0892b";
      return [c, c, "color-mix(in srgb, "+c+" 20%, transparent)", "#fff"];
    }
    return ML_ACCENTS[(mlUi && ML_ACCENTS[mlUi.accent]) ? mlUi.accent : "ambre"][dark ? "sombre" : "clair"];
  }
  var mlApply_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlApply(){ var r = mlApply_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlApply_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlApply", e); }catch(x){} } }); return r; }
  function mlApply_base(){
    if(!mlUi) return;
    var h = document.documentElement, dark = mlIsDark(), a = mlAccent(dark);
    h.classList.add("ml");
    h.classList.toggle("av-dark", dark);
    h.setAttribute("data-motion", mlUi.anim ? "on" : "off");
    h.setAttribute("data-density", mlUi.density);
    h.style.setProperty("--m-accent", a[0]); h.style.setProperty("--m-accent-ink", a[1]);
    h.style.setProperty("--m-accent-bg", a[2]); h.style.setProperty("--m-onaccent", a[3]);
    h.style.setProperty("--ok", a[0], "important");   // l'ancien code colore tout avec --ok
    var cb = document.getElementById("av-theme-cb"); if(cb) cb.checked = dark;
    var sd = document.getElementById("se-dark"); if(sd) sd.checked = dark;
    mlHeadSync(); mlApparenceSync();
    if(mlHome) mlHomeRender();   // v160 : les couleurs du graphique en anneau suivent le thème
    mlUiHooks.forEach(function(f){ try{ f(); }catch(e){ try{ console.error(e); }catch(_){} } });
  }
  var mlToastT = null;
  function mlToast(t){
    var e = document.getElementById("ml-toast"); if(!e) return;
    e.textContent = t; e.classList.add("show");
    clearTimeout(mlToastT); mlToastT = setTimeout(function(){ e.classList.remove("show"); }, 2600);
  }
  var mlSaveT = null;
  function mlSave(silent){
    try{ localStorage.setItem("malinois-ui", JSON.stringify(mlUi)); }catch(e){}
    settings.ui = mlUi; settings.dark = mlIsDark();
    clearTimeout(mlSaveT);
    mlSaveT = setTimeout(function(){
      var body = {ui: mlUi, dark: settings.dark};
      if(mlUi.accent==="perso" && /^#[0-9a-fA-F]{6}$/.test(settings.accent||"")) body.accent = settings.accent;
      post("/settings", body).then(function(j){
        if(j && j.ok){ if(!silent) mlToast("Réglage enregistré"); }
        else mlToast("Réglage non enregistré : " + ((j && j.error) || "erreur du serveur"));
      }).catch(function(){ mlToast("Réglage non enregistré : serveur injoignable"); });
    }, 300);
  }
  function mlSet(k, v){ if(!mlUi) mlUi = mlUiFrom(settings); mlUi[k] = v; mlApply(); mlSave(); }
  if(mlMq){
    var _mqf = function(){ if(mlUi && mlUi.theme==="systeme") mlApply(); };
    if(mlMq.addEventListener) mlMq.addEventListener("change", _mqf); else if(mlMq.addListener) mlMq.addListener(_mqf);
  }

  // --- Mise en page : en-tête, pages, pied ---
  var mlWrap = el('<div class="ml-wrap" id="ml-app"></div>');
  var mlHead = el('<header class="ml-head">'
    + '<button class="ml-brand" type="button" aria-label="Retour à la première page"><img class="ml-logo" alt=""><span class="ml-word">MALINOIS</span></button>'
    + '<nav class="ml-nav" aria-label="Pages"></nav>'
    + '<div class="ml-acts">'
    +   '<button class="ml-ico" id="ml-theme" type="button"></button>'
    +   '<button class="ml-ico" id="ml-sync" type="button" aria-label="Actualiser les données" title="Actualiser les données">'+ML_SVG.sync+'</button>'
    +   '<button class="ml-ico" id="ml-logout" type="button" aria-label="Se déconnecter" title="Se déconnecter" hidden>'+ICON.logout+'</button>'
    +   '<button class="ml-chip" id="ml-cfg" type="button">'+ICON.gear+'<span class="ml-cfglab">Configuration</span></button>'
    + '</div></header>');
  var mlNav = mlHead.querySelector(".ml-nav");
  ML_PAGES.forEach(function(p){
    var b = el('<button class="ml-tab" type="button"></button>');
    b.textContent = p[1]; b.setAttribute("data-page", p[0]);
    b.addEventListener("click", function(){ mlGo(p[0]); });
    mlNav.appendChild(b);
  });
  var mlMain = el('<main id="ml-main"></main>');
  function mlSoon(id, titre, texte){
    var s = el('<section class="ml-page" hidden><div class="ml-ph"><div><h1 class="ml-h1"></h1></div></div>'
      + '<div class="ml-card ml-soon"><h2 class="ml-h3">En préparation</h2><p></p></div></section>');
    s.setAttribute("data-page", id); s.querySelector(".ml-h1").textContent = titre; s.querySelector("p").textContent = texte;
    return s;
  }
  var mlSites = el('<section class="ml-page" data-page="sites" hidden>'
    + '<div class="ml-ph"><div><h1 class="ml-h1">Sites</h1><span class="ml-lab" id="ml-sites-sub"></span></div>'
    + '<button class="ml-chip on" id="ml-add" type="button">'+ML_SVG.plus+'Ajouter un site</button></div>'
    + '<div class="ml-card ml-tablecard"></div></section>');
  mlMain.appendChild(mlSoon("accueil", "Accueil", "L'accueil (indicateurs, aperçu des sites, tops, alertes) arrive avec la prochaine version. Tes sites sont dans l'onglet Sites."));
  mlMain.appendChild(mlSites);
  mlMain.appendChild(mlSoon("calendrier", "Calendrier", "Le calendrier des collectes arrive dans une prochaine version. Il s'appuiera sur l'historique réel des visites, que le bot enregistre déjà."));
  mlMain.appendChild(mlSoon("statistiques", "Statistiques", "Les statistiques et leurs graphiques arrivent dans une prochaine version, construits sur l'historique réel des visites."));
  var mlFoot = el('<footer class="ml-foot"></footer>');
  mlWrap.appendChild(mlHead); mlWrap.appendChild(mlMain); mlWrap.appendChild(mlFoot);
  document.body.insertBefore(mlWrap, document.body.firstChild);
  document.body.appendChild(el('<div class="ml-toast" id="ml-toast" role="status" aria-live="polite"></div>'));
  (function(){   // on déplace (sans les recréer) les éléments que l'ancien code met à jour
    var content = document.getElementById("content"); if(content) mlSites.querySelector(".ml-tablecard").appendChild(content);
    var upd = document.getElementById("updated"); if(upd) mlSites.querySelector("#ml-sites-sub").appendChild(upd);
    var ver = document.getElementById("app-ver"); if(ver) mlFoot.appendChild(ver);
    var err = document.getElementById("error"); if(err) mlSites.appendChild(err);
  })();

  function mlHeadSync(){
    var dark = mlIsDark(), tb = mlHead.querySelector("#ml-theme");
    tb.innerHTML = dark ? ML_SVG.sun : ML_SVG.moon;
    tb.setAttribute("aria-label", dark ? "Passer en thème clair" : "Passer en thème sombre"); tb.title = tb.getAttribute("aria-label");
    mlHead.querySelector(".ml-word").textContent = settings.name || "MALINOIS";
    var lg = mlHead.querySelector(".ml-logo"), want = "/malinois-logo.png?v=208";
    if(lg.getAttribute("data-src") !== want){
      lg.setAttribute("data-src", want); lg.style.visibility = "";
      lg.onerror = function(){ lg.style.visibility = "hidden"; };
      lg.src = want;
    }
    mlHead.querySelector("#ml-logout").hidden = !(authState.configured && authState.authed);
  }
  function mlPage(){ var m = (location.hash || "").match(/^#\/([a-z]+)(\/[^?#]+)?/), p = m ? m[1] : "";
    if(p==="site" && m[2]) return "site";   // v161 : page d'un site, #/site/<slug>
    if(p==="configuration") return p;       // v171 : la Configuration est une page
    return ML_PAGES.some(function(x){ return x[0]===p; }) ? p : ML_DEFAULT; }
  function mlRoute(){
    var p = mlPage();
    mlMain.querySelectorAll(".ml-page").forEach(function(s){ s.hidden = (s.getAttribute("data-page") !== p); });
    mlNav.querySelectorAll(".ml-tab").forEach(function(b){
      if(b.getAttribute("data-page") === (p==="site" ? "sites" : p)) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    mlRouteHooks.forEach(function(f){ try{ f(p); }catch(e){ try{ console.error(e); }catch(_){} } });
  }
  function mlGo(p){ if(location.hash !== "#/" + p) location.hash = "#/" + p; else mlRoute(); }
  window.addEventListener("hashchange", mlRoute);
  mlHead.querySelector(".ml-brand").addEventListener("click", function(){ mlGo(ML_DEFAULT); refresh(); });
  mlHead.querySelector("#ml-theme").addEventListener("click", function(){ mlSet("theme", mlIsDark() ? "clair" : "sombre"); });
  mlHead.querySelector("#ml-sync").addEventListener("click", function(){
    var b = this; b.classList.add("ml-busy"); b.disabled = true;
    refresh(); setTimeout(function(){ b.classList.remove("ml-busy"); b.disabled = false; }, 900);
  });
  mlHead.querySelector("#ml-logout").addEventListener("click", function(){ post("/auth/logout",{}).then(function(){ location.reload(); }); });
  mlHead.querySelector("#ml-cfg").addEventListener("click", openSettings);
  mlSites.querySelector("#ml-add").addEventListener("click", openAdd);

  // --- Configuration › Apparence : thème, accent, densité, animations ---
  var mlApp = el('<div class="ml-set" id="ml-apparence">'
    + '<div class="ml-setrow"><span class="ml-setlab" id="ml-l-theme">Thème</span><div class="ml-chips" role="group" aria-labelledby="ml-l-theme" data-k="theme"></div></div>'
    + '<div class="ml-setrow"><span class="ml-setlab" id="ml-l-acc">Couleur d\'accent</span><div class="ml-chips" role="group" aria-labelledby="ml-l-acc" data-k="accent"></div></div>'
    + '<div class="ml-setrow"><span class="ml-setlab" id="ml-l-den">Densité</span><div class="ml-chips" role="group" aria-labelledby="ml-l-den" data-k="density"></div></div>'
    + '<div class="ml-setrow"><span class="ml-setlab" id="ml-l-anim">Animations</span><span class="ml-swbox"><button class="ml-sw" type="button" role="switch" aria-labelledby="ml-l-anim" id="ml-anim"></button></span></div>'
    + '<p class="av-hint" style="margin:0">Ces réglages s\'appliquent tout de suite, sans « Enregistrer ». « Personnalisée » reprend la couleur choisie plus bas.</p>'
    + '</div>');
  function mlChoice(k, v, label){
    var b = el('<button class="ml-chip" type="button"></button>'); b.textContent = label; b.setAttribute("data-v", v);
    b.addEventListener("click", function(){ mlSet(k, v); });
    mlApp.querySelector('[data-k="'+k+'"]').appendChild(b);
  }
  [["clair","Clair"],["sombre","Sombre"],["systeme","Système"]].forEach(function(o){ mlChoice("theme", o[0], o[1]); });
  Object.keys(ML_ACCENTS).forEach(function(k){
    var b = el('<button class="ml-swatch" type="button"></button>'); b.setAttribute("data-v", k);
    b.setAttribute("aria-label", ML_ACCENTS[k].nom); b.title = ML_ACCENTS[k].nom;
    b.addEventListener("click", function(){ mlSet("accent", k); });
    mlApp.querySelector('[data-k="accent"]').appendChild(b);
  });
  mlChoice("accent", "perso", "Personnalisée");
  [["confortable","Confortable"],["compacte","Compacte"]].forEach(function(o){ mlChoice("density", o[0], o[1]); });
  mlApp.querySelector("#ml-anim").addEventListener("click", function(){ mlSet("anim", !(mlUi && mlUi.anim)); });
  (function(){
    var sec = sov.querySelector('section[data-sec="apparence"]'); if(!sec) return;
    var h2 = sec.querySelector("h2"); sec.insertBefore(mlApp, h2 ? h2.nextSibling : sec.firstChild);
    var sd = SQ("#se-dark"); var it = sd && sd.closest(".av-ct-item"); if(it) it.style.display = "none";   // remplacé par « Thème »
    var lab = sov.querySelector('label[for="se-accent"]'); if(lab) lab.textContent = "Accent personnalisé";
    SQ("#se-accent").addEventListener("input", function(){
      settings.accent = this.value; if(mlUi){ mlUi.accent = "perso"; mlApply(); mlSave(); } });
  })();
  function mlApparenceSync(){
    if(!mlUi) return;
    var dark = mlIsDark();
    mlApp.querySelectorAll("[data-k]").forEach(function(g){
      var k = g.getAttribute("data-k");
      g.querySelectorAll("[data-v]").forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === String(mlUi[k]))); });
    });
    mlApp.querySelectorAll(".ml-swatch").forEach(function(b){ b.style.background = ML_ACCENTS[b.getAttribute("data-v")][dark ? "sombre" : "clair"][0]; });
    mlApp.querySelector("#ml-anim").setAttribute("aria-checked", String(!!mlUi.anim));
  }

  if(!mlUi) mlUi = mlUiFrom(null);   // premier passage : thème clair en attendant /settings
  mlRoute();
  mlApply();    // depuis la copie locale, en attendant /settings

  /* ================= v160 : ACCUEIL (tranche 1) =================
     Grille de blocs pilotée par ui.layout ({k, on, span, rows}), comme la maquette.
     Uniquement des valeurs MESURÉES (status.json) : un bloc dont la donnée n'existe pas encore
     (calendrier, progression, torrents, Radarr/Sonarr…) n'est pas affiché du tout.
     Unités : To/Go = 1e12/1e9, Tio/Gio = 2^40/2^30 ; affichage en To/Go, à la française. */
  var ML_LAYOUT_DEF = [
    {k:"alerts",span:12,on:true}, {k:"kpis",span:12,on:true}, {k:"sites",span:6,rows:2,on:true},
    {k:"calendar",span:6,on:true}, {k:"dl",span:6,on:true}, {k:"queue",span:6,on:true},
    {k:"topUp",span:6,on:true}, {k:"topRatio",span:6,on:true}, {k:"gain",span:6,on:true},
    {k:"upBars",span:6,on:false}, {k:"ratioBars",span:6,on:false}, {k:"donut",span:4,on:false},
    {k:"seed",span:4,on:false}, {k:"ranks",span:12,on:false}, {k:"recent",span:6,on:false}, {k:"topSeeded",span:6,on:false}
  ];
  var ML_PALETTE = {clair:["#7C500A","#1F4466","#175C4E","#6E3A4F","#5A6620","#7A705E"], sombre:["#C98A2B","#3C6FA0","#278069","#9A5470","#8A9A3A","#7E745F"]};
  var mlD = {sites:[], status:{}, loaded:false};
  var mlAnimDone = false;

  function mlLayout(){
    var src = (mlUi && Array.isArray(mlUi.layout)) ? mlUi.layout : [], seen = {}, out = [];
    src.forEach(function(b){
      var d = ML_LAYOUT_DEF.filter(function(x){ return b && x.k===b.k; })[0]; if(!d || seen[d.k]) return; seen[d.k] = 1;
      out.push({k:d.k, on:b.on!==false, span:(b.span>=2 && b.span<=12 && Math.round(b.span)===b.span) ? b.span : d.span,   /* v220 : toute largeur de « Disposer » (2 à 12) est gardée */ rows:(b.rows===2||b.rows===1) ? b.rows : (d.rows||1), lines:mlLinesOf(d.k, b.lines)});
    });
    ML_LAYOUT_DEF.forEach(function(d){ if(!seen[d.k]) out.push({k:d.k, on:d.on, span:d.span, rows:d.rows||1, lines:mlLinesOf(d.k)}); });
    return out;
  }
  function mlLinesOf(k, v){ var def = {sites:8, topUp:5, topRatio:5, gain:8, upBars:8, ratioBars:8, seed:5, queue:5}[k];   /* v174 : valeurs de la maquette (rowsDef) */ if(!def) return null; v = +v; return (v >= 3 && v <= 20) ? v : def; }   // v172 : « Lignes » de la maquette
  function mlFr(n, d){ return n.toLocaleString("fr-FR", {minimumFractionDigits:d, maximumFractionDigits:d}); }
  function mlBytes(raw){
    if(raw==null) return null;
    var s = String(raw).replace(/ /g, " ").trim();
    if(!s || /^(n\/?a|—|-)$/i.test(s)) return null;
    var m = s.match(/(-?[\d][\d.,\s]*)\s*([kmgtpe]?)(i?)\s*(?:b|o)\b/i); if(!m) return null;
    var n = toNum(m[1]); if(n==null || !isFinite(n)) return null;
    var p = m[2] ? "kmgtpe".indexOf(m[2].toLowerCase()) + 1 : 0;
    return n * Math.pow(m[3] ? 1024 : 1000, p);
  }
  function mlVol(b){ if(b==null) return "—"; if(b >= 1e12) return mlFr(b/1e12, 2)+" To"; if(b >= 1e9) return mlFr(b/1e9, 1)+" Go"; return mlFr(b/1e6, 0)+" Mo"; }
  function mlRat(r){ return r==null ? "—" : (r===Infinity ? "∞" : mlFr(r, 2)); }
  function mlEsc(t){ return String(t==null ? "" : t).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function mlRows(){
    var by = {}; ((mlD.status && mlD.status.sites) || []).forEach(function(s){ by[(s.name||"").toLowerCase()] = s; });
    return mlD.sites.filter(function(s){ return s.enabled!==false && mlTr(s.name).visible!==false; }).map(function(site){
      var st = by[(site.name||"").toLowerCase()] || null, ok = !!(st && st.ok), rs = ok ? rowStats(st) : {oth:[]};
      var up = ok ? mlBytes(rs.up) : null, dn = ok ? mlBytes(rs.dl) : null, ra = ok ? toNum(rs.ra) : null, calc = false;
      if(ra==null && up!=null && dn){ ra = up/dn; calc = true; }
      return {slug:site.slug, name:site.name, st:st, ok:ok, wait:!st, down:!!(st && st.ok===false && mlDown(st.msg)), up:up, dn:dn, ra:ra, calc:calc,
              se:ok ? toNum(rs.se) : null, rang:rs.rang || null, oth:rs.oth || [], alert:st && st.alert, last:st && st.last_ok};
    }).sort(function(a, b){ return a.name.localeCompare(b.name, "fr"); });
  }
  function mlAlerts(rows){
    var out = [], flds = (alertsCfg && alertsCfg.stats_na_fields) || ["upload"];
    rows.forEach(function(r){
      var t = mlTr(r.name);
      if(r.st && r.st.ok===false){
        var since = r.last ? " (dernière réussite le "+fmtDate(r.last)+")" : "";
        if(r.down){ if(t.downAlert && mlAType("down")) out.push({key:r.name+"|down", name:r.name, kind:"bad", text:"site injoignable"+since}); }
        else if(mlAType("echec")) out.push({key:r.name+"|echec", name:r.name, kind:"bad", text:"échec de visite"+since});
      } else if(r.ok){
        var st = parseStats(r.st.stats), na = flds.filter(function(f){ var v = st[f]; return v!==undefined && (String(v).trim()==="" || /^n\/?a$/i.test(String(v).trim())); });
        if(na.length && mlAType("na")) out.push({key:r.name+"|na", name:r.name, kind:"acc", text:"stats non lues ("+na.join(", ")+")"});
        if(r.alert && mlAType("mp")) out.push({key:r.name+"|mp", name:r.name, kind:"neu", text:/\bmp\b|message/i.test(r.alert) ? "message privé non lu" : r.alert});
        if(t.ratioAlert && mlAType("ratio") && r.ra!=null && isFinite(r.ra) && r.ra < t.min) out.push({key:r.name+"|ratio", name:r.name, kind:"bad", text:"ratio "+mlRat(r.ra)+" sous le minimum ("+mlFr(t.min, 1)+")"});
      }
      if(t.fl && mlAType("fl")) out.push({key:r.name+"|fl", name:r.name, kind:"acc", text:"freeleech actif"});
      if(t.invit && mlAType("invit")) out.push({key:r.name+"|invit", name:r.name, kind:"acc", text:"invitations ouvertes"});
      if(t.incident && mlAType("incident")) out.push({key:r.name+"|incident", name:r.name, kind:"bad", text:"incident connu"+(t.note ? " : "+t.note.slice(0, 60) : "")});
    });
    return out;
  }
  var ML_PILL = {bad:"background:var(--m-bad-bg);color:var(--m-bad)", acc:"background:var(--m-accent-bg);color:var(--m-accent-ink)", neu:"background:var(--m-track);color:var(--m-fg)"};

  function mlBar(name, w, val, color, extra){
    return '<div class="ml-brow"><button class="ml-lnk" type="button" data-open="'+mlEsc(name)+'" title="'+mlEsc(name)+'">'+mlEsc(name)+'</button>'
      + '<div class="ml-track"><div class="ml-fill" style="background:'+color+'" data-w="'+Math.max(0, Math.min(100, w)).toFixed(2)+'%"></div></div>'
      + '<span class="ml-num ml-bval">'+val+(extra||"")+'</span></div>';
  }
  function mlCard(label, title, sub, body, cls){
    return '<section class="ml-card hov '+(cls||"")+'" aria-label="'+mlEsc(label)+'"><div class="ml-cap"><h2 class="ml-h3">'+title+'</h2>'+(sub||"")+'</div>'+body+'</section>';
  }
  var ML_BLOCK = {
    alerts: function(c){
      var all = c.alerts, hid = (mlUi && mlUi.alertsHidden) || [], shown = all.filter(function(a){ return hid.indexOf(a.key) < 0; });
      if(all.length && !shown.length) return null;    // masqué jusqu'aux prochaines alertes
      var n = shown.length, cnt = '<span class="ml-pill" style="'+(n ? ML_PILL.bad : "background:var(--m-ok-bg);color:var(--m-ok)")+'">'+(n ? n+" alerte"+(n>1?"s":"") : "aucune")+'</span>';
      var acts = '<span class="ml-capacts">'+cnt+(n ? '<button class="ml-chip ml-sm" type="button" data-act="hide">Masquer</button>' : '')
        + '<button class="ml-chip ml-sm" type="button" data-act="alertcfg">Régler</button></span>';
      var body = n ? '<div class="ml-pills">'+shown.map(function(a){
          return '<button class="ml-pill ml-pillbtn" type="button" data-open="'+mlEsc(a.name)+'" style="'+ML_PILL[a.kind]+'">'+mlEsc(a.name)+' · '+mlEsc(a.text)+'</button>'; }).join("")+'</div>'
        : '<span class="ml-lab">Rien à signaler : aucune visite en échec, aucune statistique manquante, aucun ratio sous son minimum.</span>';
      return mlCard("Alertes", "Alertes", acts, body);
    },
    kpis: function(c){
      var rows = c.rows, wUp = rows.filter(function(r){ return r.up!=null; }), wDn = rows.filter(function(r){ return r.up!=null && r.dn!=null; });
      var tUp = wUp.reduce(function(s, r){ return s + r.up; }, 0), tDnAll = rows.reduce(function(s, r){ return s + (r.dn||0); }, 0);
      var pairUp = wDn.reduce(function(s, r){ return s + r.up; }, 0), pairDn = wDn.reduce(function(s, r){ return s + r.dn; }, 0);
      var ratios = rows.filter(function(r){ return r.ra!=null && isFinite(r.ra); }).map(function(r){ return r; }).sort(function(a, b){ return a.ra - b.ra; });
      var med = ratios.length ? (ratios.length % 2 ? ratios[(ratios.length-1)/2].ra : (ratios[ratios.length/2-1].ra + ratios[ratios.length/2].ra)/2) : null;
      var best = ratios.length ? ratios[ratios.length-1].name : "—";
      var wSe = rows.filter(function(r){ return r.se!=null; }), tSe = wSe.reduce(function(s, r){ return s + r.se; }, 0);
      var nOk = rows.filter(function(r){ return r.ok; }).length, N = rows.length, C = 201.06;
      function k(lab, val, sub, color, d){ return '<div class="ml-card ml-kpi hov ml-rise" style="animation-delay:'+d+'ms"><span class="ml-lab">'+lab+'</span><span class="ml-big ml-num"'+(color?' style="color:'+color+'"':'')+'>'+val+'</span><span class="ml-lab">'+sub+'</span></div>'; }
      return '<section class="ml-kpis" aria-label="Statistiques globales">'
        + k("Upload total", wUp.length ? mlVol(tUp) : "—", "sur "+wUp.length+" site"+(wUp.length>1?"s":""), "var(--m-accent)", 0)
        + k("Download total", tDnAll ? mlVol(tDnAll) : "—", "sur "+rows.filter(function(r){ return r.dn!=null; }).length+" sites", "", 70)
        + k("Ratio global", pairDn ? mlRat(pairUp/pairDn) : "—", med!=null ? "médiane "+mlRat(med)+" · meilleur : "+mlEsc(best) : "aucun ratio relevé", "var(--m-blue)", 140)
        + k("Torrents en seed", wSe.length ? mlFr(tSe, 0) : "—", wSe.length ? "remontés par "+wSe.length+" site"+(wSe.length>1?"s":"") : "aucun site ne le remonte", "var(--m-teal)", 210)
        + '<div class="ml-card ml-kpi hov ml-rise ml-kring" style="animation-delay:280ms"><svg width="64" height="64" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32" fill="none" stroke="var(--m-line)" stroke-width="9"></circle>'
        + '<circle cx="40" cy="40" r="32" fill="none" stroke="var(--m-ok)" stroke-width="9" stroke-dasharray="'+C+'" stroke-dashoffset="'+(N ? C*(1-nOk/N) : C).toFixed(2)+'" transform="rotate(-90 40 40)"></circle></svg>'
        + '<div class="ml-kcol"><span class="ml-lab">Dernières visites réussies</span><span class="ml-big ml-num" style="color:var(--m-ok)">'+nOk+'<span class="ml-of"> / '+N+'</span></span></div></div>'
        + '</section>';
    },
    sites: function(c){
      var rows = c.rows;
      var body = rows.length ? rows.slice(0, c.lines || 8).map(function(r){
        var dot = r.ok ? "ml-dot ok" : (r.wait ? "ml-dot wait" : "ml-dot bad");
        var tr = mlTr(r.name), pill = (tr.fl ? '<span class="ml-pill" style="'+ML_PILL.acc+'">Freeleech</span>' : '') + (tr.invit ? '<span class="ml-pill" style="'+ML_PILL.acc+'">Invitations</span>' : '')
          + (r.alert ? '<span class="ml-pill" style="'+ML_PILL.neu+'">MP</span>' : (r.st && r.st.ok===false ? '<span class="ml-pill" style="'+ML_PILL.bad+'">'+(r.down ? "Injoignable" : "Échec")+'</span>' : (r.wait ? '<span class="ml-pill" style="'+ML_PILL.neu+'">En attente de la première collecte</span>' : '')));
        var rf = mlLow(r) ? "var(--m-bad)" : "var(--m-fg)";
        return '<div class="ml-mini"><span class="'+dot+'" aria-hidden="true"></span><button class="ml-lnk" type="button" data-open="'+mlEsc(r.name)+'" style="flex:1;width:auto">'+mlEsc(r.name)+'</button>'+pill
          + '<span class="ml-num ml-lab ml-mup">'+(r.ok ? mlVol(r.up) : "—")+'</span><span class="ml-num ml-mra" style="color:'+rf+'">'+(r.ok ? mlRat(r.ra) : "—")+'</span></div>';
      }).join("") : '<span class="ml-lab">Aucun site. Ajoute-en un depuis la page Sites.</span>';
      return mlCard("Aperçu des sites", "Mes sites", '<button class="ml-chip ml-sm" type="button" data-act="sites">Voir les '+rows.length+' sites</button>', body, "ml-gap6");
    },
    topUp: function(c){
      var n = c.lines || 5, l = c.rows.filter(function(r){ return r.up!=null; }).sort(function(a, b){ return b.up - a.up; }).slice(0, n); if(!l.length) return null;
      var mx = l[0].up || 1;
      return mlCard("Top "+n+" upload", "Top "+n+" upload", '<span class="ml-lab">cliquer pour ouvrir</span>', l.map(function(r){ return mlBar(r.name, r.up/mx*100, mlVol(r.up), "var(--m-accent)"); }).join(""));
    },
    topRatio: function(c){
      var n = c.lines || 5, l = c.rows.filter(function(r){ return r.ra!=null; }).sort(function(a, b){ return b.ra - a.ra; }).slice(0, n); if(!l.length) return null;
      var fin = l.filter(function(r){ return isFinite(r.ra); }), mx = fin.length ? fin[0].ra : 1;
      return mlCard("Top "+n+" ratio", "Top "+n+" ratio", '<span class="ml-lab">upload ÷ download</span>', l.map(function(r){ return mlBar(r.name, isFinite(r.ra) ? r.ra/mx*100 : 100, (r.calc ? "≈ " : "")+mlRat(r.ra), "var(--m-blue)"); }).join(""));
    },
    upBars: function(c){
      var l = c.rows.filter(function(r){ return r.up!=null; }).sort(function(a, b){ return b.up - a.up; }); if(!l.length) return null;
      var tot = l.reduce(function(s, r){ return s + r.up; }, 0), mx = l[0].up || 1; l = l.slice(0, c.lines || 99);
      return mlCard("Upload par site", "Upload par site", '<span class="ml-lab">part du total</span>', l.map(function(r){ return mlBar(r.name, r.up/mx*100, mlVol(r.up), "var(--m-accent)", ' <span class="ml-lab">· '+mlFr(r.up/tot*100, 1)+' %</span>'); }).join(""), "ml-wide");
    },
    ratioBars: function(c){
      var l = c.rows.filter(function(r){ return r.ra!=null; }).sort(function(a, b){ return b.ra - a.ra; }).slice(0, c.lines || 99); if(!l.length) return null;
      var fin = l.filter(function(r){ return isFinite(r.ra); }), mx = fin.length ? fin[0].ra : 1;
      var miss = c.rows.filter(function(r){ return r.ok && r.ra==null; }).map(function(r){ return r.name; }), calc = l.filter(function(r){ return r.calc; }).map(function(r){ return r.name; });
      var note = (miss.length ? "Ratio non relevé : "+mlEsc(miss.join(", "))+". " : "") + (calc.length ? "≈ : calculé (upload ÷ download) pour "+mlEsc(calc.join(", "))+"." : "");
      return mlCard("Ratio par site", "Ratio par site", '<span class="ml-lab">upload ÷ download</span>', l.map(function(r){ return mlBar(r.name, isFinite(r.ra) ? r.ra/mx*100 : 100, (r.calc ? "≈ " : "")+mlRat(r.ra), "var(--m-blue)"); }).join("") + (note ? '<span class="ml-lab ml-note">'+note+'</span>' : ""));
    },
    donut: function(c){
      var l = c.rows.filter(function(r){ return r.up; }).sort(function(a, b){ return b.up - a.up; }); if(!l.length) return null;
      var tot = l.reduce(function(s, r){ return s + r.up; }, 0), pal = ML_PALETTE[mlIsDark() ? "sombre" : "clair"];
      var segs = l.slice(0, 5).map(function(r, i){ return {name:r.name, v:r.up, color:pal[i]}; });
      if(l.length > 5) segs.push({name:"Autres ("+(l.length-5)+")", v:l.slice(5).reduce(function(s, r){ return s + r.up; }, 0), color:pal[5]});
      var C = 2*Math.PI*70, acc = 0, arcs = segs.map(function(s){ var len = s.v/tot*C, o = '<circle cx="100" cy="100" r="70" fill="none" stroke="'+s.color+'" stroke-width="24" stroke-dasharray="'+len.toFixed(2)+' '+(C-len).toFixed(2)+'" stroke-dashoffset="'+(-acc).toFixed(2)+'" transform="rotate(-90 100 100)"></circle>'; acc += len; return o; }).join("");
      return '<section class="ml-card hov" aria-label="Répartition de l\'upload"><h2 class="ml-h3">Répartition de l\'upload</h2>'
        + '<div class="ml-donut"><svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="Part de chaque site dans l\'upload total"><circle cx="100" cy="100" r="70" fill="none" stroke="var(--m-track)" stroke-width="24"></circle>'+arcs+'</svg>'
        + '<div class="ml-donutc"><span class="ml-num ml-dtot">'+mlVol(tot)+'</span><span class="ml-lab" style="font-size:12px">upload total</span></div></div>'
        + '<div class="ml-legend">'+segs.map(function(s){ return '<div><span aria-hidden="true" style="background:'+s.color+'"></span><span style="flex-grow:1">'+mlEsc(s.name)+'</span><span class="ml-num ml-lab">'+mlFr(s.v/tot*100, 1)+' %</span></div>'; }).join("")+'</div></section>';
    },
    seed: function(c){
      var l = c.rows.filter(function(r){ return r.se!=null; }).sort(function(a, b){ return b.se - a.se; }).slice(0, c.lines || 99);
      if(!l.length) return mlCard("Torrents en seed", "Torrents en seed", "", '<span class="ml-lab">Aucun site ne remonte ce compteur pour l\'instant.</span>');
      var mx = l[0].se || 1;
      return mlCard("Torrents en seed", "Torrents en seed", '<span class="ml-lab">par site</span>', l.map(function(r){ return mlBar(r.name, r.se/mx*100, mlFr(r.se, 0), "var(--m-teal)"); }).join(""));
    },
    ranks: function(c){
      var l = c.rows.filter(function(r){ return r.rang; });
      var oth = c.rows.filter(function(r){ return r.oth.length; }).map(function(r){ return mlEsc(r.name)+" : "+mlEsc(r.oth.join(", ")); });
      if(!l.length && !oth.length) return null;
      return '<section class="ml-card hov" aria-label="Grades par site"><h2 class="ml-h3">Grades et compteurs</h2><div class="ml-ranks">'
        + l.map(function(r){ return '<button class="ml-rank" type="button" data-open="'+mlEsc(r.name)+'"><span class="ml-ini" aria-hidden="true">'+mlEsc(r.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase())+'</span><span class="ml-rcol"><span class="ml-lab" style="font-size:12px">'+mlEsc(r.name)+'</span><span class="ml-rname">'+mlEsc(r.rang)+'</span></span></button>'; }).join("")
        + '</div>' + (oth.length ? '<div class="ml-oth"><span class="ml-lab">Autres compteurs remontés</span><span>'+oth.join(" · ")+'</span></div>' : "") + '</section>';
    }
  };

  var mlHome = el('<section class="ml-page" data-page="accueil" hidden><div class="ml-ph"><div><h1 class="ml-h1">Accueil</h1><span class="ml-lab" id="ml-home-sub"></span></div></div>'
    + '<div class="ml-grid" id="ml-home-grid" aria-label="Blocs"></div></section>');
  (function(){ var old = mlMain.querySelector('.ml-page[data-page="accueil"]'); if(old) mlMain.replaceChild(mlHome, old); else mlMain.insertBefore(mlHome, mlMain.firstChild); })();
  ML_DEFAULT = "accueil";

  function mlData(sites, status){ mlD.sites = sites || []; mlD.status = status || {}; mlD.loaded = true; mlHomeRender(); mlBootStep("sites");
    mlDataHooks.forEach(function(f){ try{ f(); }catch(e){ try{ console.error(e); }catch(_){} } }); }
  mlHome.addEventListener("click", function(e){
    var t = e.target.closest("[data-open],[data-act]"); if(!t) return;
    var a = t.getAttribute("data-act");
    if(a==="hide"){ var keys = mlAlerts(mlRows()).map(function(x){ return x.key; }); mlUi.alertsHidden = keys; mlSave(); mlHomeRender(); mlToast("Alertes masquées jusqu'aux prochaines"); return; }
    if(a==="alertcfg") return mlOpenCfg("alertes");
    if(a==="sites") return mlGo("sites");
    if(t.hasAttribute("data-open")) mlOpenByName(t.getAttribute("data-open"));   // v161 : page du site
  });

  mlHomeRender();
  mlRoute();

  /* ================= v161 : SITES ET PAGE D'UN SITE (tranche 2) =================
     Liste en lignes ou en cartes (toute la ligne ouvre la page du site), tri Nom / Upload / Ratio.
     Page d'un site (#/site/<slug>) : chiffres clés, graphique d'évolution (historique RÉEL lu par
     GET /history dans history.db), progression, volumes, lecture du site. Les actions de l'ancienne
     ligne (visite, édition, inspecteur, activer/désactiver, supprimer) sont sur la page du site. */
  var mlH = {rows:null, loading:false, key:null, err:null};
  var mlEdits = {};   // v197 : éditions récentes par site (cloche calme pendant une édition)
  function mlHistLoad(force){
    var key = (mlD.status && mlD.status.updated) || "";
    if(mlH.loading || (!force && mlH.rows && mlH.key===key)) return;
    if(!force && mlH.err && Date.now() - (mlH.errAt || 0) < 30000) return;   // v201 : pas de rafale après un échec
    mlH.loading = true;
    fetch("/history", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
      mlH.loading = false;
      if(j && j.ok){ mlH.rows = j.history || []; mlH.key = key; mlH.err = null; mlEdits = (j.edits && typeof j.edits==="object") ? j.edits : {}; } else { mlH.err = (j && j.error) || "réponse inattendue"; mlH.errAt = Date.now(); }
    }, function(){ mlH.loading = false; mlH.err = "serveur injoignable"; mlH.errAt = Date.now(); })
      .then(function(){ try{ mlHistChanged(); }catch(e){ try{ console.error("Malinois : rendu après l'historique", e); }catch(x){} } });
  }
  function mlHistChanged(){ mlBootStep("history"); if(typeof mlBellRender==="function" && mlBellBtn) mlBellRender(); var p = mlPage(); if(p==="site") mlSiteRender(); if(p==="accueil") mlHomeRender(); if(typeof mlStatsRender==="function" && (p==="statistiques" || p==="calendrier")) mlStatsRender(p); }
  function mlDate(t){ var m = String(t||"").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/); return m ? new Date(+m[1], m[2]-1, +m[3], +m[4], +m[5]) : null; }
  function mlDM(d){ return ("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2); }
  function mlSeries(name, metric, sinceMs){
    return (mlH.rows || []).filter(function(r){ return r.s===name; }).map(function(r){
      var d = mlDate(r.t); if(!d || (sinceMs && d.getTime() < sinceMs)) return null;
      if(metric==="visites") return {d:d, v:r.ok ? 1 : 0, ok:r.ok, down:!!r.down};
      if(!r.ok) return null;
      var f = r.f || {}, up = mlBytes(f.upload), dn = mlBytes(f.download), v;
      if(metric==="upload") v = up; else if(metric==="download") v = dn;
      else { v = toNum(f.ratio); if((v==null || !isFinite(v)) && up!=null && dn) v = up/dn; }
      return (v==null || !isFinite(v)) ? null : {d:d, v:v};
    }).filter(Boolean);
  }
  function mlNice(lo, hi){
    if(lo===hi){ var p0 = Math.abs(lo) || 1; lo -= p0*0.1; hi += p0*0.1; }
    var span = hi - lo, raw = span/4, mag = Math.pow(10, Math.floor(Math.log10(raw))), st = [1,2,2.5,5,10].map(function(k){ return k*mag; }).filter(function(k){ return k >= raw; })[0];
    var a = Math.floor(lo/st)*st, b = Math.ceil(hi/st)*st, ticks = [];
    for(var v = a; v <= b + st/2; v += st) ticks.push(v);
    return {lo:a, hi:b, ticks:ticks};
  }
  /* Graphique SVG (viewBox 900 x 320) : style "ligne" | "aire" | "barres" ; visites = barres ok / échec. */
  function mlChart(pts, o){
    var X0 = 64, X1 = 884, Y0 = 280, Y1 = 20, W = X1 - X0;
    if(!pts.length) return "";
    var t0 = pts[0].d.getTime(), t1 = pts[pts.length-1].d.getTime();
    function x(d){ return pts.length===1 ? (X0+X1)/2 : X0 + (d.getTime()-t0)/(t1-t0||1)*W; }
    var svg = '<svg viewBox="0 0 900 320" width="100%" role="img" aria-label="'+mlEsc(o.label)+'" class="ml-chart">';
    var bw = Math.max(3, Math.min(30, W/pts.length*0.6));
    if(o.metric==="visites"){
      pts.forEach(function(p){ svg += '<rect x="'+(x(p.d)-bw/2).toFixed(1)+'" y="'+(Y1+40)+'" width="'+bw.toFixed(1)+'" height="'+(Y0-Y1-40)+'" rx="2" fill="'+(p.ok ? "var(--m-ok)" : p.down ? "var(--m-bad)" : "var(--m-accent)")+'"><title>'+mlDM(p.d)+' : '+(p.ok ? "réussie" : p.down ? "site injoignable" : "échec")+'</title></rect>'; });
    } else {
      var vs = pts.map(function(p){ return p.v; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
      if(o.style==="barres" || o.zero) lo = Math.min(0, lo);
      var sc = mlNice(lo, hi);
      function y(v){ return Y0 - (v - sc.lo)/(sc.hi - sc.lo || 1)*(Y0 - Y1); }
      sc.ticks.forEach(function(t){ svg += '<line x1="'+X0+'" x2="'+X1+'" y1="'+y(t).toFixed(1)+'" y2="'+y(t).toFixed(1)+'" stroke="var(--m-line)" stroke-width="1"/><text x="56" y="'+(y(t)+4).toFixed(1)+'" text-anchor="end" font-size="12" fill="var(--m-muted)">'+mlEsc(o.fmt(t))+'</text>'; });
      if(o.style==="barres"){
        pts.forEach(function(p){ var yy = y(p.v); svg += '<rect x="'+(x(p.d)-bw/2).toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+Math.max(0, y(sc.lo)-yy).toFixed(1)+'" rx="3" fill="'+o.color+'"><title>'+mlDM(p.d)+' : '+mlEsc(o.fmt(p.v))+'</title></rect>'; });
      } else {
        var line = pts.map(function(p){ return x(p.d).toFixed(1)+","+y(p.v).toFixed(1); }).join(" ");
        if(o.style==="aire") svg += '<polygon points="'+x(pts[0].d).toFixed(1)+','+Y0+' '+line+' '+x(pts[pts.length-1].d).toFixed(1)+','+Y0+'" fill="'+o.color+'" opacity=".16"/>';
        svg += '<polyline class="ml-draw" points="'+line+'" fill="none" stroke="'+o.color+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>';
        if(pts.length <= 45) pts.forEach(function(p){ svg += '<circle cx="'+x(p.d).toFixed(1)+'" cy="'+y(p.v).toFixed(1)+'" r="4" fill="'+o.color+'" stroke="var(--m-panel)" stroke-width="2"><title>'+mlDM(p.d)+' : '+mlEsc(o.fmt(p.v))+'</title></circle>'; });
      }
    }
    var nl = Math.min(7, pts.length), seen = {};
    for(var i = 0; i < nl; i++){
      var p = pts[nl===1 ? 0 : Math.round(i*(pts.length-1)/(nl-1))], lab = mlDM(p.d); if(seen[lab]) continue; seen[lab] = 1;
      svg += '<text x="'+x(p.d).toFixed(1)+'" y="306" text-anchor="middle" font-size="12" fill="var(--m-muted)">'+lab+'</text>';
    }
    return svg + '</svg>';
  }

  // --- Lignes de la liste (tous les sites, désactivés compris) ---
  function mlAllRows(){
    var by = {}; ((mlD.status && mlD.status.sites) || []).forEach(function(s){ by[(s.name||"").toLowerCase()] = s; });
    return mlD.sites.map(function(site){
      var off = site.enabled===false, st = off ? null : (by[(site.name||"").toLowerCase()] || null), ok = !!(st && st.ok), rs = ok ? rowStats(st) : {oth:[]};
      var up = ok ? mlBytes(rs.up) : null, dn = ok ? mlBytes(rs.dl) : null, ra = ok ? toNum(rs.ra) : null, calc = false;
      if(ra==null && up!=null && dn){ ra = up/dn; calc = true; }
      var stt = ok ? parseStats(st.stats) : {}, bv = stt.bufferbytes, buf = bv==null ? null : (mlBytes(bv)!=null ? mlBytes(bv) : toNum(bv));   // v171 : « 9.99 TiB » ou octets bruts
      return {slug:site.slug, name:site.name, site:site, off:off, st:st, ok:ok, fail:!!(st && st.ok===false), down:!!(st && st.ok===false && mlDown(st.msg)), wait:!off && !st,
              up:up, dn:dn, ra:ra, calc:calc, bo:rs.bo || null, se:ok ? toNum(rs.se) : null, rang:rs.rang || null, buf:buf,
              oth:(rs.oth || []).filter(function(x){ return !/^bufferbytes:/i.test(x); }), alert:st && st.alert, last:st && st.last_ok,
              ckExpired:!!(st && !st.ok && /reimporter les cookies/i.test(st.msg || ""))};
    });
  }
  function mlIni(n){ var w = String(n||"?").replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/); return (w.length > 1 ? w[0][0]+w[1][0] : (w[0]||"?").slice(0, 2)).toUpperCase(); }
  function mlAvatar(name, big){
    return '<span class="ml-av'+(big ? " big" : "")+'" aria-hidden="true"><span>'+mlEsc(mlIni(name))+'</span><img alt="" src="icones/'+encodeURIComponent((name||"").toLowerCase())+'.png" onerror="this.remove()"></span>';
  }
  function mlStateLine(r){
    if(r.off) return '<span class="ml-stl" style="color:var(--m-muted)"><i class="ml-dot"></i>Désactivé</span>';
    if(r.wait) return '<span class="ml-stl" style="color:var(--m-muted)"><i class="ml-dot"></i>En attente de la première collecte</span>';
    if(r.fail) return '<span class="ml-stl" style="color:var(--m-bad)"><i class="ml-dot bad"></i>'+(r.down ? "Injoignable" : r.ckExpired ? "Session expirée" : "Échec de la dernière visite")+'</span>';
    return '<span class="ml-stl" style="color:var(--m-ok)"><i class="ml-dot ok"></i>Connecté</span>';
  }
  function mlSiteBySlug(slug){ return mlAllRows().filter(function(r){ return r.slug===slug; })[0] || null; }
  function mlOpenByName(name){ var r = mlAllRows().filter(function(x){ return x.name===name; })[0]; mlGo(r ? "site/"+r.slug : "sites"); }

  // --- Page Sites ---
  (function(){
    var ph = mlSites.querySelector(".ml-ph"), add = mlSites.querySelector("#ml-add");
    var g1 = el('<div class="ml-chips" role="group" aria-label="Trier"><span class="ml-lab">Trier par</span></div>');
    [["nom","Nom"],["upload","Upload"],["ratio","Ratio"]].forEach(function(o){ var b = el('<button class="ml-chip" type="button"></button>'); b.textContent = o[1]; b.setAttribute("data-sort", o[0]); g1.appendChild(b); });
    var g2 = el('<div class="ml-chips" role="group" aria-label="Affichage"></div>');
    [["lignes","Lignes"],["cartes","Cartes"]].forEach(function(o){ var b = el('<button class="ml-chip" type="button"></button>'); b.textContent = o[1]; b.setAttribute("data-view", o[0]); g2.appendChild(b); });
    ph.insertBefore(g1, add); ph.insertBefore(g2, add);
    var legacy = mlSites.querySelector(".ml-tablecard"); legacy.hidden = true; legacy.classList.add("ml-legacy");   // l'ancien tableau reste en coulisse (mêmes données)
    mlSites.appendChild(el('<div id="ml-slist"></div>'));
    ph.addEventListener("click", function(e){
      var b = e.target.closest("[data-sort],[data-view]"); if(!b) return;
      if(b.hasAttribute("data-sort")) mlSet("sitesSort", b.getAttribute("data-sort")); else mlSet("sitesView", b.getAttribute("data-view"));
    });
  })();
  var ML_SCOLS = "minmax(230px,2.2fr) 104px 104px minmax(150px,1.3fr) 112px 84px 116px minmax(120px,1.2fr) 132px";
  function mlSitesRender(){
    var box = mlSites.querySelector("#ml-slist"); if(!box) return;
    var sort = (mlUi && mlUi.sitesSort) || "nom", view = (mlUi && mlUi.sitesView) || "lignes";
    mlSites.querySelectorAll("[data-sort]").forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-sort")===sort)); });
    mlSites.querySelectorAll("[data-view]").forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-view")===view)); });
    if(!mlD.loaded){ box.innerHTML = '<div class="ml-card"><span class="ml-lab">Lecture des données…</span></div>'; return; }
    var rows = mlAllRows();
    rows.sort(function(a, b){
      if(sort!=="nom"){ var va = sort==="upload" ? a.up : a.ra, vb = sort==="upload" ? b.up : b.ra;
        if(va==null && vb!=null) return 1; if(vb==null && va!=null) return -1; if(va!=null && vb!=null && va!==vb) return vb - va; }
      return a.name.localeCompare(b.name, "fr");
    });
    if(!rows.length){ box.innerHTML = '<div class="ml-card"><span class="ml-lab">Aucun site. Clique sur « Ajouter un site ».</span></div>'; return; }
    var fin = rows.filter(function(r){ return r.ra!=null && isFinite(r.ra); }), mx = fin.length ? Math.max.apply(null, fin.map(function(r){ return r.ra; })) : 1;
    function rw(r){ return r.ra==null ? 0 : (isFinite(r.ra) ? r.ra/mx*100 : 100); }
    function rfg(r){ return mlLow(r) ? "var(--m-bad)" : "var(--m-fg)"; }
    function pills(r){ return mlFlagPills(r, false) + (r.site.auth==="cookie" ? '<span class="ml-pill" title="Authentification par cookies de session" style="'+(r.ckExpired ? ML_PILL.bad : ML_PILL.neu)+'">'+(r.ckExpired ? "Cookies à réimporter" : "Cookies")+'</span>' : ""); }
    var h = "";
    if(view==="cartes"){
      h = '<section class="ml-cards" aria-label="Sites en cartes">' + rows.map(function(r){
        return '<button class="ml-card hov ml-scard'+(r.off ? " off" : "")+'" type="button" data-slug="'+mlEsc(r.slug)+'" aria-label="Ouvrir la page de '+mlEsc(r.name)+'">'
          + '<span class="ml-scard-h">'+mlAvatar(r.name)+'<span class="ml-scard-n">'+mlEsc(r.name)+'</span></span>'
          + '<span class="ml-scard-p">'+mlStateLine(r)+pills(r)+'</span>'
          + '<span class="ml-scard-v"><span class="ml-num ml-scard-up">'+(r.ok ? mlVol(r.up) : "—")+'</span><span class="ml-num" style="font-weight:600;color:'+rfg(r)+'">'+(r.calc ? "≈ " : "")+(r.ok ? mlRat(r.ra) : "—")+'</span></span>'
          + '<span class="ml-track" style="height:8px;display:block"><span class="ml-fill" style="display:block;background:var(--m-blue)" data-w="'+rw(r).toFixed(1)+'%"></span></span>'
          + '<span class="ml-lab ml-scard-f"><span>↓ '+(r.ok ? mlVol(r.dn) : "—")+'</span><span>'+mlEsc(r.rang || "")+'</span></span>'
          + (mlTr(r.name).note ? '<span class="ml-notep">'+mlEsc(mlTr(r.name).note)+'</span>' : '') + '</button>';
      }).join("") + '</section>';
    } else {
      h = '<section class="ml-card ml-slist" aria-label="Liste des sites"><div class="ml-sscroll"><div role="table" aria-label="Sites" class="ml-stable">'
        + '<div role="row" class="ml-shead" style="grid-template-columns:'+ML_SCOLS+'"><span role="columnheader">Site</span><span role="columnheader" class="r">Upload</span><span role="columnheader" class="r">Download</span><span role="columnheader" style="padding-left:24px">Ratio</span><span role="columnheader" class="r">Bonus / pts</span><span role="columnheader" class="r">En seed</span><span role="columnheader" class="r">Rang</span><span role="columnheader" class="r">Autres</span><span role="columnheader" class="r">Dernière co.</span></div>'
        + rows.map(function(r){
          var na = '<span class="ml-na">—</span>';
          return '<div role="row" tabindex="0" class="ml-srow'+(r.off ? " off" : "")+'" data-slug="'+mlEsc(r.slug)+'" aria-label="Ouvrir la page de '+mlEsc(r.name)+'" style="grid-template-columns:'+ML_SCOLS+'">'
            + '<span role="cell" class="ml-scell">'+mlAvatar(r.name)+'<span class="ml-sname"><span class="ml-sn">'+mlEsc(r.name)+'</span><span class="ml-sline">'+mlStateLine(r)+pills(r)+'</span></span></span>'
            + '<span role="cell" class="r ml-num ml-sup">'+(r.ok ? mlVol(r.up) : na)+'</span>'
            + '<span role="cell" class="r ml-num ml-mut">'+(r.dn!=null ? mlVol(r.dn) : na)+'</span>'
            + '<span role="cell" class="ml-sra"><span class="ml-num" style="color:'+rfg(r)+'">'+(r.ra!=null ? (r.calc ? "≈ " : "")+mlRat(r.ra) : "—")+'</span><span class="ml-track" style="height:8px"><span class="ml-fill" style="display:block;background:'+(mlLow(r) ? "var(--m-bad)" : "var(--m-blue)")+'" data-w="'+rw(r).toFixed(1)+'%"></span></span></span>'
            + '<span role="cell" class="r ml-num ml-mut">'+(r.bo ? mlEsc(r.bo) : na)+'</span>'
            + '<span role="cell" class="r ml-num ml-mut">'+(r.se!=null ? mlFr(r.se, 0) : na)+'</span>'
            + '<span role="cell" class="r ml-mut">'+(r.rang ? mlEsc(r.rang) : na)+'</span>'
            + '<span role="cell" class="r ml-mut ml-oth2" title="'+mlEsc(r.oth.join(" | "))+'">'+(r.oth.length ? mlEsc(r.oth.join(" · ")) : na)+'</span>'
            + '<span role="cell" class="r ml-num ml-mut ml-small">'+(r.last ? fmtDate(r.last) : na)+'</span></div>';
        }).join("") + '</div></div></section>';
    }
    box.innerHTML = h;
    box.querySelectorAll(".ml-fill").forEach(function(f){ f.style.width = f.getAttribute("data-w"); });
  }
  mlSites.addEventListener("click", function(e){ var r = e.target.closest("[data-slug]"); if(r) mlGo("site/"+r.getAttribute("data-slug")); });
  mlSites.addEventListener("keydown", function(e){
    var r = e.target.closest && e.target.closest(".ml-srow"); if(!r || e.target!==r) return;
    if(e.key==="Enter" || e.key===" "){ e.preventDefault(); mlGo("site/"+r.getAttribute("data-slug")); }
  });

  // --- Page d'un site ---
  var mlSitePg = el('<section class="ml-page" data-page="site" hidden></section>');
  mlMain.appendChild(mlSitePg);
  var ML_METRICS = [["upload","Upload"],["download","Download"],["ratio","Ratio"],["visites","Visites"]];
  var ML_PERIODS = [["30","30 jours"],["90","90 jours"],["tout","Tout"]];
  var mlRevisit = {};   // slug -> true pendant une visite lancée d'ici
  function mlSheetSet(name, k, v){
    if(!mlUi.sheets || typeof mlUi.sheets!=="object") mlUi.sheets = {};
    var s = mlUi.sheets[name] || {}; s[k] = v; mlUi.sheets[name] = s; mlSave(true); mlSiteRender();
  }
  var ML_SBLOCKS = [["tiles","Chiffres clés",12],["evo","Graphique d'évolution",12],["prog","Progression",4],["vol","Volumes échangés",4],["gauge","Ratio et minimum",4],["read","Lecture du site",6],["notes","Suivi et notes",6]];
  var ML_TILES = [["upload","Upload"],["download","Download"],["ratio","Ratio"],["dispo","Disponibilité"],["visites","Visites réussies"],["bonus","Bonus / points"],["seed","En seed"],["rang","Rang"],["buffer","Buffer"],["autres","Autres compteurs"]];
  function mlSheet(name){
    var all = (mlUi && mlUi.sheets && typeof mlUi.sheets==="object") ? mlUi.sheets : {}, s = all[name] || {};
    var seen = {}, blocks = [];
    (Array.isArray(s.blocks) ? s.blocks : []).forEach(function(b){ if(b && !seen[b.k] && ML_SBLOCKS.some(function(x){ return x[0]===b.k; })){ seen[b.k] = 1; blocks.push({k:b.k, on:b.on!==false}); } });
    ML_SBLOCKS.forEach(function(x){ if(!seen[x[0]]) blocks.push({k:x[0], on:true}); });
    var tiles = {}; ML_TILES.forEach(function(t){ tiles[t[0]] = !(s.tiles && s.tiles[t[0]]===false); });
    return {metric:ML_METRICS.some(function(m){ return m[0]===s.metric; }) ? s.metric : "upload", style:["ligne","aire","barres"].indexOf(s.style)>=0 ? s.style : "ligne", blocks:blocks, tiles:tiles};
  }
  var mlSiteRender_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlSiteRender(){ var r = mlSiteRender_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlSiteRender_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlSiteRender", e); }catch(x){} } }); return r; }
  function mlSiteRender_base(){
    var m = (location.hash||"").match(/^#\/site\/([^\/?#]+)/), slug = m ? decodeURIComponent(m[1]) : "";
    if(!mlD.loaded){ mlSitePg.innerHTML = '<div class="ml-card"><span class="ml-lab">Lecture des données…</span></div>'; return; }
    var all = mlAllRows().sort(function(a, b){ return a.name.localeCompare(b.name, "fr"); }), r = all.filter(function(x){ return x.slug===slug; })[0];
    if(!r){ mlSitePg.innerHTML = '<div class="ml-sitenav"><button class="ml-chip" type="button" data-act="back">‹ Tous les sites</button></div><div class="ml-card"><h1 class="ml-h3">Site introuvable</h1><span class="ml-lab">Ce site n\'existe plus ou son adresse a changé.</span></div>'; return; }
    mlHistLoad();
    var tr = mlTr(r.name), i = all.indexOf(r), prev = all[(i-1+all.length)%all.length], next = all[(i+1)%all.length];
    var sh = mlSheet(r.name), per = (mlUi && mlUi.sitePeriod) || "90", since = per==="tout" ? 0 : Date.now() - (+per)*864e5;
    var hist = mlH.rows ? mlH.rows.filter(function(x){ return x.s===r.name; }) : null;
    var h30 = hist ? hist.filter(function(x){ var d = mlDate(x.t); return d && d.getTime() >= Date.now()-30*864e5; }) : null;
    var okp = h30 && h30.length ? Math.round(h30.filter(function(x){ return x.ok; }).length/h30.length*100) : null;
    var busy = !!mlRevisit[r.slug];
    var auth = r.site.auth==="cookie" ? "cookies de session" + (r.site.cookies_at ? " (importés le "+new Date(r.site.cookies_at*1000).toLocaleDateString("fr-FR")+")" : "") : (r.site.auth==="key" ? "clé privée" : "identifiants");
    var pillsH = (r.off ? '<span class="ml-pill" style="'+ML_PILL.neu+'">Désactivé</span>' : r.wait ? '<span class="ml-pill" style="'+ML_PILL.neu+'">En attente de la première collecte</span>'
      : r.fail ? '<span class="ml-pill" style="'+ML_PILL.bad+'">'+(r.down ? "Site injoignable" : r.ckExpired ? "Session expirée" : "Dernière visite en échec")+'</span>' : '<span class="ml-pill" style="background:var(--m-ok-bg);color:var(--m-ok)"><i class="ml-dot ok"></i>Connecté</span>')
      + mlFlagPills(r, true);
    var H = '<div class="ml-sitenav"><button class="ml-chip" type="button" data-act="back">‹ Tous les sites</button><span style="flex-grow:1"></span>'
      + '<button class="ml-chip" type="button" data-go="'+mlEsc(prev.slug)+'" aria-label="Site précédent : '+mlEsc(prev.name)+'">‹ '+mlEsc(prev.name)+'</button>'
      + '<button class="ml-chip" type="button" data-go="'+mlEsc(next.slug)+'" aria-label="Site suivant : '+mlEsc(next.name)+'">'+mlEsc(next.name)+' ›</button></div>';
    H += '<section class="ml-card ml-shead2">'+mlAvatar(r.name, true)+'<div class="ml-shead2-c"><h1 class="ml-h1">'+mlEsc(r.name)+'</h1><div class="ml-pills" style="align-items:center">'+pillsH
      + '<span class="ml-lab">'+(r.last ? "Dernière visite réussie : "+fmtDate(r.last) : "Aucune visite réussie pour l\'instant")+' · authentification : '+mlEsc(auth)+'</span></div></div>'
      + '<div class="ml-shead2-a">'
      + '<button class="ml-chip" type="button" data-act="visit"'+(busy || r.off ? " disabled" : "")+'>'+(busy ? '<span class="av-spin"></span>Visite en cours…' : ML_SVG.sync+"Lancer une visite")+'</button>'
      + '<button class="ml-chip" type="button" data-act="inspect">'+ICON.inspect+'Inspecter</button>'
      + '<button class="ml-chip on" type="button" data-act="cfg">Régler ce site</button></div></section>';
    function tile(lab, val, sub, color, small){ return '<div class="ml-card ml-kpi"><span class="ml-lab">'+lab+'</span><span class="ml-big ml-num"'+(color||small ? ' style="'+(color ? "color:"+color+";" : "")+(small ? "font-size:22px" : "")+'"' : "")+'>'+val+'</span><span class="ml-lab">'+sub+'</span></div>'; }
    var upS = mlSeries(r.name, "upload", Date.now()-30*864e5), gain30 = upS.length >= 2 ? upS[upS.length-1].v - upS[0].v : null, tz = sh.tiles;
    var T = (tz.upload ? tile("Upload", r.ok ? mlVol(r.up) : "—", gain30!=null ? (gain30 >= 0 ? "+" : "−")+mlVol(Math.abs(gain30))+" en 30 jours" : (r.ok ? "relevé lors de la dernière visite" : "pas de relevé"), "var(--m-accent)") : "")
      + (tz.download ? tile("Download", r.dn!=null ? mlVol(r.dn) : "—", r.ok && r.dn==null ? "non relevé sur ce site" : "téléchargé au total") : "")
      + (tz.ratio ? tile("Ratio", r.ra!=null ? (r.calc ? "≈ " : "")+mlRat(r.ra) : "—", r.calc ? "calculé : upload ÷ download" : (r.ra!=null ? "minimum réglé : "+mlFr(tr.min, 1) : "non relevé"), mlLow(r) ? "var(--m-bad)" : "var(--m-blue)") : "")
      + (tz.dispo ? (function(){ if(!h30) return tile("Disponibilité", "—", mlH.err ? "historique illisible" : "lecture de l\'historique…");
          if(!h30.length) return tile("Disponibilité", "—", "aucune collecte pour l\'instant");
          var dn = h30.filter(function(x){ return !x.ok && x.down; }).length; return tile("Disponibilité", Math.round((h30.length-dn)/h30.length*100)+" %", dn ? dn+" visite"+(dn>1?"s":"")+" sans réponse sur "+h30.length+" (30 j)" : "le site a répondu à chaque visite (30 j)", dn ? "var(--m-bad)" : "var(--m-ok)"); })() : "")
      + (tz.visites ? tile("Visites réussies", okp!=null ? okp+" %" : "—", h30 ? (h30.length ? h30.filter(function(x){ return x.ok; }).length+" sur "+h30.length+" en 30 jours" : "aucune visite en 30 jours") : (mlH.err ? "historique illisible" : "lecture de l\'historique…"), "var(--m-ok)") : "")
      + (tz.bonus && r.bo ? tile("Bonus / points", mlEsc(r.bo), "dernier relevé", "", true) : "")
      + (tz.seed && r.se!=null ? tile("En seed", mlFr(r.se, 0), "torrents", "var(--m-teal)") : "")
      + (tz.rang && r.rang ? tile("Rang", mlEsc(r.rang), "grade sur le site", "", true) : "")
      + (tz.buffer && r.buf!=null ? tile("Buffer", mlVol(r.buf), "relevé par le site", "var(--m-teal)") : "")
      + (tz.autres && r.oth.length ? '<div class="ml-card ml-kpi"><span class="ml-lab">Autres compteurs</span><span class="ml-othv">'+r.oth.map(mlEsc).join("<br>")+'</span></div>' : "");
    var B = {};
    B.tiles = T ? '<section class="ml-kpis" aria-label="Chiffres clés">'+T+'</section>' : null;
    var met = sh.metric, sty = (met==="download" || met==="visites") ? "barres" : sh.style;
    var pts = mlH.rows ? mlSeries(r.name, met, since) : [];
    var lab = {upload:"Upload", download:"Download", ratio:"Ratio", visites:"Visites : réussies, en échec, injoignable"}[met], chart;
    if(!mlH.rows) chart = '<span class="ml-lab">'+(mlH.err ? "Historique illisible : "+mlEsc(mlH.err)+"." : "Lecture de l\'historique…")+'</span>';
    else if(!pts.length) chart = '<span class="ml-lab">Aucun relevé de cette mesure sur la période'+(met==="download" ? " (ce site ne remonte peut-être pas son download)" : "")+'.</span>';
    else chart = mlChart(pts, {metric:met, style:sty, color:met==="ratio" ? "var(--m-blue)" : (met==="download" ? "var(--m-teal)" : "var(--m-accent)"), label:lab+" de "+r.name, zero:met==="ratio", fmt:met==="ratio" ? function(v){ return mlFr(v, v < 10 ? 2 : 1); } : mlVol});
    var chips = function(list, cur, attr, dis){ return list.map(function(o){ return '<button class="ml-chip ml-sm" type="button" '+attr+'="'+o[0]+'" aria-pressed="'+(o[0]===cur)+'"'+(dis && dis(o[0]) ? " disabled" : "")+'>'+o[1]+'</button>'; }).join(""); };
    B.evo = '<figure class="ml-card" aria-label="Évolution du site" style="margin:0"><figcaption class="ml-cap"><span class="ml-h3">'+lab+'</span><span class="ml-pill" style="'+ML_PILL.acc+'">'+(pts.length ? pts.length+" relevé"+(pts.length>1?"s":"")+" réels" : "historique")+'</span></figcaption>'
      + '<div class="ml-chips ml-ctrl"><div class="ml-chips" role="group" aria-label="Mesure">'+chips(ML_METRICS, met, "data-metric")+'</div>'
      + '<div class="ml-chips" role="group" aria-label="Période">'+chips(ML_PERIODS, per, "data-period")+'</div>'
      + '<div class="ml-chips" role="group" aria-label="Tracé">'+chips([["ligne","Ligne"],["aire","Aire"],["barres","Barres"]], sty, "data-style", function(){ return met==="download" || met==="visites"; })+'</div></div>'
      + chart + '</figure>';
    var upP = mlH.rows ? mlSeries(r.name, "upload", since) : [], perLab = per==="tout" ? "depuis le premier relevé" : "sur "+per+" jours";
    var P = (upP.length >= 2) ? (function(){ var g = upP[upP.length-1].v - upP[0].v, pc = upP[0].v ? g/upP[0].v*100 : null;
        return '<div class="ml-pills" style="align-items:baseline"><span class="ml-big ml-num" style="color:var(--m-ok)">'+(g >= 0 ? "+" : "−")+mlVol(Math.abs(g))+'</span>'+(pc!=null ? '<span class="ml-pill" style="background:var(--m-ok-bg);color:var(--m-ok)">'+(pc >= 0 ? "+" : "")+mlFr(pc, 1)+' %</span>' : "")+'</div>'
          + '<div class="ml-from"><span class="ml-num ml-lab">'+mlDM(upP[0].d)+' : '+mlVol(upP[0].v)+'</span><span aria-hidden="true">→</span><span class="ml-num" style="font-weight:600">'+mlDM(upP[upP.length-1].d)+' : '+mlVol(upP[upP.length-1].v)+'</span></div>'; })()
      : '<span class="ml-lab">'+(mlH.rows ? "Pas encore deux relevés d\'upload sur la période : rien à comparer." : "Lecture de l\'historique…")+'</span>';
    B.prog = '<section class="ml-card hov" aria-label="Progression"><div class="ml-cap"><h2 class="ml-h3">Progression</h2><span class="ml-lab">upload gagné '+perLab+'</span></div>'+P+'</section>';
    B.vol = '<section class="ml-card hov" aria-label="Volumes échangés"><h2 class="ml-h3">Volumes échangés</h2>' + ((r.up!=null && r.dn!=null && (r.up + r.dn) > 0) ? '<div class="ml-vbar"><div style="background:var(--m-accent);width:'+(r.up/(r.up+r.dn)*100).toFixed(1)+'%"></div><div style="background:var(--m-blue);width:'+(r.dn/(r.up+r.dn)*100).toFixed(1)+'%"></div></div>'
        + '<div class="ml-legend"><div><span style="background:var(--m-accent)"></span><span style="flex-grow:1">Upload</span><span class="ml-num" style="font-weight:600">'+mlVol(r.up)+'</span></div><div><span style="background:var(--m-blue)"></span><span style="flex-grow:1">Download</span><span class="ml-num" style="font-weight:600">'+mlVol(r.dn)+'</span></div>'
        + '<div class="ml-vbuf"><span style="background:var(--m-teal)"></span><span style="flex-grow:1">Buffer</span><span class="ml-num" style="font-weight:600">'+(r.buf!=null ? mlVol(r.buf) : '<span class="ml-lab">non relevé</span>')+'</span></div></div>'
      : '<span class="ml-lab">'+(r.ok ? "Ce site ne remonte pas son download : volumes échangés indisponibles." : "Pas de relevé lisible pour l\'instant.")+'</span>') + '</section>';
    // Jauge : ratio et minimum réglé (Configuration › Mes sites)
    var G = '<span class="ml-lab">Ratio indisponible pour ce site.</span>', low = mlLow(r);
    if(r.ra!=null){
      var mxR = Math.max(2, Math.ceil(Math.max(isFinite(r.ra) ? r.ra : 0, tr.min) * 1.25)), fr = isFinite(r.ra) ? Math.min(1, r.ra/mxR) : 1, L = Math.PI*80;
      var a = Math.PI*(1 - Math.min(1, tr.min/mxR)), mx1 = 100 + 70*Math.cos(a), my1 = 100 - 70*Math.sin(a), mx2 = 100 + 92*Math.cos(a), my2 = 100 - 92*Math.sin(a);
      G = '<svg viewBox="0 0 200 124" width="100%" role="img" aria-label="Ratio '+mlRat(r.ra)+', minimum '+mlFr(tr.min, 1)+'" style="max-width:320px">'
        + '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--m-track)" stroke-width="16"/>'
        + '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="'+(low ? "var(--m-bad)" : "var(--m-ok)")+'" stroke-width="16" stroke-dasharray="'+(fr*L).toFixed(1)+' '+L.toFixed(1)+'"/>'
        + '<line x1="'+mx1.toFixed(1)+'" y1="'+my1.toFixed(1)+'" x2="'+mx2.toFixed(1)+'" y2="'+my2.toFixed(1)+'" stroke="var(--m-fg)" stroke-width="3"/>'
        + '<text x="100" y="94" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="26" fill="var(--m-fg)">'+(r.calc ? "≈" : "")+mlRat(r.ra)+'</text>'
        + '<text x="100" y="114" text-anchor="middle" font-size="11" fill="var(--m-muted)">minimum '+mlFr(tr.min, 1)+'</text>'
        + '<text x="20" y="120" text-anchor="middle" font-size="10" fill="var(--m-muted)">0</text><text x="180" y="120" text-anchor="middle" font-size="10" fill="var(--m-muted)">'+mxR+'</text></svg>';
    }
    B.gauge = '<figure class="ml-card hov" aria-label="Ratio et minimum" style="margin:0;align-items:center"><figcaption class="ml-cap" style="align-self:stretch"><span class="ml-h3">Ratio et minimum</span><span class="ml-pill" style="'+(r.ra==null ? ML_PILL.neu : low ? ML_PILL.bad : "background:var(--m-ok-bg);color:var(--m-ok)")+'">'+(r.ra==null ? "—" : low ? "sous le minimum" : "au-dessus du minimum")+'</span></figcaption>'+G+'</figure>';
    var fails30 = h30 ? h30.filter(function(x){ return !x.ok; }).length : null, first = hist && hist.length ? mlDate(hist[0].t) : null;
    var rowsR = [["Dernière visite", r.off ? "site désactivé" : (r.wait ? "pas encore faite" : (r.fail ? "en échec" : "réussie"))],
      ["Dernière visite réussie", r.last ? fmtDate(r.last) : "aucune"], ["Authentification", auth],
      ["Relevés enregistrés", hist ? hist.length + (first ? " depuis le "+first.toLocaleDateString("fr-FR") : "") : "…"],
      ["Échecs sur 30 jours", fails30!=null ? String(fails30) : "…"]];
    B.read = '<section class="ml-card hov" aria-label="Lecture du site"><h2 class="ml-h3">Lecture du site</h2><div class="ml-read">'
      + rowsR.map(function(x){ return '<div><span class="ml-lab">'+x[0]+'</span><span>'+mlEsc(x[1])+'</span></div>'; }).join("") + '</div>'
      + (r.fail && r.st && r.st.msg ? '<span class="ml-lab ml-note">Motif : '+mlEsc(r.st.msg)+'</span>' : "") + '</section>';
    B.notes = '<section class="ml-card hov" aria-label="Suivi et notes"><div class="ml-cap"><h2 class="ml-h3">Suivi et notes</h2><button class="ml-chip ml-sm" type="button" data-act="cfg">Modifier</button></div>'
      + '<div class="ml-read"><div><span class="ml-lab">Freeleech actif</span><span>'+(tr.fl ? "oui" : "non")+'</span></div><div><span class="ml-lab">Invitations ouvertes</span><span>'+(tr.invit ? "oui" : "non")+'</span></div><div><span class="ml-lab">Incident connu</span><span>'+(tr.incident ? "oui" : "non")+'</span></div></div>'
      + (tr.note ? '<p class="ml-notep">'+mlEsc(tr.note)+'</p>' : '<span class="ml-lab">Aucune note. Ces indications sont saisies à la main (la détection automatique viendra plus tard).</span>') + '</section>';
    var Gd = "";
    sh.blocks.forEach(function(b){ if(!b.on || !B[b.k]) return; var d = ML_SBLOCKS.filter(function(x){ return x[0]===b.k; })[0]; Gd += '<div class="ml-hb" data-k="'+b.k+'" style="--span:'+d[2]+'">'+B[b.k]+'</div>'; });
    mlSitePg.innerHTML = H + '<div class="ml-grid">'+(Gd || '<div class="ml-hb" style="--span:12"><div class="ml-card"><span class="ml-lab">Tous les blocs de cette page sont masqués : « Régler ce site » pour les réafficher.</span></div></div>')+'</div>';
    mlSitePg.setAttribute("data-slug", r.slug); mlSitePg.setAttribute("data-name", r.name);
  }
  function mlVisitPoll(slug, n){
    fetch("/revisitstate?slug="+encodeURIComponent(slug), {credentials:"same-origin"}).then(function(x){ return x.json(); }).then(function(j){
      if(j && j.running && n < 80){ setTimeout(function(){ mlVisitPoll(slug, n+1); }, 3000); return; }
      delete mlRevisit[slug]; refresh(true); mlHistLoad(true); mlToast(n >= 80 ? "Visite toujours en cours : les données se mettront à jour" : "Visite terminée"); if(mlPage()==="site") mlSiteRender();
    }).catch(function(){ delete mlRevisit[slug]; if(mlPage()==="site") mlSiteRender(); });
  }
  mlSitePg.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled) return;
    var slug = mlSitePg.getAttribute("data-slug"), name = mlSitePg.getAttribute("data-name"), a = t.getAttribute("data-act");
    if(t.hasAttribute("data-go")) return mlGo("site/"+t.getAttribute("data-go"));
    if(t.hasAttribute("data-metric")) return mlSheetSet(name, "metric", t.getAttribute("data-metric"));
    if(t.hasAttribute("data-style")) return mlSheetSet(name, "style", t.getAttribute("data-style"));
    if(t.hasAttribute("data-period")){ mlUi.sitePeriod = t.getAttribute("data-period"); mlSave(true); return mlSiteRender(); }
    if(a==="back") return mlGo("sites");
    if(a==="edit") return openEdit(slug);
    if(a==="cfg") return mlOpenCfg("ml-sites", name);
    if(a==="inspect") return openInspect(slug, name);
    if(a==="visit"){ mlRevisit[slug] = true; mlSiteRender();
      post("/revisit", {slug:slug}, 15000).then(function(j){ if(j && j.ok) setTimeout(function(){ mlVisitPoll(slug, 0); }, 3000); else { delete mlRevisit[slug]; mlToast("Visite non lancée : "+((j && j.error) || "erreur")); mlSiteRender(); } })
        .catch(function(){ delete mlRevisit[slug]; mlToast("Visite non lancée : serveur injoignable"); mlSiteRender(); });
      return; }
    if(a==="toggle"){ var r = mlSiteBySlug(slug); askConfirm((r && r.off ? "Activer" : "Désactiver")+" « "+name+" » ?", false, function(){ post("/toggle", {slug:slug}).then(function(){ refresh(true); }); }); return; }
    if(a==="delete"){ askConfirm("Supprimer « "+name+" » ? Cette action est définitive.", true, function(){ post("/delete", {slug:slug}).then(function(){ mlGo("sites"); refresh(true); }); }); return; }
  });
  mlRouteHooks.push(function(p){ if(p==="site"){ mlSiteRender(); window.scrollTo(0, 0); } if(p==="sites") mlSitesRender(); });
  mlDataHooks.push(function(){ mlSitesRender(); if(mlPage()==="site") mlSiteRender(); var k = (mlD.status && mlD.status.updated) || ""; if(mlH.rows && mlH.key!==k) mlHistLoad(true); });
  mlUiHooks.push(function(){ mlSitesRender(); if(mlPage()==="site") mlSiteRender(); });


  /* ================= v162 : STATISTIQUES ET CALENDRIER (tranche 4) =================
     Tout vient de l'historique réel (GET /history) : courbes d'évolution (global, comparaison,
     totaux), progression par site, calendrier des collectes jour par jour, prochaines collectes
     calculées d'après la planification. Aucun point interpolé : une courbe relie des relevés. */
  function mlDayKey(d){ return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
  function mlNames(){ return mlRows().map(function(r){ return r.name; }); }
  function mlSince(per){ return per==="tout" ? 0 : Date.now() - (+per)*864e5; }
  /* Upload cumulé de tous les sites, par jour de collecte : pour chaque jour, la dernière valeur
     connue de chaque site (un site en échec ce jour-là garde sa valeur précédente). */
  function mlGlobal(sinceMs){
    var names = mlNames(), last = {}, byDay = {}, days = [];
    (mlH.rows || []).forEach(function(r){
      if(names.indexOf(r.s) < 0) return; var d = mlDate(r.t); if(!d) return;
      var k = mlDayKey(d); if(!byDay[k]){ byDay[k] = {d:d, rows:[]}; days.push(k); } byDay[k].rows.push(r);
    });
    days.sort();
    var all = {}; (mlH.rows || []).forEach(function(r){ if(r.ok && names.indexOf(r.s) >= 0 && mlBytes((r.f||{}).upload)!=null) all[r.s] = 1; });
    var need = Object.keys(all).length, out = [];
    days.forEach(function(k){
      byDay[k].rows.forEach(function(r){ if(r.ok){ var v = mlBytes((r.f||{}).upload); if(v!=null) last[r.s] = v; } });
      var d = byDay[k].d; if(sinceMs && d.getTime() < sinceMs) return;
      var tot = 0, n = 0; Object.keys(last).forEach(function(s){ tot += last[s]; n++; });
      if(n && n===need) out.push({d:d, v:tot, n:n});   // pas de point tant qu'un site n'a jamais été relevé (rien d'estimé)
    });
    return out;
  }
  function mlPath(pts, x, y, smooth){
    if(!smooth || pts.length < 3) return "M" + pts.map(function(p){ return x(p.d).toFixed(1)+","+y(p.v).toFixed(1); }).join(" L");
    var P = pts.map(function(p){ return [x(p.d), y(p.v)]; }), d = "M"+P[0][0].toFixed(1)+","+P[0][1].toFixed(1);
    for(var i = 0; i < P.length-1; i++){
      var p0 = P[i-1] || P[i], p1 = P[i], p2 = P[i+1], p3 = P[i+2] || p2;
      d += " C"+(p1[0]+(p2[0]-p0[0])/6).toFixed(1)+","+(p1[1]+(p2[1]-p0[1])/6).toFixed(1)+" "+(p2[0]-(p3[0]-p1[0])/6).toFixed(1)+","+(p2[1]-(p3[1]-p1[1])/6).toFixed(1)+" "+p2[0].toFixed(1)+","+p2[1].toFixed(1);
    }
    return d;
  }
  /* Plusieurs séries sur un même axe (viewBox 920 x 320, comme la maquette). */
  function mlChartMulti(series, o){
    var X0 = 64, X1 = 884, Y0 = 280, Y1 = 20, all = [];
    series.forEach(function(s){ all = all.concat(s.pts); });
    if(!all.length) return "";
    var t0 = Math.min.apply(null, all.map(function(p){ return p.d.getTime(); })), t1 = Math.max.apply(null, all.map(function(p){ return p.d.getTime(); }));
    var vs = all.map(function(p){ return p.v; }), sc = mlNice(o.zero ? Math.min(0, Math.min.apply(null, vs)) : Math.min.apply(null, vs), Math.max.apply(null, vs));
    function x(d){ return t1===t0 ? (X0+X1)/2 : X0 + (d.getTime()-t0)/(t1-t0)*(X1-X0); }
    function y(v){ return Y0 - (v - sc.lo)/(sc.hi - sc.lo || 1)*(Y0 - Y1); }
    var svg = '<svg viewBox="0 0 920 320" width="100%" role="img" aria-label="'+mlEsc(o.label)+'" class="ml-chart">';
    sc.ticks.forEach(function(t){ svg += '<line x1="'+X0+'" x2="'+X1+'" y1="'+y(t).toFixed(1)+'" y2="'+y(t).toFixed(1)+'" stroke="var(--m-line)"/><text x="56" y="'+(y(t)+4).toFixed(1)+'" text-anchor="end" font-size="12" fill="var(--m-muted)">'+mlEsc(o.fmt(t))+'</text>'; });
    series.forEach(function(s){
      if(!s.pts.length) return;
      var d = mlPath(s.pts, x, y, o.smooth);
      if(o.area) svg += '<path d="'+d+' L'+x(s.pts[s.pts.length-1].d).toFixed(1)+','+Y0+' L'+x(s.pts[0].d).toFixed(1)+','+Y0+' Z" fill="'+s.color+'" opacity=".14"/>';
      svg += '<path class="ml-draw" d="'+d+'" pathLength="1" fill="none" stroke="'+s.color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
      if(s.pts.length <= 40) s.pts.forEach(function(p){ svg += '<circle cx="'+x(p.d).toFixed(1)+'" cy="'+y(p.v).toFixed(1)+'" r="3.5" fill="'+s.color+'" stroke="var(--m-panel)" stroke-width="2"><title>'+mlEsc(s.name)+' · '+mlDM(p.d)+' : '+mlEsc(o.fmt(p.v))+'</title></circle>'; });
    });
    var n = 7; for(var i = 0; i < n; i++){ var t = new Date(t0 + (t1-t0)*i/(n-1)); svg += '<text x="'+x(t).toFixed(1)+'" y="304" text-anchor="middle" font-size="12" fill="var(--m-muted)">'+mlDM(t)+'</text>'; if(t1===t0) break; }
    return svg + '</svg>';
  }
  var ML_EVO_MODES = [["global","Global"],["compare","Comparaison"],["totaux","Totaux par site"]];
  var ML_CURVES = [["lisse","Courbe lissée"],["droit","Segments droits"]];
  function mlEvoBlock(){
    if(!mlH.rows) return mlCard("Évolution", "Évolution", "", '<span class="ml-lab">'+(mlH.err ? "Historique illisible : "+mlEsc(mlH.err)+"." : "Lecture de l\'historique…")+'</span>');
    var ev = (mlUi && mlUi.evo) || {}, mode = ML_EVO_MODES.some(function(m){ return m[0]===ev.mode; }) ? ev.mode : "global", per = ["30","90","tout"].indexOf(ev.period)>=0 ? ev.period : "90", curve = ev.curve==="droit" ? "droit" : "lisse";
    var since = mlSince(per), pal = ML_PALETTE[mlIsDark() ? "sombre" : "clair"], names = mlNames(), body = "", sub = "";
    var ctl = '<div class="ml-chips ml-ctrl"><div class="ml-chips" role="group" aria-label="Vue">'+ML_EVO_MODES.map(function(o){ return '<button class="ml-chip ml-sm" type="button" data-evo-mode="'+o[0]+'" aria-pressed="'+(o[0]===mode)+'">'+o[1]+'</button>'; }).join("")+'</div>'
      + '<div class="ml-chips" role="group" aria-label="Période">'+ML_PERIODS.map(function(o){ return '<button class="ml-chip ml-sm" type="button" data-evo-period="'+o[0]+'" aria-pressed="'+(o[0]===per)+'">'+o[1]+'</button>'; }).join("")+'</div>'
      + (mode!=="totaux" ? '<div class="ml-chips" role="group" aria-label="Tracé">'+ML_CURVES.map(function(o){ return '<button class="ml-chip ml-sm" type="button" data-evo-curve="'+o[0]+'" aria-pressed="'+(o[0]===curve)+'">'+o[1]+'</button>'; }).join("")+'</div>' : "")+'</div>';
    if(mode==="global"){
      var g = mlGlobal(since); sub = "upload cumulé de tous les sites";
      body = g.length ? mlChartMulti([{name:"Total", color:"var(--m-accent)", pts:g}], {label:"Upload cumulé de tous les sites", fmt:mlVol, smooth:curve==="lisse", area:true})
        + '<div class="ml-leg"><span><i style="background:var(--m-accent)"></i><b>Total</b> <span class="ml-num ml-lab">'+mlVol(g[g.length-1].v)+'</span></span></div>'
        + '<span class="ml-lab ml-note">Un point par jour de collecte, à partir du jour où tous les sites ont été relevés au moins une fois. Un site en échec ce jour-là compte pour sa dernière valeur relevée.</span>'
        : '<span class="ml-lab">Aucun relevé sur la période.</span>';
    } else {
      var per0 = {}; names.forEach(function(n){ var s = mlSeries(n, "upload", since); if(s.length) per0[n] = s; });
      var ranked = Object.keys(per0).sort(function(a, b){ return per0[b][per0[b].length-1].v - per0[a][per0[a].length-1].v; });
      if(mode==="compare"){
        var sel = Array.isArray(ev.sites) ? ev.sites.filter(function(n){ return per0[n]; }) : ranked.slice(0, 4);
        sub = "croissance de l\'upload depuis le début de la période";
        var series = sel.map(function(n, i){ var s = per0[n], b = s[0].v || 1; return {name:n, color:pal[i % pal.length], pts:s.map(function(p){ return {d:p.d, v:(p.v - s[0].v)/b*100}; })}; });
        body = '<div class="ml-chips" role="group" aria-label="Sites comparés">'+ranked.map(function(n){ return '<button class="ml-chip ml-xs" type="button" data-evo-site="'+mlEsc(n)+'" aria-pressed="'+(sel.indexOf(n)>=0)+'">'+mlEsc(n)+'</button>'; }).join("")+'</div>'
          + (series.length ? mlChartMulti(series, {label:"Croissance de l\'upload en pourcentage", fmt:function(v){ return mlFr(v, Math.abs(v) < 10 ? 1 : 0)+" %"; }, smooth:curve==="lisse", zero:true})
            + '<div class="ml-leg">'+series.map(function(s){ var l = s.pts[s.pts.length-1].v; return '<span><i style="background:'+s.color+'"></i><b>'+mlEsc(s.name)+'</b> <span class="ml-num ml-lab">'+(l >= 0 ? "+" : "")+mlFr(l, 1)+' %</span></span>'; }).join("")+'</div>'
            : '<span class="ml-lab">Choisis au moins un site.</span>');
      } else {
        sub = "upload actuel, le trait marque le début de la période";
        var mx = ranked.length ? per0[ranked[0]][per0[ranked[0]].length-1].v : 1;
        body = ranked.length ? '<div class="ml-totals">'+ranked.map(function(n){ var s = per0[n], v1 = s[s.length-1].v, v0 = s[0].v;
            return '<div class="ml-brow"><button class="ml-lnk" type="button" data-open="'+mlEsc(n)+'">'+mlEsc(n)+'</button><div class="ml-track" style="position:relative"><div class="ml-fill" style="background:var(--m-accent)" data-w="'+(v1/mx*100).toFixed(2)+'%"></div><div class="ml-mark" style="left:'+(v0/mx*100).toFixed(2)+'%"></div></div><span class="ml-num ml-lab" style="width:84px;text-align:right">'+mlVol(v1)+'</span></div>'; }).join("")+'</div>'
          : '<span class="ml-lab">Aucun relevé sur la période.</span>';
      }
    }
    return '<figure class="ml-card" aria-label="Évolution des sites" style="margin:0"><figcaption class="ml-cap"><span class="ml-h3">Évolution</span><span class="ml-lab">'+sub+'</span></figcaption>'+ctl+body+'</figure>';
  }
  function mlGainBlock(per, lines){
    if(!mlH.rows) return mlCard("Progression", "Progression", "", '<span class="ml-lab">Lecture de l\'historique…</span>');
    var since = mlSince(per), l = mlNames().map(function(n){ var s = mlSeries(n, "upload", since); return s.length >= 2 ? {name:n, g:s[s.length-1].v - s[0].v} : null; }).filter(Boolean).sort(function(a, b){ return b.g - a.g; });
    var lab = per==="tout" ? "depuis le premier relevé" : "sur "+per+" jours";
    if(!l.length) return mlCard("Progression", "Progression", '<span class="ml-lab">'+lab+'</span>', '<span class="ml-lab">Pas encore deux relevés par site sur la période.</span>');
    var mx = Math.max.apply(null, l.map(function(r){ return Math.abs(r.g); })) || 1, tot = l.reduce(function(s, r){ return s + r.g; }, 0);
    return mlCard("Progression", "Progression", '<span class="ml-lab">upload gagné '+lab+'</span>',
      '<span class="ml-big ml-num" style="color:var(--m-ok);font-size:26px">'+(tot >= 0 ? "+" : "−")+mlVol(Math.abs(tot))+'</span>'
      + l.slice(0, lines || 8).map(function(r){ return mlBar(r.name, Math.abs(r.g)/mx*100, (r.g >= 0 ? "+" : "−")+mlVol(Math.abs(r.g)), r.g >= 0 ? "var(--m-ok)" : "var(--m-bad)"); }).join("")
      + (l.length > (lines || 8) ? '<span class="ml-lab ml-note">… et '+(l.length-(lines || 8))+' autre'+(l.length-(lines || 8)>1?"s":"")+'.</span>' : ""));
  }

  // --- Calendrier : jours de collecte, état par jour, prochaines collectes ---
  var mlCal = {y:null, m:null, sel:null};
  function mlDays(){
    var names = mlNames(), days = {};
    (mlH.rows || []).forEach(function(r){
      if(names.indexOf(r.s) < 0) return; var d = mlDate(r.t); if(!d) return;
      var k = mlDayKey(d), o = days[k] || (days[k] = {d:d, sites:{}}); o.sites[r.s] = r;   // dernière visite du jour par site
    });
    Object.keys(days).forEach(function(k){ var o = days[k], v = Object.keys(o.sites).map(function(s){ return o.sites[s]; });
      o.n = v.length; o.ok = v.filter(function(r){ return r.ok; }).length; });
    return days;
  }
  var ML_MOIS = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  function mlMonthGrid(y, m, days, next, mini){
    var first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, nb = new Date(y, m+1, 0).getDate(), today = mlDayKey(new Date());
    var nextK = {}; (next || []).forEach(function(t){ nextK[mlDayKey(t)] = 1; });
    var h = '<div class="ml-cal'+(mini ? " mini" : "")+'">' + ["lun.","mar.","mer.","jeu.","ven.","sam.","dim."].map(function(d){ return '<span class="ml-calh">'+(mini ? d.charAt(0).toUpperCase() : d)+'</span>'; }).join("");
    for(var i = 0; i < off; i++) h += '<span></span>';
    for(var dd = 1; dd <= nb; dd++){
      var k = mlDayKey(new Date(y, m, dd)), o = days[k], cls = "ml-cald", sub = "", aria = dd+" "+ML_MOIS[m];
      if(o){ cls += o.ok===o.n ? " ok" : " bad"; sub = o.ok+"/"+o.n; aria += " : collecte, "+o.ok+" site"+(o.ok>1?"s":"")+" lu"+(o.ok>1?"s":"")+" sur "+o.n; }
      else if(nextK[k]){ cls += " next"; sub = "prévue"; aria += " : collecte prévue"; }
      if(k===today) cls += " today";
      h += '<button type="button" class="'+cls+'" data-day="'+k+'" aria-label="'+aria+'" aria-pressed="'+(mlCal.sel===k)+'"><span class="ml-num">'+dd+'</span>'+(mini ? "" : '<small>'+sub+'</small>')+'</button>';
    }
    return h + '</div>';
  }
  ML_BLOCK.calendar = function(){
    if(!mlH.rows){ mlHistLoad(); return mlCard("Calendrier des collectes", "Calendrier", "", '<span class="ml-lab">Lecture de l\'historique…</span>'); }
    var now = new Date(), days = mlDays(), next = mlNextRuns(3) || [];
    var nm = Object.keys(days).filter(function(k){ return k.slice(0, 7)===mlDayKey(now).slice(0, 7); }).length;
    return mlCard("Calendrier des collectes", "Calendrier · "+ML_MOIS[now.getMonth()]+" "+now.getFullYear(), '<button class="ml-chip ml-sm" type="button" data-act="calendar">Ouvrir</button>',
      mlMonthGrid(now.getFullYear(), now.getMonth(), days, next, true)
      + '<span class="ml-lab" style="font-size:12px;line-height:1.5">'+nm+' collecte'+(nm>1?"s":"")+' ce mois-ci'+(next.length ? " · prochaine : "+next[0].toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long"})+" à "+("0"+next[0].getHours()).slice(-2)+":"+("0"+next[0].getMinutes()).slice(-2) : "")+'</span>');
  };
  ML_BLOCK.gain = function(c){ if(!mlH.rows) mlHistLoad(); return mlGainBlock("30", c && c.lines); };

  var mlCalPg = el('<section class="ml-page" data-page="calendrier" hidden></section>');
  var mlStatPg = el('<section class="ml-page" data-page="statistiques" hidden></section>');
  ["calendrier","statistiques"].forEach(function(id, i){ var old = mlMain.querySelector('.ml-page[data-page="'+id+'"]'); if(old) mlMain.replaceChild(i ? mlStatPg : mlCalPg, old); });

  function mlStatsRender(p){
    p = p || mlPage();
    if(p==="statistiques") return mlStatRender();
    if(p==="calendrier") return mlCalRender();
  }
  var mlStatRender_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlStatRender(){ var r = mlStatRender_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlStatRender_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlStatRender", e); }catch(x){} } }); return r; }
  function mlStatRender_base(){
    mlHistLoad();
    var n = mlH.rows ? mlH.rows.length : 0, first = n ? mlDate(mlH.rows[0].t) : null;
    var H = '<div class="ml-ph"><div><h1 class="ml-h1">Statistiques</h1><span class="ml-lab">'+(mlH.rows ? (n ? "Historique réel : "+mlFr(n, 0)+" relevés depuis le "+first.toLocaleDateString("fr-FR") : "Aucun relevé enregistré pour l\'instant") : "Lecture de l\'historique…")+'</span></div></div>';
    if(!mlD.loaded){ mlStatPg.innerHTML = H; return; }
    var rows = mlRows(), ctx = {rows:rows, alerts:[]}, ev = (mlUi && mlUi.evo) || {}, per = ["30","90","tout"].indexOf(ev.period)>=0 ? ev.period : "90";
    var B = mlStatBlocks(ctx, per);   // v209 : blocs choisis dans Mon dashboard → Disposition → Statistiques
    var grid = '<div class="ml-grid'+(mlStatPg.getAttribute("data-done") ? " ml-still" : "")+'">'+B.filter(function(b){ return b[2]; }).map(function(b){ return '<div class="ml-hb" data-k="'+b[0]+'" style="--span:'+b[1]+'">'+b[2]+'</div>'; }).join("")+'</div>';
    mlStatPg.innerHTML = H + grid;
    mlStatPg.querySelectorAll(".ml-fill").forEach(function(f){ f.style.width = f.getAttribute("data-w"); });
    if(mlH.rows) mlStatPg.setAttribute("data-done", "1");
  }
  function mlCalRender(){
    mlHistLoad();
    var now = new Date(); if(mlCal.y===null){ mlCal.y = now.getFullYear(); mlCal.m = now.getMonth(); }
    var H = '<div class="ml-ph"><div><h1 class="ml-h1">Calendrier</h1><span class="ml-lab">Les collectes jour par jour. Choisis un jour pour voir le détail site par site.</span></div><button class="ml-chip" type="button" data-act="plan">Régler la planification</button></div>';
    if(!mlH.rows || !mlD.loaded){ mlCalPg.innerHTML = H + '<div class="ml-card"><span class="ml-lab">'+(mlH.err ? "Historique illisible : "+mlEsc(mlH.err)+"." : "Lecture de l\'historique…")+'</span></div>'; return; }
    var days = mlDays(), keys = Object.keys(days).sort(), lastK = keys[keys.length-1], next = mlNextRuns(40);
    if(!mlCal.sel || !days[mlCal.sel] && !(next||[]).some(function(t){ return mlDayKey(t)===mlCal.sel; })) mlCal.sel = lastK || null;
    var inMonth = keys.filter(function(k){ return k.slice(0, 7)===(mlCal.y+"-"+("0"+(mlCal.m+1)).slice(-2)); }).length;
    var nextM = (next || []).filter(function(t){ return t.getFullYear()===mlCal.y && t.getMonth()===mlCal.m; }).length;
    var lo = lastK ? days[lastK] : null;
    function kpi(lab, val, sub, color){ return '<div class="ml-card ml-kpi"><span class="ml-lab">'+lab+'</span><span class="ml-num ml-calv"'+(color ? ' style="color:'+color+'"' : "")+'>'+val+'</span><span class="ml-lab">'+sub+'</span></div>'; }
    var K = '<section class="ml-kpis" aria-label="Résumé des collectes">'
      + kpi("Dernière collecte", lo ? mlDM(lo.d)+" à "+("0"+lo.d.getHours()).slice(-2)+":"+("0"+lo.d.getMinutes()).slice(-2) : "—", lo ? lo.ok+" site"+(lo.ok>1?"s":"")+" sur "+lo.n+" lus" : "aucune enregistrée", "var(--m-ok)")
      + kpi("Prochaine collecte", next && next.length ? next[0].toLocaleDateString("fr-FR", {weekday:"short", day:"numeric", month:"short"})+" à "+("0"+next[0].getHours()).slice(-2)+":"+("0"+next[0].getMinutes()).slice(-2) : "—", mlFreq(), "var(--m-accent)")
      + kpi("Collectes en "+ML_MOIS[mlCal.m], String(inMonth + nextM), inMonth+" faite"+(inMonth>1?"s":"")+", "+nextM+" prévue"+(nextM>1?"s":""), "")
      + '</section>';
    var C = '<section class="ml-card" aria-label="'+ML_MOIS[mlCal.m]+' '+mlCal.y+'"><div class="ml-cap"><h2 class="ml-h3">'+ML_MOIS[mlCal.m].charAt(0).toUpperCase()+ML_MOIS[mlCal.m].slice(1)+' '+mlCal.y+'</h2>'
      + '<span class="ml-chips"><button class="ml-chip ml-sm" type="button" data-cal="-1" aria-label="Mois précédent">‹</button><button class="ml-chip ml-sm" type="button" data-cal="0">Aujourd\'hui</button><button class="ml-chip ml-sm" type="button" data-cal="1" aria-label="Mois suivant">›</button></span></div>'
      + mlMonthGrid(mlCal.y, mlCal.m, days, next, false)
      + '<div class="ml-calleg"><span><i class="ok"></i>tous les sites lus</span><span><i class="bad"></i>au moins un site non lu</span><span><i class="next"></i>collecte prévue</span></div></section>';
    var sd = mlCal.sel, o = sd ? days[sd] : null, dt = sd ? new Date(+sd.slice(0, 4), +sd.slice(5, 7)-1, +sd.slice(8, 10)) : null, D;
    if(!sd) D = '<span class="ml-lab">Aucune collecte enregistrée.</span>';
    else if(!o) D = '<span class="ml-lab">Collecte prévue ce jour-là ('+mlFreq()+').</span>';
    else {
      var names = mlNames().slice().sort(function(a, b){ return a.localeCompare(b, "fr"); });
      D = '<div class="ml-dayl">' + names.map(function(n){ var r = o.sites[n], st = !r ? ["non relevé", ML_PILL.neu] : (r.ok ? ["réussie", "background:var(--m-ok-bg);color:var(--m-ok)"] : (r.down ? ["injoignable", ML_PILL.bad] : ["en échec", ML_PILL.bad]));
        var v = r && r.ok ? mlBytes((r.f||{}).upload) : null;
        return '<div><button class="ml-lnk" type="button" data-open="'+mlEsc(n)+'" style="flex:1;width:auto">'+mlEsc(n)+'</button><span class="ml-num ml-lab" style="width:100px;text-align:right">'+(v!=null ? mlVol(v) : "—")+'</span><span class="ml-pill" style="'+st[1]+';min-width:96px;justify-content:center">'+st[0]+'</span></div>'; }).join("") + '</div>';
    }
    var dayPill = o ? '<span class="ml-pill" style="'+(o.ok===o.n ? "background:var(--m-ok-bg);color:var(--m-ok)" : ML_PILL.bad)+'">'+o.ok+' / '+o.n+' lus</span>' : (sd ? '<span class="ml-pill" style="'+ML_PILL.acc+'">prévue</span>' : "");
    var Dc = '<section class="ml-card ml-daycard" aria-label="Détail du jour"><div class="ml-cap"><h2 class="ml-h3">'+(dt ? (function(t){ return t.charAt(0).toUpperCase()+t.slice(1); })(dt.toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long"})) : "Détail du jour")+'</h2>'+dayPill+'</div>'+D+'</section>';
    mlCalPg.innerHTML = H + K + '<div class="ml-lay2">'+C+Dc+'</div>';
  }
  function mlEvoSet(k, v){ if(!mlUi.evo || typeof mlUi.evo!=="object") mlUi.evo = {}; mlUi.evo[k] = v; mlSave(true); mlStatsRender(); }
  mlStatPg.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t) return;
    if(t.hasAttribute("data-evo-mode")) return mlEvoSet("mode", t.getAttribute("data-evo-mode"));
    if(t.hasAttribute("data-evo-period")) return mlEvoSet("period", t.getAttribute("data-evo-period"));
    if(t.hasAttribute("data-evo-curve")) return mlEvoSet("curve", t.getAttribute("data-evo-curve"));
    if(t.hasAttribute("data-evo-site")){
      var n = t.getAttribute("data-evo-site"), ev = mlUi.evo || {}, cur = Array.isArray(ev.sites) ? ev.sites.slice() : Array.prototype.map.call(mlStatPg.querySelectorAll('[data-evo-site][aria-pressed="true"]'), function(b){ return b.getAttribute("data-evo-site"); });
      var i = cur.indexOf(n); if(i >= 0) cur.splice(i, 1); else cur.push(n); return mlEvoSet("sites", cur);
    }
    if(t.hasAttribute("data-open")) return mlOpenByName(t.getAttribute("data-open"));
  });
  mlCalPg.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t) return;
    if(t.hasAttribute("data-day")){ mlCal.sel = t.getAttribute("data-day"); return mlCalRender(); }
    if(t.hasAttribute("data-cal")){ var dlt = +t.getAttribute("data-cal"), now = new Date();
      if(!dlt){ mlCal.y = now.getFullYear(); mlCal.m = now.getMonth(); } else { var d = new Date(mlCal.y, mlCal.m + dlt, 1); mlCal.y = d.getFullYear(); mlCal.m = d.getMonth(); }
      return mlCalRender(); }
    if(t.getAttribute("data-act")==="plan") return mlOpenCfg("cron");
    if(t.hasAttribute("data-open")) return mlOpenByName(t.getAttribute("data-open"));
  });
  mlHome.addEventListener("click", function(e){
    var t = e.target.closest("[data-day],[data-act=calendar]"); if(!t) return;
    if(t.hasAttribute("data-day")){ var k = t.getAttribute("data-day"); mlCal.sel = k; mlCal.y = +k.slice(0, 4); mlCal.m = +k.slice(5, 7) - 1; }
    mlGo("calendrier");
  });
  mlRouteHooks.push(function(p){ if(p==="statistiques" || p==="calendrier") mlStatsRender(p); });
  mlDataHooks.push(function(){ var p = mlPage(); if(p==="statistiques" || p==="calendrier") mlStatsRender(p); });
  mlUiHooks.push(function(){ var p = mlPage(); if(p==="statistiques" || p==="calendrier") mlStatsRender(p); });

  mlRoute();

  /* ================= v163 : CONFIGURATION (tranche 3) =================
     Navigation regroupée comme la maquette : Vue d'ensemble · Mon dashboard (Disposition, Apparence) ·
     Mes sites (tableau + fiche de réglages, Icônes, Relevés à relancer) · Notifications · Sécurité ·
     Collecte (Planification, Journal). Les écrans existants sont repris tels quels ; les nouveaux
     réglages vivent dans settings.ui (trackers{}, sheets{}, layout[], alertTypes{}) : aucun secret. */
  var ML_TR_DEF = {visible:true, min:1, ratioAlert:true, downAlert:true, fl:false, invit:false, incident:false, note:""};
  function mlTr(name){
    var src = (mlUi && mlUi.trackers && typeof mlUi.trackers==="object" && mlUi.trackers[name]) || {}, t = {};
    Object.keys(ML_TR_DEF).forEach(function(k){ t[k] = (src[k]===undefined || src[k]===null) ? ML_TR_DEF[k] : src[k]; });
    t.min = Math.max(0, Math.min(50, +t.min || 0)); t.note = String(t.note || "").slice(0, 500);
    return t;
  }
  function mlTrSet(name, k, v){
    if(!mlUi.trackers || typeof mlUi.trackers!=="object") mlUi.trackers = {};
    var t = mlUi.trackers[name] || {}; t[k] = v; mlUi.trackers[name] = t; mlSave(); mlApply(); mlCfgRender();
  }
  function mlFlagPills(r, long){
    var t = mlTr(r.name), h = "";
    if(t.visible===false) h += '<span class="ml-pill" style="'+ML_PILL.neu+'">Masqué</span>';
    if(t.fl) h += '<span class="ml-pill" style="'+ML_PILL.acc+'">'+(long ? "Freeleech actif" : "Freeleech")+'</span>';
    if(t.invit) h += '<span class="ml-pill" style="'+ML_PILL.acc+'">'+(long ? "Invitations ouvertes" : "Invitations")+'</span>';
    if(t.incident) h += '<span class="ml-pill" style="'+ML_PILL.bad+'">Incident connu</span>';
    if(r.alert) h += '<span class="ml-pill" style="'+ML_PILL.neu+'">'+(long ? "Message privé non lu" : "MP")+'</span>';
    if(mlLow(r)) h += '<span class="ml-pill" style="'+ML_PILL.bad+'">Ratio sous le minimum</span>';
    return h;
  }
  var ML_ATYPES = [["down","Site injoignable"],["echec","Visite en échec"],["na","Statistiques non lues"],["mp","Message privé"],["ratio","Ratio sous le minimum"],["fl","Freeleech"],["invit","Invitations ouvertes"],["incident","Incident connu"]];
  function mlAType(k){ var a = mlUi && mlUi.alertTypes; return !(a && a[k]===false); }

  // --- Ouvrir la Configuration sur un écran donné (openSettings recharge puis choisit l'écran) ---
  var mlCfgWant = null, mlCfgSite = null;

  var ML_NAV = [[null,"ml-vue","Vue d'ensemble"],["Mon dashboard","ml-dispo","Disposition"],["Mon dashboard","apparence","Apparence"],
    ["Mes sites","ml-sites","Sites et affichage"],["Mes sites","icones","Icônes"],["Mes sites","stats","Relevés à relancer"],
    [null,"alertes","Notifications"],[null,"securite","Sécurité"],["Collecte","cron","Planification"],["Collecte","logs","Journal"]];
  (function(){
    var nav = sov.querySelector(".cfg-nav"); if(!nav) return;
    nav.innerHTML = ""; var g = null;
    ML_NAV.forEach(function(n){
      if(n[0] && n[0]!==g){ var h = el('<span class="ml-navg"></span>'); h.textContent = n[0]; nav.appendChild(h); }
      g = n[0];
      var b = el('<button class="cfg-tab" type="button"></button>'); b.setAttribute("data-tab", n[1]); b.textContent = n[2]; if(n[0]) b.classList.add("ml-sub");
      b.addEventListener("click", function(){ if(n[1]==="ml-sites") mlCfgSite = null; setTab(n[1]); mlCfgRender(); }); nav.appendChild(b);
    });
    var main = sov.querySelector(".cfg-main");
    [["ml-vue","Vue d'ensemble"],["ml-dispo","Disposition de l'accueil"],["ml-sites","Mes sites"]].forEach(function(s){
      var sec = el('<section class="cfg-sec"><h2></h2><div class="ml-cfgbody"></div></section>'); sec.setAttribute("data-sec", s[0]); sec.querySelector("h2").textContent = s[1];
      main.insertBefore(sec, main.querySelector('section[data-sec="apparence"]'));
    });
    var ren = {stats:"Relevés à relancer", logs:"Journal de collecte", cron:"Planification des collectes", alertes:"Notifications"};
    Object.keys(ren).forEach(function(k){ var h = main.querySelector('section[data-sec="'+k+'"] h2'); if(h) h.textContent = ren[k]; });
    var back = sov.querySelector("#cfg-back"); if(back) back.textContent = "← Tableau de bord";
  })();
  function mlCfgTab(){ var a = sov.querySelector(".cfg-sec.active"); return a ? a.getAttribute("data-sec") : ""; }
  var mlCfgRender_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlCfgRender(){ var r = mlCfgRender_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlCfgRender_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlCfgRender", e); }catch(x){} } }); return r; }
  function mlCfgRender_base(){
    if(!sov.classList.contains("open")) return;
    var t = mlCfgTab();
    if(t==="ml-vue") mlCfgVue(); else if(t==="ml-dispo") mlCfgDispo(); else if(t==="ml-sites") mlCfgSites();
  }
  function mlBody(tab){ return sov.querySelector('section[data-sec="'+tab+'"] .ml-cfgbody'); }
  function mlSw(on, attrs, label){ return '<button class="ml-sw" type="button" role="switch" aria-checked="'+(!!on)+'" '+attrs+(label ? ' aria-label="'+mlEsc(label)+'"' : "")+'></button>'; }

  // --- Vue d'ensemble ---
  // --- Mon dashboard › Disposition ---
  var ML_BLABEL = {alerts:"Bandeau d'alertes", calendar:"Calendrier des collectes", kpis:"Indicateurs globaux", sites:"Aperçu des sites", dl:"Torrents en téléchargement", queue:"File Radarr / Sonarr",
    topUp:"Top 5 upload", topRatio:"Top 5 ratio", gain:"Progression", upBars:"Upload par site", ratioBars:"Ratio par site", donut:"Répartition de l'upload", seed:"Torrents en seed", ranks:"Grades et compteurs", recent:"Derniers téléchargements", topSeeded:"Torrents les plus seedés"};
  // --- Mes sites : tableau et fiche ---
  function mlStepper(name, v){ return '<span class="ml-step"><button class="ml-chip ml-xs" type="button" data-min="-0.5" data-n="'+mlEsc(name)+'" aria-label="Baisser le ratio minimum de '+mlEsc(name)+'"'+(v <= 0 ? " disabled" : "")+'>−</button><span class="ml-num">'+mlFr(v, 1)+'</span><button class="ml-chip ml-xs" type="button" data-min="0.5" data-n="'+mlEsc(name)+'" aria-label="Monter le ratio minimum de '+mlEsc(name)+'"'+(v >= 50 ? " disabled" : "")+'>+</button></span>'; }
  function mlSheetSum(name){ var s = mlSheet(name), on = s.blocks.filter(function(b){ return b.on; }).length, tl = ML_TILES.filter(function(t){ return s.tiles[t[0]]; }).length;
    return on+" blocs sur "+ML_SBLOCKS.length+" · "+tl+" chiffres clés · "+(s.blocks.some(function(b){ return b.k==="evo" && b.on; }) ? "graphique : "+{upload:"Upload", download:"Download", ratio:"Ratio", visites:"Visites"}[s.metric]+", "+s.style : "sans graphique d\'évolution"); }
  function mlCfgSites(){
    var rows = mlAllRows().sort(function(a, b){ return a.name.localeCompare(b.name, "fr"); }), body = mlBody("ml-sites");
    if(mlCfgSite && rows.some(function(r){ return r.name===mlCfgSite; })) return mlCfgFiche(rows, body);
    var tb = '<div class="ml-chips" style="margin-bottom:14px"><button class="ml-chip on" type="button" data-x="add">'+ML_SVG.plus+'Ajouter un site</button><button class="ml-chip" type="button" data-x="all">Tout réactualiser</button><button class="ml-chip" type="button" data-x="icons">Mettre à jour les icônes</button></div>';
    var cols = "minmax(200px,1.6fr) 84px 84px 150px 84px 104px 96px 96px minmax(200px,1.6fr)";   /* v181 : colonne Collecte */
    body.innerHTML = tb + '<section class="ml-card ml-slist"><div class="ml-sscroll"><div role="table" aria-label="Réglages des sites" style="min-width:1200px">'
      + '<div role="row" class="ml-shead" style="grid-template-columns:'+cols+'"><span>Site</span><span>Collecte</span><span>Afficher</span><span>Ratio min.</span><span>Alerte ratio</span><span>Alerte injoign.</span><span>Freeleech</span><span>Invitations</span><span>Page du site</span></div>'
      + rows.map(function(r){ var t = mlTr(r.name);
        return '<div role="row" class="ml-srow ml-crow" tabindex="0" data-fiche="'+mlEsc(r.name)+'" aria-label="Régler '+mlEsc(r.name)+'" style="grid-template-columns:'+cols+'">'
          + '<span class="ml-scell">'+mlAvatar(r.name)+'<span class="ml-sname"><span class="ml-sn">'+mlEsc(r.name)+'</span><span class="ml-sline">'+mlStateLine(r)+'</span></span></span>'
          + '<span>'+mlSw(!r.off, 'data-x="col" data-slug="'+mlEsc(r.slug)+'" data-n="'+mlEsc(r.name)+'"', "Collecte de "+r.name)+'</span>'
          + '<span>'+mlSw(t.visible, 'data-k="visible" data-n="'+mlEsc(r.name)+'"', "Afficher "+r.name)+'</span>'
          + '<span>'+mlStepper(r.name, t.min)+'</span>'
          + '<span>'+mlSw(t.ratioAlert, 'data-k="ratioAlert" data-n="'+mlEsc(r.name)+'"', "Alerte ratio "+r.name)+'</span>'
          + '<span>'+mlSw(t.downAlert, 'data-k="downAlert" data-n="'+mlEsc(r.name)+'"', "Alerte site injoignable "+r.name)+'</span>'
          + '<span>'+mlSw(t.fl, 'data-k="fl" data-n="'+mlEsc(r.name)+'"', "Freeleech "+r.name)+'</span>'
          + '<span>'+mlSw(t.invit, 'data-k="invit" data-n="'+mlEsc(r.name)+'"', "Invitations "+r.name)+'</span>'
          + '<span class="ml-lab ml-small">'+mlEsc(mlSheetSum(r.name))+'</span></div>'; }).join("") + '</div></div></section>'
      + '<p class="av-hint">Freeleech et invitations se règlent à la main pour l\'instant. Où chaque alerte te prévient (cloche, e-mail, Telegram, webhook) se règle dans Notifications.</p>';
  }
  sov.addEventListener("click", function(e){
    var t = e.target.closest("button,[data-fiche]"); if(!t || t.disabled || !sov.contains(t)) return;
    var tab = mlCfgTab();
    if(t.hasAttribute("data-goto")){ var g = t.getAttribute("data-goto"); setTab(g); mlCfgRender(); return; }
    if(tab==="ml-dispo"){
      var lay = mlLayout(), row = t.closest("[data-i]"), i = row ? +row.getAttribute("data-i") : -1;
      if(t.hasAttribute("data-reset")){ mlUi.layout = null; }
      else if(t.hasAttribute("data-unhide")){ mlUi.alertsHidden = []; }
      else if(t.hasAttribute("data-at")){ if(!mlUi.alertTypes || typeof mlUi.alertTypes!=="object") mlUi.alertTypes = {}; var k = t.getAttribute("data-at"); mlUi.alertTypes[k] = !mlAType(k); }
      else if(i >= 0){
        if(t.hasAttribute("data-mv")){ var j = i + (+t.getAttribute("data-mv")); var x = lay[i]; lay[i] = lay[j]; lay[j] = x; }
        else if(t.hasAttribute("data-w")) lay[i].span = +t.getAttribute("data-w");
        else if(t.hasAttribute("data-h")) lay[i].rows = +t.getAttribute("data-h");
        else if(t.hasAttribute("data-on")) lay[i].on = !lay[i].on;
        mlUi.layout = lay;
      } else return;
      mlSave(); mlApply(); mlCfgRender(); return;
    }
    if(tab==="ml-sites"){
      var nm = t.getAttribute("data-n");
      if(t.hasAttribute("data-fiche") && !e.target.closest(".ml-sw,.ml-step")){ mlCfgSite = t.getAttribute("data-fiche") || null; mlCfgRender(); sov.querySelector(".cfg-main").scrollTop = 0; return; }
      if(t.classList.contains("ml-sw") && nm){ var k2 = t.getAttribute("data-k"); return mlTrSet(nm, k2, !mlTr(nm)[k2]); }
      if(t.hasAttribute("data-min")){ return mlTrSet(nm, "min", Math.max(0, Math.min(50, Math.round((mlTr(nm).min + (+t.getAttribute("data-min")))*2)/2))); }
      var x2 = t.getAttribute("data-x");
      if(x2==="add") return mlWizOpen();   // v168 : l'assistant
      if(x2==="all") return mlRunAll();
      if(x2==="icons") return setTab("icones");
      var rr = mlCfgSite ? mlAllRows().filter(function(q){ return q.name===mlCfgSite; })[0] : null; if(!rr) return;
      var y = t.getAttribute("data-y");
      if(y==="page"){ closeSettings(); return mlGo("site/"+rr.slug); }
      if(y==="edit") return openEdit(rr.slug);
      if(y==="inspect") return openInspect(rr.slug, rr.name);
      if(y==="visit"){ post("/revisit", {slug:rr.slug}, 15000).then(function(j){ mlToast(j && j.ok ? "Visite lancée : les données se mettront à jour à la fin" : "Visite non lancée : "+((j && j.error) || "erreur")); if(j && j.ok){ mlRevisit[rr.slug] = true; setTimeout(function(){ mlVisitPoll(rr.slug, 0); }, 3000); } }).catch(function(){ mlToast("Visite non lancée : serveur injoignable"); }); return; }
      if(y==="toggle"){ askConfirm((rr.off ? "Réactiver la collecte de" : "Désactiver la collecte de")+" « "+rr.name+" » ?", false, function(){ post("/toggle", {slug:rr.slug}).then(function(){ refresh(true); }); }); return; }
      if(y==="delete"){ askConfirm("Supprimer « "+rr.name+" » ? Sa configuration sera effacée.", true, function(){ post("/delete", {slug:rr.slug}).then(function(){ mlCfgSite = null; refresh(true); }); }); return; }
      var z = t.getAttribute("data-z");
      if(z==="reset"){ if(mlUi.sheets) delete mlUi.sheets[rr.name]; mlSave(); mlApply(); return mlCfgRender(); }
      if(z==="all"){ var cur = mlSheet(rr.name); if(!mlUi.sheets || typeof mlUi.sheets!=="object") mlUi.sheets = {}; mlAllRows().forEach(function(q){ mlUi.sheets[q.name] = JSON.parse(JSON.stringify(cur)); }); mlSave(); mlToast("Mise en page appliquée à tous les sites"); mlApply(); return mlCfgRender(); }
      if(t.hasAttribute("data-tile")) return mlSheetPut(rr.name, function(o){ var k3 = t.getAttribute("data-tile"); o.tiles[k3] = !o.tiles[k3]; });
      if(t.hasAttribute("data-sm")) return mlSheetPut(rr.name, function(o){ o.metric = t.getAttribute("data-sm"); });
      if(t.hasAttribute("data-ss")) return mlSheetPut(rr.name, function(o){ o.style = t.getAttribute("data-ss"); });
      var br = t.closest("[data-j]"); if(br){ var bj = +br.getAttribute("data-j");
        if(t.hasAttribute("data-bm")) return mlSheetPut(rr.name, function(o){ var j2 = bj + (+t.getAttribute("data-bm")), q = o.blocks[bj]; o.blocks[bj] = o.blocks[j2]; o.blocks[j2] = q; });
        if(t.hasAttribute("data-bon")) return mlSheetPut(rr.name, function(o){ o.blocks[bj].on = !o.blocks[bj].on; }); }
    }
  });
  sov.addEventListener("keydown", function(e){
    var r = e.target.closest && e.target.closest(".ml-crow"); if(!r || e.target!==r) return;
    if(e.key==="Enter" || e.key===" "){ e.preventDefault(); mlCfgSite = r.getAttribute("data-fiche"); mlCfgRender(); }
  });
  sov.addEventListener("change", function(e){ if(e.target.id==="ml-note"){ var n = e.target.getAttribute("data-n"); mlTrSet(n, "note", e.target.value.slice(0, 500)); } });
  mlUiHooks.push(function(){ mlCfgRender(); });
  mlDataHooks.push(function(){ mlCfgRender(); });


  /* ================= v164 : CLOCHE, ALERTES, « SITE INJOIGNABLE » (tranche 5) =================
     Centre de notifications : les alertes actives (mêmes règles que le bandeau) et l'historique des
     30 derniers jours tiré de history.db (échec, site injoignable, retour à la normale). Lu / non lu,
     rejet, filtres et « tout marquer comme lu » sont gardés dans settings.ui.bell (aucun secret).
     Les envois e-mail / Telegram restent ceux de Configuration › Notifications. */
  function mlDown(msg){ return /\bhttp\s+(5\d\d|429|403)\b|timeout|timed out|connection (refused|reset|aborted)|max retries exceeded|name or service not known|temporary failure in name resolution|net::err_|cloudflare|flaresolverr/i.test(msg || ""); }
  var ML_BFILT = [["tout","Tout"],["freeleech","Freeleech"],["invit","Invitations"],["ratio","Ratio"],["sys","Système"]];
  var ML_BCAT = {fl:"freeleech", invit:"invit", ratio:"ratio"};
  var ML_BKIND = {down:["Injoignable","bad"], echec:["Échec","bad"], recovery:["De retour","ok"], ratio:["Ratio bas","bad"], fl:["Freeleech","acc"], invit:["Invitations","acc"], incident:["Incident","bad"], na:["Stats","acc"], mp:["Message","neu"]};
  var mlBellF = "tout", mlBellOpen = false;
  function mlIso(d){ return mlDayKey(d)+"T"+("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+":"+("0"+d.getSeconds()).slice(-2); }
  function mlFeed(){
    var names = mlNames(), since = Date.now() - 30*864e5, prev = {}, out = [];
    (mlH.rows || []).forEach(function(r){
      if(names.indexOf(r.s) < 0) return; var d = mlDate(r.t); if(!d) return;
      var p = prev[r.s]; prev[r.s] = r; if(!p || d.getTime() < since) return;
      if(p.ok && !r.ok) out.push({key:r.s+"|"+r.t+"|"+(r.down ? "down" : "echec"), type:r.down ? "down" : "echec", name:r.s, t:r.t, d:d, text:r.down ? "site injoignable" : "échec de visite"});
      else if(!p.ok && r.ok) out.push({key:r.s+"|"+r.t+"|recovery", type:"recovery", name:r.s, t:r.t, d:d, text:"de retour à la normale"});
    });
    return out.sort(function(a, b){ return a.t < b.t ? 1 : a.t > b.t ? -1 : 0; });
  }
  var mlBellData_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlBellData(){ var r = mlBellData_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlBellData_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlBellData", e); }catch(x){} } }); return r; }
  function mlBellData_base(){
    var b = mlBell(), act = mlD.loaded ? mlAlerts(mlRows()).map(function(a){ a.type = a.key.split("|").pop(); return a; }) : [];
    var feed = mlFeed().filter(function(e){ return b.hidden.indexOf(e.key) < 0 && (!b.cleared || e.t > b.cleared); });
    // premier passage (rien de vu) : le passé compte comme lu, seules les alertes actives sont signalées
    var unread = feed.filter(function(e){ return b.seen && e.t > b.seen; }).length + act.filter(function(a){ return b.ack.indexOf(a.key) < 0; }).length;
    return {act:act, feed:feed, unread:unread, b:b};
  }
  var ML_BELL_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="overflow:visible"><g class="ml-bring"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path class="ml-bclap" d="M10.3 20a2 2 0 0 0 3.4 0"/></g></svg>';
  var mlBellBtn = el('<button class="ml-ico" id="ml-bell" type="button" aria-label="Notifications" aria-expanded="false" aria-haspopup="dialog"><span class="ml-halo" aria-hidden="true"></span>'+ML_BELL_SVG+'<span class="ml-badge ml-num" hidden></span></button>');
  mlHead.querySelector(".ml-acts").insertBefore(mlBellBtn, mlHead.querySelector("#ml-theme"));
  var mlBellPanel = el('<div class="ml-bellwrap" hidden><button class="ml-bellback" type="button" aria-label="Fermer les notifications" tabindex="-1"></button><div class="ml-bellp" role="dialog" aria-label="Notifications"></div></div>');
  document.body.appendChild(mlBellPanel);
  function mlBellToggle(open){ mlBellOpen = (open===undefined) ? !mlBellOpen : open; if(mlBellOpen) mlHistLoad(); mlBellRender(); if(mlBellOpen){ var c = mlBellPanel.querySelector('[data-b="close"]'); if(c) c.focus(); } else mlBellBtn.focus(); }
  mlBellBtn.addEventListener("click", function(){ mlBellToggle(); });
  mlBellPanel.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled) return;
    if(t.classList.contains("ml-bellback")) return mlBellToggle(false);
    var b = t.getAttribute("data-b");
    if(b==="close") return mlBellToggle(false);
    if(b==="read"){ var D = mlBellData(); return mlBellPut(function(x){ x.seen = mlIso(new Date()); D.act.forEach(function(a){ if(x.ack.indexOf(a.key) < 0) x.ack.push(a.key); }); }); }
    if(b==="clear") return mlBellPut(function(x){ x.cleared = mlIso(new Date()); x.seen = x.cleared; });
    if(b==="cfg"){ mlBellToggle(false); return mlOpenCfg("alertes"); }
    if(t.hasAttribute("data-bf")){ mlBellF = t.getAttribute("data-bf"); return mlBellRender(); }
    if(t.hasAttribute("data-bh")){ var k = t.getAttribute("data-bh"); return mlBellPut(function(x){ x.hidden.push(k); }); }
    if(t.hasAttribute("data-bo")){ var nm = t.getAttribute("data-bo"); mlBellOpen = false; mlBellRender(); return mlOpenByName(nm); }
  });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && mlBellOpen){ e.stopPropagation(); mlBellToggle(false); } }, true);
  mlDataHooks.push(function(){ mlHistLoad(); mlBellRender(); });
  mlUiHooks.push(function(){ mlBellRender(); });

  mlBellRender();

  var mlEvMsg = {};   // messages des essais par événement (matrice « Événements et canaux »)
  (function(){ var st = document.createElement("style"); st.textContent = ".ml-choff{opacity:.5}"; document.head.appendChild(st); })();

  /* ================= v166 : RADARR / SONARR (tranche 8) =================
     Configuration › Connexions › Intégrations (adresse + clé API, test, profil, dossier racine),
     recherche d'en-tête (loupe : s'ouvre au survol ou au focus) et bloc « File Radarr / Sonarr ».
     Le navigateur ne voit jamais la clé : tout passe par web-api.py (/integ…). Pas d'image distante. */
  var ML_IK = [["radarr","Radarr","films"],["sonarr","Sonarr","séries"]];
  var mlIg = null, mlQ = {items:null, errors:{}}, mlSKind = null, mlSRes = {q:"", items:[], err:"", busy:false}, mlIgMsg = {};
  function mlIgOn(k){ var c = mlIg && mlIg[k]; return !!(c && c.enabled && c.key_set && c.url); }
  function mlIgAny(){ return ML_IK.some(function(k){ return mlIgOn(k[0]); }); }
  function mlIgLoad(){
    return fetch("/integ", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
      if(j && j.ok){ mlIg = j.integ; mlSrchSync(); mlQueueLoad(); if(mlHome) mlHomeRender(); mlCfgRender(); }
    }).catch(function(){}).then(function(){ mlBootStep("integ"); });
  }
  var ML_QST = {downloading:"téléchargement", queued:"en attente", paused:"en pause", importpending:"import en attente", importing:"import en cours", imported:"importé", failedpending:"échec, en attente", failed:"échec", completed:"terminé", delay:"différé", warning:"avertissement"};
  ML_BLOCK.queue = function(c){ c = c || {};
    if(!mlIgAny()) return null;
    var it = mlQ.items, errs = Object.keys(mlQ.errors || {}).map(function(k){ return (k==="radarr" ? "Radarr" : "Sonarr")+" : "+mlQ.errors[k]; });
    var body = it===null ? '<span class="ml-lab">Lecture de la file…</span>'
      : (it.length ? it.slice(0, c.lines || 5).map(function(q){
          var st = ML_QST[String(q.status || "").toLowerCase()] || q.status || "";
          return '<div class="ml-qrow"><div class="ml-qmain"><div class="ml-pills" style="align-items:center"><span style="font-weight:600">'+mlEsc(q.title)+'</span><span class="ml-pill" style="'+ML_PILL.acc+'">'+(q.kind==="radarr" ? "Radarr" : "Sonarr")+'</span></div>'
            + '<div class="ml-track" style="height:8px"><div class="ml-fill" style="background:var(--m-accent)" data-w="'+(q.pct==null ? 0 : q.pct)+'%"></div></div></div>'
            + '<div class="ml-qside"><span class="ml-num" style="font-weight:600">'+(q.pct==null ? "—" : mlFr(q.pct, 0)+" %")+'</span><span class="ml-lab">'+mlEsc(st)+(q.timeleft ? " · "+mlEsc(q.timeleft) : "")+'</span></div></div>'; }).join("")
          + (it.length > (c.lines || 5) ? '<span class="ml-lab ml-note">… et '+(it.length-(c.lines || 5))+' autre'+(it.length-(c.lines || 5)>1?"s":"")+'.</span>' : "")
        : '<span class="ml-lab" style="line-height:1.5">Aucun envoi en cours. Utilise la loupe en haut pour envoyer un film ou une série.</span>');
    return mlCard("File Radarr / Sonarr", "File Radarr / Sonarr", '<span class="ml-lab">'+(it ? it.length+" en cours" : "")+'</span>', body + (errs.length ? '<span class="ml-lab ml-note" style="color:var(--m-bad)">'+mlEsc(errs.join(" · "))+'</span>' : ""));
  };
  ML_BLABEL.queue = "File Radarr / Sonarr (si Radarr ou Sonarr est lié)";

  // --- Recherche d'en-tête ---
  var mlSrch = el('<div class="ml-srch" hidden><button class="ml-ico" id="ml-sbtn" type="button" aria-label="Rechercher un film ou une série" title="Rechercher">'
    + '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>'
    + '<div class="ml-srch-f"><input type="search" id="ml-sq" aria-label="Titre à chercher" placeholder="Un film, une série…" autocomplete="off"><span class="ml-chips" role="group" aria-label="Chercher dans" id="ml-sk"></span></div>'
    + '<div class="ml-srch-p" role="region" aria-label="Résultats de recherche" hidden><div class="ml-srch-in"></div></div></div>');
  mlHead.querySelector(".ml-acts").insertBefore(mlSrch, mlBellBtn);
  function mlSrchSync(){
    var on = ML_IK.filter(function(k){ return mlIgOn(k[0]); });
    mlSrch.hidden = !on.length;
    if(!on.some(function(k){ return k[0]===mlSKind; })) mlSKind = on.length ? on[0][0] : null;
    mlSrch.querySelector("#ml-sk").innerHTML = on.map(function(k){ return '<button class="ml-chip ml-xs" type="button" data-sk="'+k[0]+'" aria-pressed="'+(k[0]===mlSKind)+'">'+k[1]+'</button>'; }).join("");
  }
  function mlSrchRender(){
    var p = mlSrch.querySelector(".ml-srch-p"), box = p.querySelector(".ml-srch-in"), R = mlSRes;
    p.hidden = !R.q;
    if(!R.q) return;
    var nm = mlSKind==="radarr" ? "Radarr" : "Sonarr";
    box.innerHTML = (R.busy ? '<span class="ml-lab" style="display:block;padding:8px 0">Recherche dans '+nm+'…</span>' : "")
      + (R.err ? '<span class="ml-lab" style="display:block;padding:8px 0;color:var(--m-bad)">'+mlEsc(R.err)+'</span>' : "")
      + (!R.busy && !R.err && !R.items.length ? '<span class="ml-lab" style="display:block;padding:12px 0">Aucun résultat dans '+nm+'.</span>' : "")
      + R.items.map(function(o, i){
        return '<div class="ml-sres"><span class="ml-sini" aria-hidden="true">'+mlEsc(mlIni(o.title))+'</span><span class="ml-scol"><span style="font-weight:600;font-size:15px">'+mlEsc(o.title)+(o.year ? ' <span class="ml-lab" style="font-weight:400">('+mlEsc(o.year)+')</span>' : "")+'</span>'
          + (o.overview ? '<span class="ml-lab ml-sov">'+mlEsc(o.overview)+'</span>' : "")+(o.seasons ? '<span class="ml-lab">'+mlEsc(o.seasons)+' saison'+(o.seasons>1?"s":"")+'</span>' : "")+'</span>'
          + (o.have || o.sent ? '<span class="ml-pill" style="background:var(--m-ok-bg);color:var(--m-ok)">'+(o.sent ? "Envoyé" : "Déjà dans "+nm)+'</span>'
            : '<button class="ml-chip ml-sm" type="button" data-sadd="'+i+'"'+(o.adding ? " disabled" : "")+'>'+(o.adding ? '<span class="av-spin"></span>Envoi…' : "Ajouter à "+nm)+'</button>')+'</div>'; }).join("");
  }
  var mlSTimer = null;
  function mlSrchGo(){
    var q = mlSrch.querySelector("#ml-sq").value.trim(); clearTimeout(mlSTimer);
    mlSRes = {q:q, items:[], err:"", busy:q.length >= 2};
    if(q.length < 2){ mlSRes.q = q ? q : ""; if(q) mlSRes.err = "Tape au moins deux lettres."; mlSrchRender(); return; }
    mlSrchRender();
    mlSTimer = setTimeout(function(){
      var kind = mlSKind;
      fetch("/integ/search?kind="+encodeURIComponent(kind)+"&q="+encodeURIComponent(q), {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
        if(mlSRes.q!==q || mlSKind!==kind) return;
        mlSRes = {q:q, items:(j && j.ok && j.results) || [], err:(j && !j.ok) ? "Recherche impossible : "+(j.error || "erreur") : "", busy:false}; mlSrchRender();
      }).catch(function(){ if(mlSRes.q===q){ mlSRes = {q:q, items:[], err:"Recherche impossible : serveur injoignable", busy:false}; mlSrchRender(); } });
    }, 400);
  }
  mlSrch.querySelector("#ml-sq").addEventListener("input", mlSrchGo);
  mlSrch.querySelector("#ml-sq").addEventListener("keydown", function(e){ if(e.key==="Escape"){ e.stopPropagation(); this.value = ""; mlSrchGo(); this.blur(); } });
  mlSrch.querySelector("#ml-sbtn").addEventListener("click", function(){ mlSrch.querySelector("#ml-sq").focus(); });
  mlSrch.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled) return;
    if(t.hasAttribute("data-sk")){ mlSKind = t.getAttribute("data-sk"); mlSrchSync(); mlSrchGo(); mlSrch.querySelector("#ml-sq").focus(); return; }
    if(t.hasAttribute("data-sadd")){
      var o = mlSRes.items[+t.getAttribute("data-sadd")], kind = mlSKind, nm = kind==="radarr" ? "Radarr" : "Sonarr"; if(!o) return;
      o.adding = true; mlSrchRender();
      post("/integ/add", {kind:kind, id:o.id}, 30000).then(function(j){
        o.adding = false; if(j && j.ok){ o.sent = true; mlToast("« "+(j.title || o.title)+" » envoyé à "+nm); setTimeout(mlQueueLoad, 1500); } else mlToast("Envoi refusé par "+nm+" : "+((j && j.error) || "erreur"));
        mlSrchRender();
      }).catch(function(){ o.adding = false; mlToast("Envoi impossible : serveur injoignable"); mlSrchRender(); });
    }
  });

  // --- Configuration › Connexions › Intégrations ---
  (function(){
    var nav = sov.querySelector(".cfg-nav"), before = nav.querySelector('.cfg-tab[data-tab="alertes"]');
    var h = el('<span class="ml-navg">Connexions</span>'), b = el('<button class="cfg-tab ml-sub" type="button" data-tab="ml-integ">Intégrations</button>');
    b.addEventListener("click", function(){ setTab("ml-integ"); mlCfgRender(); });
    nav.insertBefore(h, before); nav.insertBefore(b, before);
    var main = sov.querySelector(".cfg-main"), sec = el('<section class="cfg-sec" data-sec="ml-integ"><h2>Intégrations</h2><div class="ml-cfgbody"></div></section>');
    main.insertBefore(sec, main.querySelector('section[data-sec="alertes"]'));
  })();
  var mlCfgInteg_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlCfgInteg(){ var r = mlCfgInteg_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlCfgInteg_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlCfgInteg", e); }catch(x){} } }); return r; }
  function mlCfgInteg_base(){
    var body = mlBody("ml-integ"); if(!body) return;
    if(!mlIg){ body.innerHTML = '<span class="ml-lab">Lecture…</span>'; mlIgLoad(); return; }
    var keep = {}; body.querySelectorAll("input[data-f]").forEach(function(i){ keep[i.getAttribute("data-k")+"."+i.getAttribute("data-f")] = i.value; });
    body.innerHTML = '<p class="av-hint" style="margin:0 0 14px">Les clés API restent sur le serveur : le navigateur ne les reçoit jamais. « Tester » vérifie l\'adresse et la clé puis les enregistre si elles fonctionnent. La recherche d\'en-tête apparaît dès qu\'une intégration est activée.</p><div class="ml-igrid">'
      + ML_IK.map(function(k){ var c = mlIg[k[0]] || {}, m = mlIgMsg[k[0]];
        return '<section class="ml-card" data-ik="'+k[0]+'"><div class="ml-cap" style="align-items:center"><h3 class="ml-h3">'+k[1]+' <span class="ml-lab" style="font-weight:400">· '+k[2]+'</span></h3>'
          + mlSw(c.enabled, 'data-ig="enabled" data-k="'+k[0]+'"', "Activer "+k[1])+'</div>'
          + '<label class="ml-lab" for="ml-'+k[0]+'-url">Adresse</label><input class="ml-inp" id="ml-'+k[0]+'-url" data-k="'+k[0]+'" data-f="url" type="url" spellcheck="false" placeholder="http://192.168.0.x:'+(k[0]==="radarr" ? "7878" : "8989")+'" value="'+mlEsc(keep[k[0]+".url"]!==undefined ? keep[k[0]+".url"] : c.url || "")+'">'
          + '<label class="ml-lab" for="ml-'+k[0]+'-key">Clé API '+(c.key_set ? '<span style="color:var(--m-ok)">· enregistrée</span>' : "")+'</label><input class="ml-inp" id="ml-'+k[0]+'-key" data-k="'+k[0]+'" data-f="key" type="password" autocomplete="off" spellcheck="false" placeholder="'+(c.key_set ? "laisser vide pour conserver" : "Réglages › Général › Clé API")+'" value="'+mlEsc(keep[k[0]+".key"] || "")+'">'
          + '<div class="ml-chips"><button class="ml-chip ml-sm" type="button" data-ia="test" data-k="'+k[0]+'">Tester</button><button class="ml-chip ml-sm" type="button" data-ia="save" data-k="'+k[0]+'">Enregistrer</button>'
          + (c.url || c.key_set ? '<button class="ml-chip ml-sm ml-danger" type="button" data-ia="forget" data-k="'+k[0]+'">Oublier</button>' : "")+'</div>'
          + (m ? '<span class="ml-lab" style="color:'+(m.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(m.t)+'</span>' : (c.version ? '<span class="ml-lab">Dernier test réussi : '+k[1]+' '+mlEsc(c.version)+'</span>' : ""))
          + (c.profiles && c.profiles.length ? '<label class="ml-lab" for="ml-'+k[0]+'-prof">Profil de qualité des ajouts</label><select class="ml-inp" id="ml-'+k[0]+'-prof" data-is="profile" data-k="'+k[0]+'">'+c.profiles.map(function(p){ return '<option value="'+p.id+'"'+(String(p.id)===String(c.profile) ? " selected" : "")+'>'+mlEsc(p.name)+'</option>'; }).join("")+'</select>' : "")
          + (c.roots && c.roots.length ? '<label class="ml-lab" for="ml-'+k[0]+'-root">Dossier racine</label><select class="ml-inp" id="ml-'+k[0]+'-root" data-is="root" data-k="'+k[0]+'">'+c.roots.map(function(r){ return '<option value="'+mlEsc(r.path)+'"'+(r.path===c.root ? " selected" : "")+'>'+mlEsc(r.path)+(r.free ? " · "+mlVol(r.free)+" libres" : "")+'</option>'; }).join("")+'</select>' : "")
          + '</section>'; }).join("") + '</div>';
  }
  function mlIgPost(url, payload, kind, okText){
    mlIgMsg[kind] = {ok:true, t:"…"}; mlCfgInteg();
    return post(url, payload, 30000).then(function(j){
      if(j && j.ok){ if(j.integ) mlIg = j.integ; mlIgMsg[kind] = {ok:true, t:okText(j)}; var ki = sov.querySelector('#ml-'+kind+'-key'); if(ki) ki.value = ""; mlSrchSync(); mlQueueLoad(); if(mlHome) mlHomeRender(); }
      else mlIgMsg[kind] = {ok:false, t:"Échec : "+((j && j.error) || "réponse inattendue")};
      mlCfgInteg();
    }).catch(function(){ mlIgMsg[kind] = {ok:false, t:"Serveur injoignable"}; mlCfgInteg(); });
  }
  sov.addEventListener("click", function(e){
    if(mlCfgTab()!=="ml-integ") return;
    var t = e.target.closest("button"); if(!t || t.disabled) return;
    var k = t.getAttribute("data-k"), nm = k==="radarr" ? "Radarr" : "Sonarr"; if(!k) return;
    var url = (sov.querySelector('#ml-'+k+'-url') || {}).value || "", key = (sov.querySelector('#ml-'+k+'-key') || {}).value || "";
    if(t.getAttribute("data-ig")==="enabled") return mlIgPost("/integ", {kind:k, enabled:!(mlIg[k] && mlIg[k].enabled)}, k, function(){ return nm+(mlIg[k].enabled ? " activé" : " désactivé")+"."; });
    var a = t.getAttribute("data-ia");
    if(a==="test") return mlIgPost("/integ/test", {kind:k, url:url, key:key}, k, function(j){ return "Connexion réussie : "+nm+" "+j.version+" · "+j.profiles.length+" profil"+(j.profiles.length>1?"s":"")+", "+j.roots.length+" dossier"+(j.roots.length>1?"s":"")+" racine. Adresse et clé enregistrées."; });
    if(a==="save") return mlIgPost("/integ", {kind:k, url:url, key:key}, k, function(){ return "Enregistré. « Tester » pour vérifier."; });
    if(a==="forget") return askConfirm("Oublier l'adresse et la clé de "+nm+" ?", true, function(){ mlIgPost("/integ", {kind:k, forget:true}, k, function(){ return nm+" oublié."; }); });
  });
  sov.addEventListener("change", function(e){
    var s = e.target; if(!s.hasAttribute || !s.hasAttribute("data-is")) return;
    var k = s.getAttribute("data-k"), f = s.getAttribute("data-is"), o = {kind:k}; o[f] = s.value;
    mlIgPost("/integ", o, k, function(){ return f==="profile" ? "Profil de qualité enregistré." : "Dossier racine enregistré."; });
  });
  
  mlCfgRender_suite.push(function(_r){  if(sov.classList.contains("open") && mlCfgTab()==="ml-integ") mlCfgInteg(); });
  mlDataHooks.push(function(){ if(mlIg) mlQueueLoad(); });

  mlIgLoad();

  /* ================= v167 : ÉCRAN DE CHARGEMENT =================
     L'écran (#ml-loader, posé par index.html avec le chien en filigrane) reste jusqu'à ce que
     les cinq lectures soient faites : réglages, sites + dernière collecte, historique,
     intégrations, notifications. Réussie ou non, chaque lecture compte (le site sait afficher
     une erreur). Garde-fou : au bout de 15 s, le site s'affiche quand même et le dit. */
  var ML_BOOT = [["settings","Réglages"],["sites","Sites et dernière collecte"],["history","Historique des collectes"],["integ","Intégrations"],["alerts","Notifications"]];
  var mlBoot = {done:{}, over:false};
  window.__mlBoot = true;
  function mlBootUi(){
    var L = document.getElementById("ml-loader"); if(!L) return;
    var n = ML_BOOT.filter(function(s){ return mlBoot.done[s[0]]; }).length, next = ML_BOOT.filter(function(s){ return !mlBoot.done[s[0]]; })[0];
    L.classList.add("mll-prog");
    var bar = L.querySelector(".mll-bar span"); if(bar){ bar.style.transform = "none"; bar.style.width = Math.max(8, n/ML_BOOT.length*100)+"%"; }
    var st = L.querySelector("#mll-step"); if(st) st.textContent = next ? "Lecture : "+next[1].toLowerCase()+"…" : "Prêt";
  }
  function mlBootEnd(late){
    if(mlBoot.over) return; mlBoot.over = true;
    var L = document.getElementById("ml-loader"); if(!L) return;
    L.classList.add("mll-done"); setTimeout(function(){ if(L.parentNode) L.parentNode.removeChild(L); }, 500);
    if(late){ var miss = ML_BOOT.filter(function(s){ return !mlBoot.done[s[0]]; }).map(function(s){ return s[1].toLowerCase(); });
      if(miss.length) mlToast("Affiché sans attendre : "+miss.join(", ")+" (lecture en cours)"); }
  }
  function mlBootStep(k){
    if(mlBoot.over || mlBoot.done[k]) return; mlBoot.done[k] = 1; mlBootUi();
    if(ML_BOOT.every(function(s){ return mlBoot.done[s[0]]; })) setTimeout(function(){ mlBootEnd(false); }, 150);
  }
  mlBootUi();
  setTimeout(function(){ mlBootEnd(true); }, 15000);

  /* ================= v168 : ASSISTANT « AJOUTER UN SITE » (tranche 7, formulaire simple) =================
     Trois écrans comme la maquette : le site (adresse ou liste des trackers connus, nom, méthode),
     la connexion (identifiants ou cookies, récapitulatif), le test puis l'ajout. Le moteur reste celui
     de la fenêtre existante : ses champs sont remplis en coulisse, puis buildSite() → /test → /confirm.
     Le bot ne se connecte qu'une fois par « Tester » (jamais de nouvel essai automatique).
     « Réglages avancés » ouvre la fenêtre complète, préremplie, pour tout le reste. */
  var W = null;
  function mlWizBlank(){ return {screen:"site", url:"", domain:"", tracker:null, name:"", nameTouched:false, method:"user", user:"", pass:"", totp:"", cookies:"", ua:navigator.userAgent || "", err:"", busy:false, log:"", ok:null, added:null}; }
  var mlWiz = el('<div class="ml-wiz" hidden role="dialog" aria-modal="true" aria-labelledby="ml-wiz-t"><div class="ml-wizin"></div></div>');
  document.body.appendChild(mlWiz);
  var mlTrList = el('<datalist id="ml-trlist"></datalist>');
  TRACKERS.forEach(function(t){ var o = document.createElement("option"); o.value = t.n; o.label = t.d; mlTrList.appendChild(o); });
  document.body.appendChild(mlTrList);
  function mlWizClose(){
    if(staged && !(W && W.added)){ post("/cancel", {slug:staged.slug, created:staged.created}).catch(function(){}); }
    staged = null; W = null; mlWiz.hidden = true; document.body.style.overflow = "";
  }
  function mlDomainOf(v){
    var s = String(v || "").trim().replace(/^https?:\/\//i, "").split(/[\/?#]/)[0].toLowerCase();
    return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(s) ? s : "";
  }
  function mlNameFrom(dom){ var b = dom.replace(/^www\./, "").split(".")[0] || dom; return b.charAt(0).toUpperCase() + b.slice(1); }
  function mlNameTaken(n){ var l = String(n || "").trim().toLowerCase(); return mlD.sites.some(function(s){ return (s.name || "").toLowerCase()===l; }); }
  function mlWizSetAddr(v){
    var t = TRACKERS.filter(function(x){ return x.n.toLowerCase()===String(v).trim().toLowerCase(); })[0], dom;
    if(t){ dom = t.d.replace(/^www\./, ""); W.url = "https://"+t.d; } else { dom = mlDomainOf(v); W.url = v; }
    W.domain = dom; W.tracker = t || (dom ? knownByDomain(dom) : null);
    if(!W.nameTouched) W.name = W.tracker ? W.tracker.n : (dom ? mlNameFrom(dom) : "");
    if(W.tracker) W.method = W.tracker.au==="key" ? "key" : (W.tracker.au==="cookie" ? "cookie" : "user");
  }
  /* Remplit la fenêtre existante (cachée) avec les choix de l'assistant. */
  function mlWizPrepare(){
    var keep = staged;   // reset() oublie l'essai en cours : on le garde pour pouvoir l'annuler ou le valider
    editOrig = null; reset(); staged = keep;
    if(W.tracker){ fillFromTracker(W.tracker); }
    else { goManual(true); Q("#av-domain").value = W.domain; Q("#av-adv").open = true; }
    Q("#av-name").value = W.name.trim();
    if(!(W.tracker && W.tracker.au==="key")) setAuthMode(W.method==="cookie" ? "cookie" : "user");
    Q("#av-user").value = W.user; Q("#av-pass").value = W.pass; Q("#av-totp").value = W.totp;
    var ck = Q("#av-cookies"); if(ck) ck.value = W.cookies; Q("#av-ua").value = W.ua;
    setMode("test");
  }
  function mlWizFields(){   // ce que demande la méthode choisie, d'après la fenêtre préparée
    mlWizPrepare();
    return {user:Q("#av-userfield").style.display!=="none", userLab:Q("#av-userlabel").textContent, pass:Q("#av-pass").parentNode.style.display!=="none",
            passLab:Q("#av-passlabel").textContent, cookies:Q("#av-cookieblock").style.display!=="none", totp:Q("#av-2farow").style.display!=="none" || !W.tracker,
            totpReq:!!(W.tracker && W.tracker.to)};
  }
  var ML_WSTEPS = [["site","Le site"],["conn","La connexion"],["test","Le test et l'ajout"]];
  function mlWizRead(){
    var g = function(id){ var e = mlWiz.querySelector("#"+id); return e ? e.value : null; };
    if(g("mlw-user")!==null) W.user = g("mlw-user"); if(g("mlw-pass")!==null) W.pass = g("mlw-pass"); if(g("mlw-totp")!==null) W.totp = g("mlw-totp").trim();
    if(g("mlw-ck")!==null) W.cookies = g("mlw-ck"); if(g("mlw-ua")!==null) W.ua = g("mlw-ua").trim();
  }
  function mlWizTest(){
    mlWizRead(); W.err = ""; mlWizPrepare();
    var site = buildSite();
    if(!site){ W.err = buildErr || "Il manque une information : identifiant, mot de passe ou cookies."; W.screen = "conn"; return mlWizRender(); }
    W.screen = "test"; W.busy = true; W.ok = null; W.log = ""; mlWizRender();
    var prev = staged, me = W;
    post("/test", {site:site, original_slug:null, draft_slug:prev && prev.slug}).then(function(j){
      var cr = !!(j && j.ok) && (j.created || !!(prev && prev.created && prev.slug===j.slug));   // v225 : un second essai garde « créé »
      // v225 : assistant quitté pendant le test : l'essai écrit par le serveur est annulé à son retour
      if(W!==me){ if(j && j.ok && j.slug) post("/cancel", {slug:j.slug, created:cr}).catch(function(){}); return; }
      W.busy = false;
      if(!j || !j.ok){ W.ok = false; W.err = "Erreur : "+((j && j.error) || "réponse inattendue"); return mlWizRender(); }
      if(prev && prev.created && prev.slug!==j.slug) post("/cancel", {slug:prev.slug, created:true}).catch(function(){});
      staged = {slug:j.slug, created:cr}; W.ok = !!j.login_ok; W.log = j.log || ""; mlWizRender();
    }).catch(function(e){ if(W!==me) return; W.busy = false; W.ok = false; W.err = "Service injoignable."; mlWizRender(); });
  }
  function mlWizAdd(){
    if(!staged) return;
    var payload = {slug:staged.slug, original_slug:null};
    if(W.tracker && W.tracker.lg && W.tracker.id){ payload.logo = W.tracker.id; payload.icon_key = W.name.trim().toLowerCase(); }
    W.busy = true; mlWizRender();
    post("/confirm", payload).then(function(j){
      W.busy = false;
      if(j && j.ok){ W.added = j.slug || staged.slug; staged = null; refresh(true); mlToast("« "+W.name.trim()+" » ajouté"); }
      else { W.err = "Ajout refusé : "+((j && j.error) || "erreur"); W.ok = false; }
      mlWizRender();
    }).catch(function(){ W.busy = false; W.err = "Ajout impossible : service injoignable."; W.ok = false; mlWizRender(); });
  }
  function mlWizAdvanced(){   // la fenêtre complète, préremplie ; l'éventuel test réussi est conservé
    mlWizRead(); mlWizPrepare();
    var keep = staged, ok = W.ok, px = W.proxy || "";   // v225 : le proxy choisi suit vers les réglages avancés
    W = null; mlWiz.hidden = true; document.body.style.overflow = "";
    staged = keep; Q("#av-title").textContent = "Ajouter un site";
    if(keep && ok){ setMode("add"); showResult(true, "<b>✓ Connexion réussie.</b> Clique sur « Ajouter » pour valider, ou ajuste puis reteste."); }
    mlEditShow(null, {add:true, ok:!!(keep && ok), adv:true, proxy:px});   // v224, v225 : proxy
  }
  mlWiz.addEventListener("input", function(e){
    var id = e.target.id; if(!W) return;
    if(id==="mlw-url"){ mlWizSetAddr(e.target.value); var pos = e.target.selectionStart; mlWizRender(); var u = mlWiz.querySelector("#mlw-url"); u.focus(); try{ u.setSelectionRange(pos, pos); }catch(_){} }
    else if(id==="mlw-name"){ W.name = e.target.value; W.nameTouched = true; var p2 = e.target.selectionStart; mlWizRender(); var n = mlWiz.querySelector("#mlw-name"); n.focus(); try{ n.setSelectionRange(p2, p2); }catch(_){} }
  });
  mlWiz.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled || !W) return;
    if(t.hasAttribute("data-wm")){ W.method = t.getAttribute("data-wm"); return mlWizRender(); }
    var a = t.getAttribute("data-w");
    if(a==="close") return mlWizClose();
    if(a==="next"){ W.screen = "conn"; W.err = ""; mlWizRender(); var f = mlWiz.querySelector("#mlw-user,#mlw-pass,#mlw-ck"); if(f) f.focus(); return; }
    if(a==="back"){ mlWizRead(); W.screen = W.screen==="conn" ? "site" : "conn"; W.busy = false; return mlWizRender(); }
    if(a==="test") return mlWizTest();
    if(a==="add") return mlWizAdd();
    if(a==="adv") return mlWizAdvanced();
    if(a==="again"){ W = mlWizBlank(); return mlWizRender(); }
    if(a==="page"){ var sl = W.added; mlWizClose(); closeSettings(); return mlGo("site/"+sl); }
    if(a==="inspect"){ var sl2 = W.added, nm = W.name.trim(); mlWizClose(); return openInspect(sl2, nm); }
  });
  document.addEventListener("keydown", function(e){
    if(e.key!=="Escape" || mlWiz.hidden) return;
    if(ov.classList.contains("open") || cf.classList.contains("open") || iov.classList.contains("open")) return;
    e.stopPropagation(); if(!(W && W.busy)) mlWizClose();
  }, true);
  // Les boutons « Ajouter un site » ouvrent l'assistant ; la fenêtre complète reste derrière « Réglages avancés ».
  (function(){ var b = mlSites.querySelector("#ml-add"); if(b){ var nb = b.cloneNode(true); b.parentNode.replaceChild(nb, b); nb.addEventListener("click", mlWizOpen); } })();

  // feuilles de style réunies (7), dans leur ordre d'origine : la cascade ne change pas
  var mlCss2 = document.createElement("style"); mlCss2.id = "ml-css-2";
  mlCss2.textContent = [
    /* mlHomeStyle */ `
  .ml-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;align-items:start;grid-auto-flow:row dense}
  .ml-hb{grid-column:span var(--span,12);grid-row:span var(--rows,1);min-width:0}
  .ml-hb>.ml-card{height:100%;box-sizing:border-box}
  .ml-cap{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}
  .ml-capacts{display:flex;gap:8px;align-items:center}
  .ml-chip.ml-sm{min-height:36px;padding:0 12px}
  .ml-card.hov{transition:transform .25s cubic-bezier(.2,.7,.2,1),border-color .25s}
  .ml-card.hov:hover{transform:translateY(-2px);border-color:var(--m-accent)}
  .ml-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}
  .ml-kpi{padding:18px 20px;gap:8px}
  .ml-kring{flex-direction:row;align-items:center;gap:14px}
  .ml-kring svg{flex-shrink:0}
  .ml-kcol{display:flex;flex-direction:column;gap:6px}
  .ml-big{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:32px;line-height:1}
  .ml-of{font-size:17px;color:var(--m-muted)}
  .ml-num{font-variant-numeric:tabular-nums}
  .ml-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:5px;font-size:12px;font-weight:600;white-space:nowrap}
  .ml-pills{display:flex;gap:8px;flex-wrap:wrap}
  .ml-pillbtn{border:0;min-height:36px;font-size:13px;cursor:pointer;white-space:normal;text-align:left;max-width:100%;line-height:1.35;padding-top:6px;padding-bottom:6px}
  .ml-brow{display:flex;align-items:center;gap:12px;min-height:34px}
  .ml-lnk{background:none;border:0;padding:0;font-size:14px;text-align:left;min-height:34px;width:124px;flex-shrink:0;color:var(--m-fg);cursor:pointer;
    text-decoration:underline dotted;text-underline-offset:4px;text-decoration-color:var(--m-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ml-lnk:hover{color:var(--m-accent-ink)}
  .ml-track{flex-grow:1;height:10px;border-radius:3px;background:var(--m-track);overflow:hidden}
  .ml-fill{height:100%;width:0;border-radius:3px;transition:width 1.1s cubic-bezier(.2,.7,.2,1)}
  .ml-bval{min-width:92px;text-align:right;font-size:14px;font-weight:500;white-space:nowrap}
  .ml-wide .ml-bval{min-width:136px}
  .ml-note{font-size:12px;line-height:1.5}
  .ml-gap6{gap:6px}
  .ml-mini{display:flex;align-items:center;gap:12px;min-height:40px;border-bottom:1px solid var(--m-line)}
  .ml-mini:last-child{border-bottom:0}
  .ml-dot{width:8px;height:8px;border-radius:2px;flex-shrink:0;background:var(--m-muted)}
  .ml-dot.ok{background:var(--m-ok)} .ml-dot.bad{background:var(--m-bad)}
  .ml-mup{width:100px;text-align:right}
  .ml-mra{width:64px;text-align:right;font-size:14px;font-weight:600}
  .ml-donut{display:flex;align-items:center;justify-content:center;position:relative}
  .ml-donutc{position:absolute;display:flex;flex-direction:column;align-items:center;gap:2px}
  .ml-dtot{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:22px}
  .ml-legend{display:flex;flex-direction:column;gap:6px}
  .ml-legend>div{display:flex;align-items:center;gap:10px;font-size:14px}
  .ml-legend>div>span:first-child{width:12px;height:12px;border-radius:2px;flex-shrink:0}
  .ml-ranks{display:flex;flex-wrap:wrap;gap:10px}
  .ml-rank{display:inline-flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:8px;background:var(--m-bg);border:1px solid var(--m-line);text-align:left;color:var(--m-fg);cursor:pointer;min-height:44px}
  .ml-rank:hover{border-color:var(--m-accent)}
  .ml-ini{width:32px;height:32px;border-radius:6px;display:flex;align-items:center;justify-content:center;background:var(--m-panel);font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:12px;color:var(--m-accent-ink)}
  .ml-rcol{display:flex;flex-direction:column;line-height:1.2}
  .ml-rname{font-size:15px;font-weight:600}
  .ml-oth{display:flex;flex-direction:column;gap:6px;padding-top:8px;border-top:1px solid var(--m-line);font-size:14px;line-height:1.5}
  .ml-rise{animation:ml-rise .6s cubic-bezier(.2,.7,.2,1) both}
  @keyframes ml-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .ml-still .ml-rise{animation:none}
  .ml-still .ml-fill{transition:none}
  html.ml[data-motion=off] .ml-rise,html.ml[data-motion=off] .ml-fill,html.ml[data-motion=off] .ml-card.hov{animation:none!important;transition:none!important}
  html.ml[data-motion=off] .ml-card.hov:hover{transform:none}
  @media (prefers-reduced-motion: reduce){.ml-rise,.ml-fill,.ml-card.hov{animation:none!important;transition:none!important}.ml-card.hov:hover{transform:none}}
  @media (max-width:900px){.ml-hb{grid-column:1/-1;grid-row:auto}.ml-lnk{width:96px}.ml-mup{width:84px}}`,
    /* mlSitesStyle */ `
  .ml-legacy[hidden]{display:none!important}
  .ml-ph>.ml-chips{flex-direction:row;flex-grow:0;align-items:center}
  .ml-av{position:relative;width:40px;height:40px;border-radius:8px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:var(--m-accent-bg);color:var(--m-accent-ink);font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;overflow:hidden}
  .ml-av img{position:absolute;inset:6px;width:28px;height:28px;object-fit:contain}
  .ml-av.big{width:68px;height:68px;border-radius:10px;font-size:24px}
  .ml-av.big img{inset:12px;width:44px;height:44px}
  .ml-stl{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:600}
  .ml-stl .ml-dot,.ml-pill .ml-dot{width:8px;height:8px;display:inline-block}
  .ml-slist{padding:0;gap:0;overflow:hidden}
  .ml-sscroll{overflow-x:auto}
  .ml-stable{min-width:1180px}
  .ml-shead,.ml-srow{display:grid;align-items:center;column-gap:12px;padding:0 24px;border-bottom:1px solid var(--m-line)}
  .ml-shead{min-height:44px;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--m-muted)}
  .ml-srow{min-height:64px;padding-top:6px;padding-bottom:6px;cursor:pointer;transition:background .12s}
  html.ml[data-density=compacte] .ml-srow{min-height:48px;padding-top:2px;padding-bottom:2px}
  .ml-srow:last-child{border-bottom:0}
  .ml-srow:hover{background:var(--m-hover)}
  .ml-srow.off{opacity:.6}
  .ml-srow .r,.ml-shead .r{text-align:right}
  .ml-scell{display:flex;align-items:center;gap:14px;min-width:0}
  .ml-sname{display:flex;flex-direction:column;gap:3px;min-width:0;align-items:flex-start}
  .ml-sn{font-weight:600;font-size:16px}
  .ml-sline{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  .ml-sup{font-size:15px;font-weight:500}
  .ml-mut{font-size:14px;color:var(--m-muted)}
  .ml-small{font-size:13px}
  .ml-na{opacity:.55}
  .ml-sra{padding-left:24px;display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}
  .ml-sra>.ml-num{width:62px;flex-shrink:0}
  .ml-oth2{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ml-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px}
  .ml-scard{text-align:left;align-items:stretch;gap:12px;cursor:pointer;color:var(--m-fg);font:inherit}
  .ml-scard.off{opacity:.6}
  .ml-scard-h{display:flex;align-items:center;gap:12px}
  .ml-scard-n{flex-grow:1;font-weight:600;font-size:17px}
  .ml-scard-p{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  .ml-scard-v{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .ml-scard-up{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:24px;color:var(--m-accent)}
  .ml-scard-f{display:flex;justify-content:space-between;gap:10px}
  .ml-sitenav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .ml-shead2{flex-direction:row;align-items:center;gap:20px;flex-wrap:wrap}
  .ml-shead2-c{flex-grow:1;display:flex;flex-direction:column;gap:8px;min-width:240px}
  .ml-shead2-a{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  .ml-shead2-a .ml-chip:disabled{opacity:.6;cursor:default}
  .ml-shead2-a .ml-chip svg{width:16px;height:16px}
  .ml-del:hover{background:var(--m-bad-bg)!important;color:var(--m-bad)!important}
  .ml-othv{font-size:14px;line-height:1.5}
  .ml-ctrl{gap:10px 24px}
  .ml-chip:disabled{opacity:.45;cursor:default}
  .ml-chart{display:block;max-height:340px;overflow:visible}
  .ml-draw{stroke-dasharray:1;stroke-dashoffset:0;animation:ml-draw 1.2s cubic-bezier(.2,.7,.2,1) both}
  @keyframes ml-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  html.ml[data-motion=off] .ml-draw{animation:none}
  @media (prefers-reduced-motion: reduce){.ml-draw{animation:none}}
  .ml-from{display:flex;align-items:center;gap:10px;font-size:15px;flex-wrap:wrap}
  .ml-vbar{display:flex;height:28px;border-radius:4px;overflow:hidden;background:var(--m-track)}
  .ml-vbuf{padding-top:8px;border-top:1px solid var(--m-line)}
  .ml-read{display:flex;flex-direction:column}
  .ml-read>div{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--m-line)}
  .ml-read>div>span:last-child{font-weight:600;text-align:right}
  @media (max-width:900px){.ml-shead2-a{width:100%}}`,
    /* mlStatStyle */ `
  .ml-chip.ml-xs{min-height:32px;padding:0 10px;font-size:13px}
  .ml-leg{display:flex;gap:8px 20px;flex-wrap:wrap}
  .ml-leg>span{display:inline-flex;align-items:center;gap:8px;font-size:14px}
  .ml-leg i{width:14px;height:4px;border-radius:2px;display:inline-block}
  .ml-mark{position:absolute;top:0;bottom:0;width:2px;background:var(--m-fg);opacity:.6}
  .ml-totals{display:flex;flex-direction:column;gap:2px}
  .ml-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
  .ml-cal.mini{gap:4px}
  .ml-calh{text-align:center;font-size:12px;font-weight:600;color:var(--m-muted)}
  .ml-cald{min-height:66px;border-radius:6px;border:1px solid var(--m-line);background:transparent;color:var(--m-fg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding:0}
  .ml-cal.mini .ml-cald{min-height:34px;font-size:12px;font-weight:600;border-radius:4px}
  .ml-cald span{font-size:15px;font-weight:600}
  .ml-cal.mini .ml-cald span{font-size:12px}
  .ml-cald small{font-size:11px}
  .ml-cald.ok{background:var(--m-ok-bg);border-color:var(--m-ok);color:var(--m-ok)}
  .ml-cald.bad{background:var(--m-bad-bg);border-color:var(--m-bad);color:var(--m-bad)}
  .ml-cald.next{border-style:dashed;border-color:var(--m-accent);color:var(--m-accent-ink)}
  .ml-cald.today{box-shadow:inset 0 0 0 2px var(--m-fg)}
  .ml-cald[aria-pressed=true]{outline:2px solid var(--m-accent);outline-offset:1px}
  .ml-cald:hover{border-color:var(--m-accent)}
  .ml-calleg{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--m-muted)}
  .ml-calleg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px;border:1px solid}
  .ml-calleg i.ok{background:var(--m-ok-bg);border-color:var(--m-ok)} .ml-calleg i.bad{background:var(--m-bad-bg);border-color:var(--m-bad)} .ml-calleg i.next{border-style:dashed;border-color:var(--m-accent)}
  .ml-calv{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:22px}
  .ml-lay2{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px;align-items:start}
  .ml-daycard{position:sticky;top:16px}
  .ml-dayl{display:flex;flex-direction:column;max-height:520px;overflow-y:auto}
  .ml-dayl>div{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--m-line)}
  @media (max-width:1100px){.ml-lay2{grid-template-columns:1fr}.ml-daycard{position:static}}
  @media (max-width:600px){.ml-cald{min-height:48px}.ml-cald small{display:none}}`,
    /* mlCfgStyle */ `
  html.ml .ml-navg{display:block;margin:14px 0 2px 13px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--m-muted)}
  html.ml .cfg-tab.ml-sub{padding-left:24px}
  .ml-hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
  .ml-hubt{text-align:left;cursor:pointer;color:var(--m-fg);font:inherit;min-height:110px}
  .ml-llist{display:flex;flex-direction:column}
  .ml-lrow{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--m-line)}
  .ml-lrow.na{opacity:.55}
  .ml-lname{flex:1 1 200px;font-weight:500}
  .ml-prev{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:6px;grid-auto-flow:row dense}
  .ml-prev span{background:var(--m-accent-bg);color:var(--m-accent-ink);border-radius:4px;padding:6px;font-size:11px;font-weight:600;min-height:28px;overflow:hidden}
  .ml-trow{display:flex;align-items:center;gap:12px;justify-content:space-between;min-height:52px;border-bottom:1px solid var(--m-line)}
  .ml-trow>span:first-child{display:flex;flex-direction:column;gap:2px}
  .ml-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}
  .ml-fiche{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:16px;align-items:start}
  .ml-wide2{grid-column:1/-1}
  .ml-step{display:inline-flex;align-items:center;gap:8px}
  .ml-step .ml-num{min-width:32px;text-align:center;font-weight:600}
  .ml-crow .ml-sw,.ml-crow .ml-step{cursor:pointer}
  .ml-inp{width:100%;box-sizing:border-box;border:1px solid var(--m-line);border-radius:6px;background:var(--m-bg);color:var(--m-fg);padding:10px 12px;font:inherit;font-size:15px;resize:vertical}
  .ml-danger:hover{background:var(--m-bad-bg)!important;border-color:var(--m-bad)!important;color:var(--m-bad)!important}
  .ml-notep{margin:0;padding:8px 10px;border-radius:6px;background:var(--m-track);font-size:14px;line-height:1.45;white-space:pre-wrap}
  @media (max-width:1100px){.ml-fiche{grid-template-columns:1fr}}
  @media (max-width:900px){.ml-two{grid-template-columns:1fr}}`,
    /* mlBellStyle */ `
  #ml-bell{position:relative}
  .ml-badge{position:absolute;top:3px;right:3px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:4px;background:var(--m-accent);color:var(--m-onaccent);font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}
  .ml-badge[hidden]{display:none}
  .ml-halo{position:absolute;inset:0;border-radius:6px;border:2px solid var(--m-accent);pointer-events:none;opacity:0}
  @keyframes ml-ring{0%,40%,100%{transform:rotate(0)}5%{transform:rotate(17deg)}10%{transform:rotate(-15deg)}15%{transform:rotate(12deg)}20%{transform:rotate(-9deg)}25%{transform:rotate(6deg)}30%{transform:rotate(-3deg)}35%{transform:rotate(1deg)}}
  @keyframes ml-clap{0%,40%,100%{transform:translateX(0)}5%{transform:translateX(-1.7px)}10%{transform:translateX(1.9px)}15%{transform:translateX(-1.5px)}20%{transform:translateX(1.1px)}25%{transform:translateX(-.7px)}30%{transform:translateX(.3px)}}
  @keyframes ml-halo{0%{opacity:0;transform:scale(1)}4%{opacity:.85}45%{opacity:0;transform:scale(1.6)}100%{opacity:0;transform:scale(1.6)}}
  @keyframes ml-beat{0%,100%{transform:scale(1)}12%{transform:scale(1.35)}25%{transform:scale(1)}}
  #ml-bell.ring .ml-bring{transform-box:view-box;transform-origin:12px 3px;animation:ml-ring 1.8s ease-in-out infinite}
  #ml-bell.ring .ml-bclap{transform-box:view-box;transform-origin:12px 17px;animation:ml-clap 1.8s ease-in-out infinite}
  #ml-bell.ring .ml-halo{animation:ml-halo 1.8s ease-out infinite}
  #ml-bell.ring .ml-badge{animation:ml-beat .9s ease-in-out infinite}
  #ml-bell.urgent .ml-bring,#ml-bell.urgent .ml-bclap,#ml-bell.urgent .ml-halo{animation-duration:1.2s}
  #ml-bell:hover .ml-bring{transform-box:view-box;transform-origin:12px 3px;animation:ml-ring .9s ease-in-out infinite}
  html.ml[data-motion=off] #ml-bell .ml-bring,html.ml[data-motion=off] #ml-bell .ml-bclap,html.ml[data-motion=off] #ml-bell .ml-halo,html.ml[data-motion=off] #ml-bell .ml-badge{animation:none!important}
  @media (prefers-reduced-motion: reduce){#ml-bell .ml-bring,#ml-bell .ml-bclap,#ml-bell .ml-halo,#ml-bell .ml-badge{animation:none!important}}
  .ml-bellwrap[hidden]{display:none}
  .ml-bellback{position:fixed;inset:0;background:transparent;border:0;z-index:39;cursor:default}
  .ml-bellp{position:fixed;top:84px;right:max(16px,calc((100vw - 1440px)/2 + 32px));width:min(440px,calc(100vw - 32px));max-height:calc(100vh - 110px);overflow-y:auto;z-index:40;background:var(--m-panel);color:var(--m-fg);border:1px solid var(--m-line);border-radius:10px;padding:16px;display:flex;flex-direction:column;gap:12px;box-shadow:0 16px 40px rgba(0,0,0,.4);box-sizing:border-box}
  .ml-bact{display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;border:1px solid var(--m-line);border-radius:8px;background:var(--m-bg);color:var(--m-fg);width:100%;cursor:pointer;font-size:14px;line-height:1.4}
  .ml-bact.new{border-color:var(--m-accent)}
  .ml-bfeed{display:flex;align-items:center;gap:8px;padding:4px 0 4px 4px;border-bottom:1px solid var(--m-line)}
  .ml-bdot{width:8px;height:8px;border-radius:2px;background:var(--m-accent);flex-shrink:0;opacity:.2}
  .ml-bdot.on{opacity:1}
  .ml-bfeedb{display:flex;flex-direction:column;gap:4px;text-align:left;border:0;background:transparent;color:var(--m-fg);padding:0;flex:1;min-height:44px;justify-content:center;cursor:pointer;font-size:14px}
  @media (max-width:900px){.ml-bellp{top:136px}}`,
    /* mlIgStyle */ `
  .ml-igrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:16px;align-items:start}
  .ml-igrid .ml-card{gap:10px}
  .ml-igrid .ml-inp{min-height:44px}
  .ml-qrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
  .ml-qmain{flex:1;min-width:180px;display:flex;flex-direction:column;gap:6px}
  .ml-qside{width:150px;display:flex;flex-direction:column;align-items:flex-end;text-align:right}
  .ml-srch{position:relative}
  .ml-srch[hidden]{display:none}
  #ml-sbtn{position:relative;z-index:2}
  .ml-srch-f{position:absolute;top:0;right:44px;z-index:1;display:flex;align-items:center;gap:8px;height:44px;padding:0 8px 0 12px;box-sizing:border-box;width:min(470px,62vw);background:var(--m-panel);border:1px solid var(--m-accent);border-radius:8px;
    opacity:0;visibility:hidden;clip-path:inset(0 0 0 100%);transition:clip-path .32s cubic-bezier(.2,.8,.2,1),opacity .2s ease,visibility 0s linear .32s}
  .ml-srch:hover .ml-srch-f,.ml-srch:focus-within .ml-srch-f{opacity:1;visibility:visible;clip-path:inset(0 0 0 0);transition:clip-path .32s cubic-bezier(.2,.8,.2,1),opacity .2s ease,visibility 0s}
  .ml-srch-f input{flex:1;min-width:0;height:36px;border:0;background:transparent;color:var(--m-fg);font:inherit;font-size:15px;outline:none}
  .ml-srch-p{position:absolute;top:44px;right:0;width:min(520px,calc(100vw - 32px));z-index:3;padding-top:6px;opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .2s ease,transform .25s ease,visibility 0s linear .25s}
  .ml-srch:hover .ml-srch-p,.ml-srch:focus-within .ml-srch-p{opacity:1;visibility:visible;transform:none;transition:opacity .2s ease .1s,transform .25s ease .1s,visibility 0s}
  .ml-srch-p[hidden]{display:none}
  .ml-srch-in{background:var(--m-panel);border:1px solid var(--m-line);border-radius:10px;padding:8px 14px;max-height:70vh;overflow-y:auto;box-shadow:0 16px 40px rgba(0,0,0,.4)}
  .ml-sres{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--m-line)}
  .ml-sres:first-child{border-top:0}
  .ml-sini{width:36px;height:50px;border-radius:4px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:var(--m-accent-bg);color:var(--m-accent-ink);font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px}
  .ml-scol{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
  .ml-sov{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35}
  .ml-srch #ml-sbtn svg{transition:transform .3s}
  .ml-srch:hover #ml-sbtn svg{transform:scale(1.12) rotate(-8deg)}
  html.ml[data-motion=off] .ml-srch-f,html.ml[data-motion=off] .ml-srch-p,html.ml[data-motion=off] #ml-sbtn svg{transition:none!important}
  @media (prefers-reduced-motion: reduce){.ml-srch-f,.ml-srch-p,#ml-sbtn svg{transition:none!important}}
  @media (max-width:900px){.ml-srch-f{position:fixed;top:12px;left:12px;right:12px;width:auto}.ml-srch-p{position:fixed;top:60px;left:12px;right:12px;width:auto}}`,
    /* mlWizStyle */ `
  .ml-wiz{position:fixed;inset:0;z-index:9995;overflow:auto;background:var(--m-bg);color:var(--m-fg)}
  .ml-wiz[hidden]{display:none}
  .ml-wizin{max-width:1100px;margin:0 auto;padding:24px 32px 64px;display:flex;flex-direction:column;gap:20px;box-sizing:border-box}
  .ml-wsteps{display:flex;gap:8px;list-style:none;margin:0;padding:0;flex-wrap:wrap}
  .ml-wsteps li{display:flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:8px;border:1px solid var(--m-line);color:var(--m-muted);font-weight:500}
  .ml-wsteps li span{width:28px;height:28px;border-radius:6px;display:flex;align-items:center;justify-content:center;background:var(--m-track);font-weight:700}
  .ml-wsteps li.on{border-color:var(--m-accent);color:var(--m-fg)} .ml-wsteps li.on span{background:var(--m-accent);color:var(--m-onaccent)}
  .ml-wsteps li.done span{background:var(--m-ok-bg);color:var(--m-ok)}
  .ml-wgrid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px;align-items:start}
  .ml-wgrid .ml-inp{min-height:44px}
  .ml-wintro{margin:0;line-height:1.55}
  .ml-wnote{font-size:13px;line-height:1.5;padding:8px 10px;border-radius:6px;background:var(--m-track)}
  .ml-wnote.ok{background:var(--m-ok-bg);color:var(--m-ok)} .ml-wnote.bad{background:var(--m-bad-bg);color:var(--m-bad)}
  .ml-wexpl{line-height:1.5}
  .ml-wlist{margin:0;padding-left:20px;line-height:1.7}
  .ml-wguar{margin:0;font-size:13px;line-height:1.5;padding:10px 12px;border-radius:6px;background:var(--m-accent-bg);color:var(--m-accent-ink)}
  .ml-wfoot{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .ml-wbusy{display:flex;align-items:center;gap:12px;font-size:15px;padding:8px 0}
  .ml-wres{border-radius:8px;padding:14px 16px}
  .ml-wres p{margin:6px 0 0;line-height:1.5}
  .ml-wres.ok{background:var(--m-ok-bg);color:var(--m-ok)} .ml-wres.bad{background:var(--m-bad-bg);color:var(--m-bad)}
  .ml-wres .ml-h3{color:inherit}
  .ml-wlog summary{cursor:pointer;color:var(--m-accent-ink);min-height:32px;display:flex;align-items:center}
  .ml-wlog pre{margin:8px 0 0;max-height:300px;overflow:auto;font:12px/1.5 ui-monospace,monospace;white-space:pre-wrap;background:var(--m-bg);border:1px solid var(--m-line);border-radius:6px;padding:10px}
  @media (max-width:900px){.ml-wgrid{grid-template-columns:1fr}.ml-wizin{padding:16px 14px 48px}}`
  ].join("\n");
  document.head.appendChild(mlCss2);

  /* ================= v169 : COLLECTE, SÉCURITÉ ET NOTIFICATIONS EN PLEINE PAGE (§6.7) =================
     Collecte : fréquence lisible (tous les jours / tous les N jours / jours choisis / toutes les N heures),
     prochaines collectes (aperçu avant d'enregistrer), dernière collecte et journal (les commandes existantes,
     déplacées telles quelles). Sécurité : cartes mot de passe, 2FA, HTTPS. Notifications : canaux côte à côte. */
  var ML_JOURS = ["Dim.","Lun.","Mar.","Mer.","Jeu.","Ven.","Sam."];
  var mlCr = null;   // brouillon de planification (copie de settings.cron tant que rien n'est touché)
  function mlCrFrom(c){ c = c || {}; return {mode:["daily","interval","weekdays","hours"].indexOf(c.mode)>=0 ? c.mode : "interval", hour:+c.hour || 0, minute:+c.minute || 0,
    interval_days:Math.max(1, Math.min(60, +c.interval_days || 3)), weekdays:Array.isArray(c.weekdays) ? c.weekdays.map(Number) : [], interval_hours:[2,3,4,6,8,12].indexOf(+c.interval_hours)>=0 ? +c.interval_hours : 6}; }
  function mlCrSame(a, b){ return JSON.stringify(mlCrFrom(a))===JSON.stringify(mlCrFrom(b)); }
  /* Prochaines collectes pour une planification donnée (mêmes règles que cron). */
  function mlRunsOf(c, n){
    c = mlCrFrom(c); var out = [], now = new Date();
    if(c.mode==="hours"){
      for(var i = 0; i < 48*7 && out.length < n; i++){ var t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, c.minute); t.setHours(i);
        if(t > now && t.getHours() % c.interval_hours === 0) out.push(t); }
      return out;
    }
    for(var d = 0; d < 400 && out.length < n; d++){
      var x = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, c.hour, c.minute); if(x <= now) continue;
      if(c.mode==="daily" || (c.mode==="weekdays" && (c.weekdays.length ? c.weekdays.indexOf(x.getDay()) >= 0 : true)) || (c.mode==="interval" && (x.getDate()-1) % c.interval_days === 0)) out.push(x);
    }
    return out;
  }
  function mlHM(c){ return ("0"+c.hour).slice(-2)+":"+("0"+c.minute).slice(-2); }
  function mlPhrase(c){
    c = mlCrFrom(c);
    if(c.mode==="daily") return "Collecte tous les jours à "+mlHM(c)+".";
    if(c.mode==="weekdays") return c.weekdays.length ? "Collecte le "+c.weekdays.slice().sort(function(a, b){ return ((a+6)%7) - ((b+6)%7); }).map(function(d){ return ML_JOURS[d].toLowerCase(); }).join(", ")+" à "+mlHM(c)+"." : "Collecte tous les jours à "+mlHM(c)+" (aucun jour coché).";
    if(c.mode==="hours") return "Collecte toutes les "+c.interval_hours+" heures, à la minute "+("0"+c.minute).slice(-2)+" (0 h, "+c.interval_hours+" h, "+(c.interval_hours*2)+" h…).";
    return c.interval_days===1 ? "Collecte tous les jours à "+mlHM(c)+"." : "Collecte tous les "+c.interval_days+" jours à "+mlHM(c)+" : les jours 1, "+(1+c.interval_days)+", "+(1+2*c.interval_days)+"… de chaque mois (le compte repart le 1er).";
  }
  // mlNextRuns / mlFreq (tranche 4) suivent maintenant aussi le mode « heures »
  function mlNextRuns(n){ return settings.cron && settings.cron.mode ? mlRunsOf(settings.cron, n) : null; }
  function mlFreq(){
    if(!(settings.cron && settings.cron.mode)) return "planification non lue";
    var c = mlCrFrom(settings.cron);
    if(c.mode==="hours") return "toutes les "+c.interval_hours+" heures";
    if(c.mode==="daily" || (c.mode==="interval" && c.interval_days===1)) return "tous les jours à "+mlHM(c);
    if(c.mode==="weekdays") return c.weekdays.length ? "le "+c.weekdays.slice().sort(function(x, y){ return ((x+6)%7) - ((y+6)%7); }).map(function(d){ return ML_JOURS[d].toLowerCase(); }).join(", ")+" à "+mlHM(c) : "tous les jours à "+mlHM(c);
    return "tous les "+c.interval_days+" jours à "+mlHM(c);
  }

  (function(){   // navigation : « Planification » + « Journal » deviennent une seule page
    var nav = sov.querySelector(".cfg-nav"), oldC = nav.querySelector('.cfg-tab[data-tab="cron"]'), oldL = nav.querySelector('.cfg-tab[data-tab="logs"]');
    var b = el('<button class="cfg-tab ml-sub" type="button" data-tab="ml-collecte">Planification et journal</button>');
    b.addEventListener("click", function(){ setTab("ml-collecte"); mlCfgRender(); });
    if(oldC){ nav.insertBefore(b, oldC); oldC.remove(); } else nav.appendChild(b);
    if(oldL) oldL.remove();
    var main = sov.querySelector(".cfg-main"), sec = el('<section class="cfg-sec" data-sec="ml-collecte"><h2>Collecte</h2><div class="ml-cfgbody"></div><div class="ml-card ml-jcard"><h3 class="ml-h3">Journal</h3></div></section>');
    main.insertBefore(sec, main.querySelector('section[data-sec="cron"]'));
    var logs = main.querySelector('section[data-sec="logs"]'), jc = sec.querySelector(".ml-jcard");
    if(logs) Array.prototype.slice.call(logs.children).forEach(function(c){ if(c.tagName!=="H2") jc.appendChild(c); });   // mêmes éléments, mêmes commandes
    // Sécurité : trois cartes
    var se = main.querySelector('section[data-sec="securite"]');
    if(se){
      se.querySelector("h2").textContent = "Sécurité";
      var g = el('<div class="ml-secgrid"><section class="ml-card" aria-label="Mot de passe"><h3 class="ml-h3">Mot de passe</h3></section><section class="ml-card ml-sec2fa" aria-label="Double authentification"><h3 class="ml-h3">Double authentification (2FA)</h3><p class="ml-lab ml-need">Définis d\'abord un mot de passe : le code 2FA s\'ajoute à la connexion.</p></section><section class="ml-card ml-wide2" aria-label="HTTPS"><h3 class="ml-h3">HTTPS</h3></section></div>');
      se.appendChild(g);
      var cards = g.querySelectorAll("section");
      [["#se-pwblock",0],["#se-2fablock",1],["#se-tlsblock",2]].forEach(function(x){ var e = se.querySelector(x[0]); if(e) cards[x[1]].appendChild(e); });
    }
    var al = main.querySelector('section[data-sec="alertes"] h2'); if(al) al.textContent = "Notifications";
  })();
  var mlCrLine = "", mlCrMsg = null, mlCfgLogsOk = false;
  function mlCronExpr(c){ c = mlCrFrom(c); var mn = c.minute, hr = c.hour;
    if(c.mode==="hours") return mn+" */"+c.interval_hours+" * * *";
    if(c.mode==="daily") return mn+" "+hr+" * * *";
    if(c.mode==="weekdays") return mn+" "+hr+" * * "+(c.weekdays.length ? c.weekdays.slice().sort().join(",") : "*");
    return mn+" "+hr+" */"+c.interval_days+" * *"; }
  function mlCrLoad(){ fetch("/cron", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){ if(j && j.ok){ mlCrLine = j.line || "aucune ligne Malinois dans le crontab"; if(j.cron && j.cron.mode) settings.cron = j.cron; if(mlCfgTab()==="ml-collecte") mlCfgCollecte(); } }).catch(function(){}); }
  sov.addEventListener("click", function(e){
    if(mlCfgTab()!=="ml-collecte") return;
    var t = e.target.closest("button"); if(!t || t.disabled || !mlCr) return;
    if(t.hasAttribute("data-cm")){ mlCr.mode = t.getAttribute("data-cm"); mlCrMsg = null; return mlCfgCollecte(); }
    if(t.hasAttribute("data-cd")){ mlCr.interval_days = Math.max(1, Math.min(15, mlCr.interval_days + (+t.getAttribute("data-cd")))); return mlCfgCollecte(); }
    if(t.hasAttribute("data-cw")){ var d = +t.getAttribute("data-cw"), i = mlCr.weekdays.indexOf(d); if(i >= 0) mlCr.weekdays.splice(i, 1); else mlCr.weekdays.push(d); return mlCfgCollecte(); }
    if(t.hasAttribute("data-cr")){ mlCr = mlCrFrom(settings.cron); mlCrMsg = null; return mlCfgCollecte(); }
    if(t.hasAttribute("data-cal")){ closeSettings(); return mlGo("calendrier"); }
    if(t.hasAttribute("data-cs")){
      var o = mlCrFrom(mlCr); t.disabled = true;
      post("/cron", o).then(function(j){
        if(j && j.ok){ settings.cron = j.cron || o; mlCrLine = j.line || ""; mlCr = mlCrFrom(settings.cron); mlCrMsg = {ok:true, t:"Planification enregistrée dans le crontab."}; mlToast("Planification enregistrée"); mlApply(); }
        else mlCrMsg = {ok:false, t:"Non enregistré : "+((j && j.error) || "erreur")};
        mlCfgCollecte();
      }).catch(function(){ mlCrMsg = {ok:false, t:"Non enregistré : serveur injoignable"}; mlCfgCollecte(); });
    }
  });
  sov.addEventListener("change", function(e){
    if(mlCfgTab()!=="ml-collecte" || !mlCr) return;
    var id = e.target.id;
    if(id==="ml-ct"){ var m = /^(\d{1,2}):(\d{2})/.exec(e.target.value || ""); if(m){ mlCr.hour = +m[1]; mlCr.minute = +m[2]; } mlCfgCollecte(); }
    else if(id==="ml-ch"){ mlCr.interval_hours = +e.target.value; mlCfgCollecte(); }
    else if(id==="ml-cmin"){ mlCr.minute = Math.max(0, Math.min(59, +e.target.value || 0)); mlCfgCollecte(); }
  });
  
  mlCfgRender_suite.push(function(_r){  if(sov.classList.contains("open") && mlCfgTab()==="ml-collecte"){ if(!mlCrLine) mlCrLoad(); mlCfgCollecte(); } });
  // les liens vers l'ancienne « Planification » mènent à la nouvelle page

  var mlColStyle = document.createElement("style");
  mlColStyle.textContent = `
  .ml-colgrid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;align-items:start;margin-bottom:16px}
  .ml-colrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .ml-inp.ml-sm2{width:auto;min-width:110px}
  .ml-phrase{margin:0;font-size:16px;font-weight:600;line-height:1.45}
  .ml-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;word-break:break-all}
  .ml-runs{margin:0;padding:0;list-style:none;display:flex;flex-direction:column}
  .ml-runs li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--m-line)}
  .ml-runs li:last-child{border-bottom:0}
  .ml-jcard #lg-out{height:min(60vh,520px);min-height:280px}
  .ml-secgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}
  .ml-secgrid #se-2fablock{margin-top:0!important}
  .ml-secgrid #se-tlsblock{margin-top:0!important;border-top:0!important;padding-top:0!important}
  .ml-sec2fa .ml-need{display:none;margin:0}
  .ml-sec2fa:has(#se-2fablock[style*="display: none"]) .ml-need,.ml-sec2fa:has(#se-2fablock[style*="display:none"]) .ml-need{display:block}
  html.ml .cfg-sec.active[data-sec="alertes"]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:start}
  html.ml .cfg-sec[data-sec="alertes"]>*{grid-column:1/-1}
  html.ml .cfg-sec[data-sec="alertes"]>div.al-block:nth-of-type(-n+4){grid-column:auto;align-self:stretch}
  @media (max-width:1100px){.ml-colgrid,.ml-secgrid{grid-template-columns:1fr}html.ml .cfg-sec.active[data-sec="alertes"]{grid-template-columns:1fr}html.ml .cfg-sec[data-sec="alertes"]>div.al-block:nth-of-type(-n+4){grid-column:1/-1}}`;
  document.head.appendChild(mlColStyle);

  /* v170 : case pour retirer volontairement le secret 2FA enregistré (il n'est plus affiché). */
  (function(){ var row = Q("#av-2farow"); if(!row) return;
    row.appendChild(el('<label class="av-check" id="av-totprm-row" style="display:none;margin-top:6px"><input type="checkbox" id="av-totprm"><span>Retirer le secret 2FA enregistré<small>à cocher seulement si ce site ne demande plus de code</small></span></label>'));
    Q("#av-totprm").addEventListener("change", function(){ if(mode!=="test") setMode("test"); });
  })();
  /* ================= v171 : LA CONFIGURATION COMME DANS LA MAQUETTE =================
     Une page de l'application (#/configuration, en-tête visible), plus une fenêtre plein écran :
     titre, rangée de catégories (gtab), rangée de sous-onglets soulignés, puis le contenu.
     Les écrans existants restent les mêmes (setTab), seule la navigation change. */
  var ML_GROUPS = [
    {id:"dash", label:"Mon dashboard", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>', desc:"L'accueil bloc par bloc, les couleurs, le thème et les animations.", subs:[["ml-dispo","Disposition"],["apparence","Apparence"]]},
    {id:"sites", label:"Mes sites", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>', desc:"Quels sites afficher, ratio minimum, freeleech, relevés à relancer et icônes.", subs:[["ml-sites","Sites et affichage"],["stats","Relevés à relancer"],["icones","Icônes"]]},
    {id:"connect", label:"Connexions", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>', desc:"Radarr et Sonarr : la recherche de l'en-tête et la file d'envoi de l'accueil.", subs:[["ml-integ","Intégrations"]]},
    {id:"notif", label:"Notifications", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/></svg>', desc:"Quels événements te préviennent, et où : cloche du dashboard, e-mail, Telegram, webhook.", subs:[["alertes","Événements et canaux"]]},
    {id:"secu", label:"Sécurité", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>', desc:"Mot de passe, double authentification et HTTPS de l'interface.", subs:[["securite","Mot de passe et 2FA"]]},
    {id:"collecte", label:"Collecte", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>', desc:"Quand le bot visite tes sites, et le journal de la dernière collecte.", subs:[["ml-collecte","Planification et journal"]]}
  ];
  function mlGroupOf(tab){ return ML_GROUPS.filter(function(g){ return g.subs.some(function(x){ return x[0]===tab; }); })[0] || null; }
  var mlCfgPg = el('<section class="ml-page" data-page="configuration" hidden><div class="ml-ph"><div><h1 class="ml-h1">Configuration</h1><span class="ml-lab">Cinq catégories au lieu d\'une longue liste. Chaque réglage s\'applique tout de suite.</span></div></div></section>');
  mlMain.appendChild(mlCfgPg);
  var mlCfgNavBox = el('<div class="ml-cfgnav"><nav class="ml-gtabs" aria-label="Catégories"></nav><div class="ml-subtabs" role="group" aria-label="Sous-sections"></div></div>');
  (function(){
    mlCfgPg.appendChild(sov);                                         // la Configuration entre dans la page
    var main = sov.querySelector(".cfg-main"); main.insertBefore(mlCfgNavBox, main.firstChild);
    sov.querySelectorAll(".cfg-side .cfg-tab, .cfg-side .ml-navg").forEach(function(b){ b.remove(); });   // l'ancienne colonne disparaît (le logo reste, caché)
    var vue = sov.querySelector('section[data-sec="ml-vue"] h2'); if(vue) vue.remove();
    var b = mlHead.querySelector("#ml-cfg"), nb = b.cloneNode(true); b.parentNode.replaceChild(nb, b);
    nb.addEventListener("click", function(){ mlOpenCfg("ml-vue"); });
  })();
  function mlCfgNav(){
    var cur = mlCfgTab(), g = mlGroupOf(cur);
    mlCfgNavBox.querySelector(".ml-gtabs").innerHTML = '<button class="ml-gtab" type="button" data-group="hub"'+(g ? "" : ' aria-current="page"')+'>Vue d\'ensemble</button>'
      + ML_GROUPS.map(function(x){ return '<button class="ml-gtab" type="button" data-group="'+x.id+'"'+(g && g.id===x.id ? ' aria-current="page"' : "")+'><span aria-hidden="true" class="ml-gicon">'+x.icon+'</span>'+x.label+'</button>'; }).join("");
    var st = mlCfgNavBox.querySelector(".ml-subtabs");
    st.hidden = !g;
    st.innerHTML = g ? g.subs.map(function(x){ return '<button class="cfg-tab'+(x[0]===cur ? " active" : "")+'" type="button" data-tab="'+x[0]+'"'+(x[0]===cur ? ' aria-current="page"' : "")+'>'+x[1]+'</button>'; }).join("") : "";
    var cb = mlHead.querySelector("#ml-cfg"); if(cb) cb.classList.toggle("on", mlPage()==="configuration");
  }
  var _mlSetTab0 = setTab;
  setTab = function(t){ _mlSetTab0(t); mlCfgNav(); };
  mlCfgNavBox.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t) return;
    if(t.hasAttribute("data-group")){ var gid = t.getAttribute("data-group"), g = ML_GROUPS.filter(function(x){ return x.id===gid; })[0];
      if(gid==="ml-sites" || (g && g.id==="sites")) mlCfgSite = null;
      setTab(g ? g.subs[0][0] : "ml-vue"); mlCfgRender(); return; }
    if(t.hasAttribute("data-tab")){ if(t.getAttribute("data-tab")==="ml-sites") mlCfgSite = null; setTab(t.getAttribute("data-tab")); mlCfgRender(); }
  });
  // Vue d'ensemble : les tuiles de la maquette (icône, titre, description, résumé)
  function mlCfgVue(){
    var lay = mlLayout().filter(function(b){ return b.on && ML_BLOCK[b.k] && (b.k!=="queue" || mlIgAny()); }).length, rows = mlAllRows(), hid = rows.filter(function(r){ return mlTr(r.name).visible===false; }).length;
    var ch = alertsCfg ? ["email","telegram","webhook","browser"].filter(function(c){ return alertsCfg[c] && alertsCfg[c].enabled; }).map(function(c){ return {email:"e-mail", telegram:"Telegram", webhook:"webhook", browser:"navigateur"}[c]; }) : null;
    var next = mlNextRuns(1);
    var sums = {dash:lay+" bloc"+(lay>1?"s":"")+" · thème "+({clair:"clair", sombre:"sombre", systeme:"système"}[mlUi.theme])+" · "+(mlUi.accent==="perso" ? "accent personnalisé" : ML_ACCENTS[mlUi.accent].nom),
      sites:rows.length+" site"+(rows.length>1?"s":"")+(hid ? " · "+hid+" masqué"+(hid>1?"s":"") : ""),
      connect:mlIg ? ML_IK.map(function(k){ return k[1]+(mlIgOn(k[0]) ? " lié" : " non lié"); }).join(" · ") : "…",
      notif:ch ? (ch.length ? ch.join(", ") : "aucun canal actif") : "…",
      secu:authState.configured ? "mot de passe · 2FA "+(authState.twofa ? "active" : "inactive") : "aucun mot de passe",
      collecte:mlFreq()+(next && next.length ? " · prochaine le "+next[0].toLocaleDateString("fr-FR") : "")};
    mlBody("ml-vue").innerHTML = '<section class="ml-hub" aria-label="Catégories de réglages">'+ML_GROUPS.map(function(g, i){
      return '<button class="ml-card hov ml-hubt ml-rise" type="button" data-goto="'+g.subs[0][0]+'" style="animation-delay:'+(i*60)+'ms"><span class="ml-hubh"><span class="ml-hubi" aria-hidden="true">'+g.icon+'</span><span class="ml-hubl">'+g.label+'</span></span>'
        + '<span class="ml-lab" style="line-height:1.5">'+mlEsc(g.desc)+'</span><span class="ml-pill" style="align-self:flex-start;'+ML_PILL.acc+'">'+mlEsc(sums[g.id])+'</span></button>'; }).join("")+'</section>';
  }
  // Route : la page « configuration » ouvre les réglages, la quitter les referme (journal en direct arrêté)
  mlRouteHooks.push(function(p){
    if(p==="configuration"){ if(!sov.classList.contains("open")) openSettings(); else mlCfgNav(); window.scrollTo(0, 0); }
    else if(sov.classList.contains("open")) closeSettings();
    var cb = mlHead.querySelector("#ml-cfg"); if(cb){ cb.classList.toggle("on", p==="configuration"); if(p==="configuration") cb.setAttribute("aria-current", "page"); else cb.removeAttribute("aria-current"); }
  });
  function mlOpenCfg(tab, site){
    if(tab==="cron" || tab==="logs") tab = "ml-collecte";
    mlCfgSite = site || null;
    if(sov.classList.contains("open")){ setTab(tab || "ml-vue"); mlCfgRender(); if(mlPage()!=="configuration") mlGo("configuration"); window.scrollTo(0, 0); return; }
    mlCfgWant = tab || "ml-vue";
    if(mlPage()==="configuration") openSettings(); else mlGo("configuration");
  }

  mlRoute();

  /* ================= v172 : SOUS-PAGES DE LA CONFIGURATION FIDÈLES À LA MAQUETTE =================
     Notifications : une matrice unique « Événements et canaux » (cloche, e-mail, Telegram, webhook).
     Disposition : ▲▼ empilés, Large / Moitié / Tiers, « Lignes » des listes, aperçu, bandeau.
     Apparence : une seule carte, dans l'ordre de la maquette. Collecte : indicateurs, actions, rythmes,
     réglage précis replié, journal. Mes sites et Sécurité : introductions et barre d'outils. */

  // ---------- Notifications ----------
  var ML_NROWS = [
    ["fl","Freeleech détecté","repéré sur la page du site à chaque collecte, ou coché à la main dans Mes sites","new"],
    ["invit","Invitations ouvertes","repérées sur la page du site à chaque collecte, ou cochées à la main dans Mes sites","new"],
    ["ratio","Ratio sous le minimum","minimum et alerte réglés site par site dans Mes sites","new"],
    ["down","Site injoignable","le site ne répond pas : réseau, délai, erreur serveur ou Cloudflare","new"],
    ["echec","Échec d'une visite","connexion refusée, session expirée, page illisible","old"],
    ["recovery","Retour à la normale","un site en échec répond de nouveau","old"],
    ["na","Statistiques non lues","un champ surveillé revient vide (probable cookie expiré)","old"],
    ["mp","Messages privés non lus","quand la collecte en remonte un","new"],
    ["grade","Changement de grade","comparé à la collecte précédente","new"],
    ["summary","Résumé de chaque collecte","un message après chaque collecte planifiée, même sans changement","old-nobell"]];
  var ML_NCH = [["email","E-mail"],["telegram","Telegram"],["webhook","Webhook"]];
  var ML_LEG = {echec:"on_failure", recovery:"on_recovery", summary:"on_each_run", na:"on_stats_na"};
  function mlBellOn(t){ var b = mlUi && mlUi.bellTypes; return !(b && b[t]===false); }
  function mlChOn(c){ return !!(alertsCfg && alertsCfg[c] && alertsCfg[c].enabled); }
  function mlEvList(k){   // canaux affichés pour une ligne (une condition historique sans ligne = tous les canaux actifs)
    var ev = (alertsCfg && alertsCfg.events) || {};
    if(ev.hasOwnProperty(k)) return ev[k].slice();
    if(ML_LEG[k]) return alertsCfg && alertsCfg[ML_LEG[k]] ? ML_NCH.map(function(c){ return c[0]; }).filter(mlChOn) : [];
    return [];
  }
  var mlNMsg = {};
  var mlNBox = el('<section class="ml-card ml-nmatrix" aria-label="Événements et canaux"></section>');
  (function(){
    var sec = sov.querySelector('section[data-sec="alertes"]'); if(!sec) return;
    sec.querySelector("h2").textContent = "Alertes et notifications";
    var intro = sec.querySelector("h2 + p"); if(intro) intro.textContent = "Reçois une notification quand une visite échoue, qu'un ratio passe sous son minimum ou qu'un site ne répond plus. Active un ou plusieurs canaux, puis teste l'envoi.";
    sec.insertBefore(mlNBox, intro ? intro.nextSibling : sec.children[1]);
    var blocks = sec.querySelectorAll(":scope > .al-block");
    // e-mail, Telegram, webhook, navigateur : cartes côte à côte (repérées par leur interrupteur)
    ["#al-em-on","#al-tg-on","#al-wh-on","#al-br-on"].forEach(function(id){ var i = sec.querySelector(id), b = i && i.closest(".al-block"); if(b) b.classList.add("ml-chan"); });
    // « Quand alerter » : les quatre cases passent dans la matrice ; il reste les champs surveillés
    var q = SQ("#al-onfail"), qb = q && q.closest(".al-block");
    if(qb){ qb.classList.add("ml-nafields");
      Array.prototype.slice.call(qb.children).forEach(function(c){ if(c.id!=="al-statsna-fields" && !c.querySelector("#al-types-save")) c.style.display = "none"; });
      qb.insertBefore(el('<h3 class="ml-h3" style="margin:0 0 4px">Statistiques non lues : champs surveillés</h3>'), qb.firstChild);
      sec.appendChild(qb); }
  })();
  function mlEvRender(){
    var a = alertsCfg || {};
    var H = '<div class="ml-nhead"><h3 class="ml-h3" style="font-size:20px">Événements et canaux</h3><span class="ml-lab" style="line-height:1.5">Pour chaque événement, choisis où tu es prévenu. La cloche est le centre de notifications du dashboard ; les canaux se configurent plus bas. « Tester » envoie un essai vers les canaux cochés.</span></div>'
      + '<div class="ml-sscroll"><div role="table" aria-label="Événements et canaux" style="min-width:820px"><div role="row" class="ml-nrow ml-nrowh"><span>Événement</span><span>Cloche</span>'+ML_NCH.map(function(c){ return '<span'+(mlChOn(c[0]) ? "" : ' class="ml-choff" title="Canal inactif : active-le plus bas"')+'>'+c[1]+'</span>'; }).join("")+'<span style="text-align:right">Essai</span></div>'
      + ML_NROWS.map(function(r){
          var k = r[0], kind = r[3], lst = mlEvList(k), bell = kind!=="old-nobell";
          var cells = (bell ? '<span role="cell">'+mlSw(mlBellOn(k), 'data-nb="'+k+'"', r[1]+" : cloche")+'</span>' : '<span role="cell" class="ml-lab">—</span>')
            + ML_NCH.map(function(c){ var can = kind!=="bell"; return '<span role="cell">'+(can ? mlSw(lst.indexOf(c[0]) >= 0, 'data-ne="'+k+'" data-nc="'+c[0]+'"'+(mlChOn(c[0]) ? "" : " disabled"), r[1]+" : "+c[1]) : '<span class="ml-lab">—</span>')+'</span>'; }).join("");
          var testable = kind!=="bell" && lst.some(mlChOn);
          return '<div role="row" class="ml-nrow"><span role="cell" class="ml-ncol"><b>'+r[1]+'</b><span class="ml-lab">'+r[2]+'</span>'+(mlNMsg[k] ? '<span class="ml-lab" style="color:var(--m-accent-ink)">'+mlEsc(mlNMsg[k])+'</span>' : "")+'</span>'
            + cells + '<span role="cell" style="text-align:right">'+(kind==="bell" ? '<span class="ml-lab">—</span>' : '<button class="ml-chip ml-sm" type="button" data-nt="'+k+'"'+(testable ? "" : " disabled")+'>Tester</button>')+'</span></div>'; }).join("")
      + '</div></div><span class="ml-lab" style="line-height:1.5">Les colonnes des canaux inactifs sont grisées. Tant qu\'une ligne n\'a jamais été touchée, elle garde le réglage d\'origine (tous les canaux actifs). Le ratio minimum et les alertes de chaque site se règlent dans Mes sites.</span>';
    mlNBox.innerHTML = H;
  }
  mlNBox.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled) return;
    if(t.hasAttribute("data-nb")){ var k = t.getAttribute("data-nb"); if(!mlUi.bellTypes || typeof mlUi.bellTypes!=="object") mlUi.bellTypes = {}; mlUi.bellTypes[k] = !mlBellOn(k); mlSave(); mlEvRender(); mlBellRender(); return; }
    if(t.hasAttribute("data-ne")){
      var ek = t.getAttribute("data-ne"), c = t.getAttribute("data-nc"), ev = JSON.parse(JSON.stringify((alertsCfg && alertsCfg.events) || {})), l = mlEvList(ek), i = l.indexOf(c);
      if(i >= 0) l.splice(i, 1); else l.push(c); ev[ek] = l; t.setAttribute("aria-checked", String(i < 0));
      post("/alerts", {events:ev}).then(function(j){ if(j && j.ok){ fillAlerts(j.alerts); mlToast("Notifications enregistrées"); } else { mlToast("Non enregistré : "+((j && j.error) || "erreur")); mlEvRender(); } })
        .catch(function(){ mlToast("Non enregistré : serveur injoignable"); mlEvRender(); });
      return;
    }
    if(t.hasAttribute("data-nt")){
      var k2 = t.getAttribute("data-nt"); t.disabled = true; mlNMsg[k2] = "Envoi de l'essai…"; mlEvRender();
      post("/alerts/test", {event:k2}, 30000).then(function(j){ mlNMsg[k2] = (j && j.ok ? "Essai envoyé : " : "Essai en échec : ") + ((j && (j.detail || j.error)) || "réponse inattendue"); mlEvRender(); })
        .catch(function(){ mlNMsg[k2] = "Essai impossible : serveur injoignable"; mlEvRender(); });
    }
  });
  // la cloche suit la colonne « Cloche » ; elle montre aussi les changements de grade de l'historique
  
  mlBellData_suite.push(function(D){ var b = D.b;
    D.act = D.act.filter(function(a){ return mlBellOn(a.type); });
    D.feed = D.feed.filter(function(e){ return mlBellOn(e.type); });
    D.unread = D.feed.filter(function(e){ return b.seen && e.t > b.seen; }).length + D.act.filter(function(a){ return b.ack.indexOf(a.key) < 0; }).length;
    return D;
  });
  var _mlFeed0 = mlFeed;
  mlFeed = function(){
    var out = _mlFeed0(), names = mlNames(), since = Date.now() - 30*864e5, last = {};
    (mlH.rows || []).forEach(function(r){
      if(!r.ok || names.indexOf(r.s) < 0) return; var f = r.f || {}, g = String(f.rang || f["class"] || "").trim(); if(!g || /^n\/?a$/i.test(g)) return;
      var d = mlDate(r.t), p = last[r.s]; last[r.s] = g;
      if(p && p!==g && d && d.getTime() >= since) out.push({key:r.s+"|"+r.t+"|grade", type:"grade", name:r.s, t:r.t, d:d, text:"grade : "+p+" → "+g});
    });
    return out.sort(function(a, b){ return a.t < b.t ? 1 : a.t > b.t ? -1 : 0; });
  };
  ML_BKIND.grade = ["Grade","neu"];

  // ---------- Disposition ----------
  var ML_LINES = {sites:12, topUp:5, topRatio:5, gain:8, upBars:10, ratioBars:10, seed:8, queue:6};
  var ML_BDESC = {alerts:"Visites en échec, stats non lues, ratio bas, freeleech…", calendar:"Le mois en cours, jour par jour", kpis:"Upload, download, ratio, seed, visites réussies", sites:"Chaque site : état, upload et ratio",
    dl:"Nécessite un client torrent (non branché)", queue:"Envois en cours vers Radarr et Sonarr", topUp:"Les plus gros uploads", topRatio:"Les meilleurs ratios", gain:"Upload gagné sur 30 jours", upBars:"Barres d'upload et part du total",
    ratioBars:"Barres de ratio", donut:"Part de chaque site dans l'upload", seed:"Torrents en seed par site", ranks:"Grade et autres compteurs", recent:"Nécessite un client torrent (non branché)", topSeeded:"Nécessite un client torrent (non branché)"};
  function mlAvail(k){ return !!ML_BLOCK[k] && (k!=="queue" || mlIgAny()); }
  sov.addEventListener("click", function(e){
    if(mlCfgTab()!=="ml-dispo") return;
    var t = e.target.closest("button[data-ln]"); if(!t || t.disabled) return;
    var row = t.closest("[data-i]"), i = +row.getAttribute("data-i"), lay = mlLayout();
    lay[i].lines = Math.max(3, Math.min(20, (lay[i].lines || 5) + (+t.getAttribute("data-ln")))); mlUi.layout = lay; mlSave(); mlApply(); mlCfgRender();
  });

  // ---------- Apparence : une seule carte, dans l'ordre de la maquette ----------
  (function(){
    var sec = sov.querySelector('section[data-sec="apparence"]'); if(!sec || !mlApp) return;
    var f = function(id){ var x = SQ(id); return x ? x.closest(".av-field") : null; };
    var rows = mlApp.querySelectorAll(".ml-setrow"), hint = mlApp.querySelector("p.av-hint");
    var rTheme = rows[0], rAcc = rows[1], rDen = rows[2], rAnim = rows[3];
    rAcc.querySelector(".ml-setlab").textContent = "Colorisation";
    rDen.querySelector(".ml-setlab").textContent = "Densité du tableau des sites";
    var acc = SQ("#se-accent"); if(acc){ acc.setAttribute("aria-label", "Couleur personnalisée"); acc.title = "Couleur personnalisée"; rAcc.querySelector(".ml-chips").appendChild(acc); }
    var al = sov.querySelector('label[for="se-accent"]'); if(al) al.style.display = "none";
    var ct = sec.querySelector(".av-coltheme"); if(ct) ct.style.display = "none";
    [f("#se-name"), f("#se-url"), f("#se-favfile")].reverse().forEach(function(x){ if(x) mlApp.insertBefore(x, mlApp.firstChild); });
    var after = rAnim.nextSibling;
    [rAcc, rTheme, rDen, rAnim].forEach(function(r){ mlApp.insertBefore(r, after); });
    rAnim.classList.add("ml-animrow");
    rAnim.querySelector(".ml-setlab").innerHTML = 'Animations<span class="ml-lab" style="display:block;font-weight:400">Entrée des blocs, barres et courbes ; « réduire les animations » du système est toujours respecté.</span>';
    if(hint) hint.textContent = "Les couleurs, le thème, la densité et les animations s'appliquent tout de suite. Le nom, l'adresse, le logo et le CSS demandent « Enregistrer ».";
    var css = f("#se-css"), act = SQ("#se-save") && SQ("#se-save").closest(".cfg-actions");
    if(css) mlApp.appendChild(css); if(act){ mlApp.appendChild(act); SQ("#se-save").classList.add("ml-primary"); }
    mlApp.classList.add("ml-appcard");
  })();

  // ---------- Collecte ----------
  var ML_CPRESETS = [["p1","Chaque jour",{mode:"daily"}],["p3","Tous les 3 jours",{mode:"interval", interval_days:3}],["p6","Toutes les 6 heures",{mode:"hours", interval_hours:6}]];
  function mlCfgCollecte(){
    var body = mlBody("ml-collecte"); if(!body) return;
    if(!mlCr) mlCr = mlCrFrom(settings.cron);
    var c = mlCr, saved = mlCrSame(c, settings.cron), runs = mlRunsOf(c, 6), now = new Date();
    var days = mlH.rows ? mlDays() : {}, keys = Object.keys(days).sort(), dl = keys.length ? days[keys[keys.length-1]] : null;
    var nextAll = mlRunsOf(c, 200).filter(function(t){ return t.getMonth()===now.getMonth() && t.getFullYear()===now.getFullYear(); }).length;
    var done = keys.filter(function(k){ return k.slice(0, 7)===mlDayKey(now).slice(0, 7); }).length;
    function kpi(l, v, s, col){ return '<div class="ml-card ml-kpi hov"><span class="ml-lab">'+l+'</span><span class="ml-calv ml-num"'+(col ? ' style="color:'+col+'"' : "")+'>'+v+'</span><span class="ml-lab">'+s+'</span></div>'; }
    var modes = [["daily","Tous les jours"],["interval","Tous les N jours"],["weekdays","Jours choisis"],["hours","Toutes les N heures"]];
    var pre = ML_CPRESETS.map(function(p){ var on = mlCrSame(mlCrFrom(Object.assign({}, c, p[2])), c) && c.mode===p[2].mode; return '<button class="ml-chip" type="button" data-cp="'+p[0]+'" aria-pressed="'+on+'">'+p[1]+'</button>'; }).join("");
    body.innerHTML = '<span class="ml-lab" style="display:block;margin:-8px 0 16px">Quand le bot visite tes sites, et ce qu\'il a fait la dernière fois.</span>'
      + '<section class="ml-kpis" aria-label="Résumé" style="margin-bottom:16px">'
      + kpi("Dernière collecte", dl ? mlDM(dl.d)+" à "+("0"+dl.d.getHours()).slice(-2)+":"+("0"+dl.d.getMinutes()).slice(-2) : "—", dl ? dl.ok+" site"+(dl.ok>1?"s":"")+" sur "+dl.n+" lus" : (mlH.rows ? "aucune enregistrée" : "lecture…"), dl && dl.ok===dl.n ? "var(--m-ok)" : "var(--m-bad)")
      + kpi("Prochaine collecte", runs.length ? runs[0].toLocaleDateString("fr-FR", {weekday:"short", day:"numeric", month:"short"})+" à "+("0"+runs[0].getHours()).slice(-2)+":"+("0"+runs[0].getMinutes()).slice(-2) : "—", mlFreq(), "var(--m-accent)")
      + kpi("Collectes prévues en "+ML_MOIS[now.getMonth()], String(done + nextAll), "voir le détail jour par jour", "")+'</section>'
      + '<div class="ml-chips" style="margin-bottom:16px"><button class="ml-chip on" type="button" data-ca="run">Lancer une collecte maintenant</button><button class="ml-chip" type="button" data-cal="1">Ouvrir le calendrier</button><button class="ml-chip" type="button" data-ca="alert">Être prévenu en cas d\'échec</button></div>'
      + '<div class="ml-lay2" style="margin-bottom:24px"><section class="ml-card" aria-label="Rythme" style="gap:14px"><span class="ml-phrase2">'+mlEsc(mlPhrase(c))+'</span>'
      + '<span class="ml-lab">Choisis un rythme</span><div class="ml-chips" role="group" aria-label="Rythme">'+pre+'</div>'
      + (c.mode!=="hours" ? '<div class="ml-colrow"><label class="ml-lab" for="ml-chh">Heure de la visite</label><input class="ml-inp ml-sm2" id="ml-chh" type="number" min="0" max="23" value="'+c.hour+'" style="width:84px"><label class="ml-lab" for="ml-cmm">h</label><input class="ml-inp ml-sm2" id="ml-cmm" type="number" min="0" max="59" value="'+c.minute+'" style="width:84px"></div>' : "")
      + '<details class="ml-adv"'+(mlCrAdv ? " open" : "")+'><summary>Réglage précis (avancé)</summary><div class="ml-advin">'
      + '<div class="ml-chips" role="radiogroup" aria-label="Fréquence">'+modes.map(function(m){ return '<button class="ml-chip ml-sm" type="button" role="radio" data-cm="'+m[0]+'" aria-checked="'+(c.mode===m[0])+'" aria-pressed="'+(c.mode===m[0])+'">'+m[1]+'</button>'; }).join("")+'</div>'
      + (c.mode==="interval" ? '<div class="ml-colrow"><span class="ml-lab">tous les</span><span class="ml-step"><button class="ml-chip ml-xs" type="button" data-cd="-1" aria-label="Un jour de moins"'+(c.interval_days <= 1 ? " disabled" : "")+'>−</button><span class="ml-num" id="ml-cn">'+c.interval_days+'</span><button class="ml-chip ml-xs" type="button" data-cd="1" aria-label="Un jour de plus"'+(c.interval_days >= 15 ? " disabled" : "")+'>+</button></span><span class="ml-lab">jour'+(c.interval_days>1?"s":"")+'</span></div>' : "")
      + (c.mode==="hours" ? '<div class="ml-colrow"><label class="ml-lab" for="ml-ch">tous les</label><select class="ml-inp ml-sm2" id="ml-ch">'+[2,3,4,6,8,12].map(function(h){ return '<option value="'+h+'"'+(h===c.interval_hours ? " selected" : "")+'>'+h+' heures</option>'; }).join("")+'</select><label class="ml-lab" for="ml-cmin">à la minute</label><input class="ml-inp ml-sm2" id="ml-cmin" type="number" min="0" max="59" value="'+c.minute+'"></div>' : "")
      + (c.mode==="weekdays" ? '<div class="ml-chips" role="group" aria-label="Jours">'+[1,2,3,4,5,6,0].map(function(d){ return '<button class="ml-chip ml-xs" type="button" data-cw="'+d+'" aria-pressed="'+(c.weekdays.indexOf(d)>=0)+'">'+ML_JOURS[d]+'</button>'; }).join("")+'</div>' : "")
      + (c.mode==="hours" && c.interval_hours < 6 ? '<p class="ml-wnote bad" style="margin:0">Des visites aussi rapprochées multiplient les connexions : certains trackers n\'aiment pas ça.</p>' : "")
      + '<span class="ml-lab ml-codel">Ligne cron : <code>'+mlEsc(mlCronExpr(c))+'</code></span><span class="ml-lab ml-codel">Crontab actif : <code>'+mlEsc(mlCrLine || "…")+'</code></span></div></details>'
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-cs="1"'+(saved ? " disabled" : "")+'>'+(saved ? "Enregistré" : "Enregistrer")+'</button>'+(saved ? "" : '<button class="ml-chip" type="button" data-cr="1">Annuler les changements</button><span class="ml-pill" style="'+ML_PILL.acc+'">aperçu, non enregistré</span>')+'</div>'
      + (mlCrMsg ? '<span class="ml-lab" style="color:'+(mlCrMsg.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(mlCrMsg.t)+'</span>' : "")+'</section>'
      + '<section class="ml-card" aria-label="Prochaines collectes"><h3 class="ml-h3">Prochaines collectes</h3>'
      + (runs.length ? '<ol class="ml-runs">'+runs.map(function(t){ var s = t.toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long"}); return '<li><span>'+s.charAt(0).toUpperCase()+s.slice(1)+'</span><span class="ml-num" style="font-weight:600">'+("0"+t.getHours()).slice(-2)+":"+("0"+t.getMinutes()).slice(-2)+'</span></li>'; }).join("")+'</ol>' : '<span class="ml-lab">Aucune collecte prévue.</span>')
      + '<span class="ml-lab" style="line-height:1.5">Calculées d\'après le rythme choisi à gauche.</span></section></div>';
    var jc = sov.querySelector(".ml-jcard"); if(jc){ jc.classList.remove("ml-card"); var h = jc.querySelector("h3"); if(h) h.textContent = "Journal de la dernière collecte"; }
    if(!mlCfgLogsOk){ mlCfgLogsOk = true; try{ loadLogs(SQ("#lg-file").value); }catch(err){} }
  }
  var mlCrAdv = false;
  sov.addEventListener("toggle", function(e){ if(e.target.classList && e.target.classList.contains("ml-adv")) mlCrAdv = e.target.open; }, true);
  sov.addEventListener("click", function(e){
    if(mlCfgTab()!=="ml-collecte") return;
    var t = e.target.closest("button"); if(!t || t.disabled || !mlCr) return;
    if(t.hasAttribute("data-cp")){ var p = ML_CPRESETS.filter(function(x){ return x[0]===t.getAttribute("data-cp"); })[0]; if(p){ mlCr = mlCrFrom(Object.assign({}, mlCr, p[2])); mlCrMsg = null; mlCfgCollecte(); } return; }
    var a = t.getAttribute("data-ca");
    if(a==="alert") return mlOpenCfg("alertes");
    if(a==="run") askConfirm("Lancer une collecte maintenant ? Tous les sites actifs sont visités (plusieurs minutes).", false, function(){
      mlRunAll(); });
  });
  sov.addEventListener("change", function(e){
    if(mlCfgTab()!=="ml-collecte" || !mlCr) return;
    if(e.target.id==="ml-chh"){ mlCr.hour = Math.max(0, Math.min(23, +e.target.value || 0)); mlCfgCollecte(); }
    else if(e.target.id==="ml-cmm"){ mlCr.minute = Math.max(0, Math.min(59, +e.target.value || 0)); mlCfgCollecte(); }
  });

  // ---------- Mes sites ----------
  (function(){ var h = sov.querySelector('section[data-sec="ml-sites"] h2'); if(h) h.insertAdjacentHTML("afterend", '<span class="ml-lab ml-intro">Les réglages principaux de chaque site sur un seul tableau. Clique sur une ligne pour ouvrir ses réglages complets : alertes, notes, actions et page du site. Le freeleech et les invitations ne sont pas encore lus par la collecte : ils se règlent à la main.</span>'); })();

  // ---------- Sécurité ----------
  (function(){ var h = sov.querySelector('section[data-sec="securite"] h2'); if(h) h.insertAdjacentHTML("afterend", '<span class="ml-lab ml-intro">Mot de passe, double authentification et HTTPS de l\'interface.</span>'); })();


  /* ================= v173 : FICHE D'UN SITE, ASSISTANT ET INTÉGRATIONS COMME LA MAQUETTE ================= */

  // ---------- Fiche de réglages d'un site ----------
  var ML_EXT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  var mlCfgFiche_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlCfgFiche(rows, body){ var r = mlCfgFiche_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlCfgFiche_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlCfgFiche", e); }catch(x){} } }); return r; }
  function mlCfgFiche_base(rows, body){
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0], t = mlTr(r.name), sh = mlSheet(r.name), i = rows.indexOf(r);
    var prev = rows[(i-1+rows.length)%rows.length], next = rows[(i+1)%rows.length], n = mlEsc(r.name);
    var T = function(k, lab, sub){ return '<div class="ml-trow"><span><b>'+lab+'</b><span class="ml-lab">'+sub+'</span></span>'+mlSw(t[k], 'data-k="'+k+'" data-n="'+n+'"', lab)+'</div>'; };
    var tr = ML_SVG.sync.replace('width="18" height="18"', 'width="16" height="16"');
    body.innerHTML = '<div class="ml-sitenav" style="margin-bottom:16px"><button class="ml-chip" type="button" data-fiche="">← Tous les sites</button><span style="flex-grow:1"></span>'
      + '<button class="ml-chip" type="button" data-fiche="'+mlEsc(prev.name)+'" aria-label="Site précédent : '+mlEsc(prev.name)+'">‹ '+mlEsc(prev.name)+'</button><button class="ml-chip" type="button" data-fiche="'+mlEsc(next.name)+'" aria-label="Site suivant : '+mlEsc(next.name)+'">'+mlEsc(next.name)+' ›</button></div>'
      + '<div class="ml-fiche">'
      + '<section class="ml-card ml-fhead">'+mlAvatar(r.name, true)+'<div class="ml-fhc"><h3 class="ml-h1" style="font-size:24px">Réglages de '+n+'</h3><span class="ml-lab">Tout ce qui concerne ce site : affichage, alertes, actions et page du site.</span><span>'+mlStateLine(r)+'</span></div><button class="ml-chip" type="button" data-y="page">Ouvrir la page du site</button></section>'
      + '<section class="ml-fgrid"><div class="ml-card ml-span2"><h3 class="ml-h3">Affichage et alertes</h3><div class="ml-two">'
      + T("visible", "Afficher ce site", "Accueil, statistiques et calendrier")
      + '<div class="ml-trow"><span><b>Ratio minimum</b><span class="ml-lab">Seuil sous lequel le site est signalé</span></span>'+mlStepper(r.name, t.min)+'</div>'
      + T("ratioAlert", "Alerte ratio sous le minimum", "Notification selon Configuration → Notifications")
      + T("downAlert", "Alerte si le site ne répond pas", "Notification « Site injoignable »")
      + T("fl", "Freeleech actif", "Réglé à la main pour l'instant")
      + T("invit", "Invitations ouvertes", "Étiquette et notification")
      + T("incident", "Incident connu", "Étiquette rouge sur la carte du site") + '</div>'
      + '<label class="ml-lab" for="ml-note">Note libre (affichée sur la carte)</label><input id="ml-note" class="ml-inp" type="text" maxlength="500" data-n="'+n+'" placeholder="Ex. : invitations ouvertes jusqu\'au 30/11" value="'+mlEsc(t.note)+'"></div>'
      + '<div class="ml-card"><h3 class="ml-h3">Actions</h3><div class="ml-chips">'
      + '<button class="ml-chip" type="button" data-y="visit"'+(r.off ? " disabled" : "")+'>'+tr+'Lancer une visite maintenant</button>'
      + '<button class="ml-chip" type="button" data-y="edit">'+ICON.edit+'Connexion et identifiants</button><button class="ml-chip" type="button" data-y="inspect">'+ICON.inspect+'Inspecter</button>'
      + '<button class="ml-chip" type="button" data-y="page">'+ML_EXT+'Ouvrir la page du site</button>'
      + '<button class="ml-chip" type="button" data-y="toggle">'+ICON.power+(r.off ? "Réactiver la collecte" : "Désactiver la collecte")+'</button><button class="ml-chip ml-danger" type="button" data-y="delete" style="color:var(--m-bad)">'+ICON.trash+'Supprimer ce site</button></div>'
      + '<span class="ml-lab" style="line-height:1.5">« Afficher ce site » le masque sans rien effacer ; « Désactiver la collecte » arrête ses visites ; « Supprimer » efface sa configuration.</span></div></section>'
      + '<div class="ml-ph" style="margin:8px 0 16px"><div><h3 class="ml-h3" style="font-size:20px">Page de '+n+'</h3><span class="ml-lab">Les blocs, les chiffres clés et le graphique de la page de ce site.</span></div><span class="ml-chips"><button class="ml-chip ml-sm" type="button" data-z="all">Appliquer à tous les sites</button><button class="ml-chip ml-sm" type="button" data-z="reset">Réinitialiser</button></span></div>'
      + '<section class="ml-fgrid"><div class="ml-card"><h3 class="ml-h3">Chiffres clés</h3><div class="ml-chips" role="group" aria-label="Chiffres clés">'+ML_TILES.map(function(x){ return '<button class="ml-chip" type="button" data-tile="'+x[0]+'" aria-pressed="'+sh.tiles[x[0]]+'">'+x[1]+'</button>'; }).join("")+'</div>'
      + '<h3 class="ml-h3" style="margin-top:8px">Graphique d\'évolution</h3><span class="ml-lab">Mesure affichée</span><div class="ml-chips" role="group" aria-label="Mesure du graphique">'+ML_METRICS.map(function(x){ return '<button class="ml-chip" type="button" data-sm="'+x[0]+'" aria-pressed="'+(sh.metric===x[0])+'">'+x[1]+'</button>'; }).join("")+'</div>'
      + '<span class="ml-lab">Style</span><div class="ml-chips" role="group" aria-label="Style du graphique">'+[["ligne","Ligne"],["aire","Aire"],["barres","Barres"]].map(function(x){ return '<button class="ml-chip" type="button" data-ss="'+x[0]+'" aria-pressed="'+(sh.style===x[0])+'">'+x[1]+'</button>'; }).join("")+'</div>'
      + '<span class="ml-lab" style="line-height:1.5">Ligne et aire s\'appliquent à l\'upload et au ratio. Le download et les visites sont toujours en barres.</span></div>'
      + '<div class="ml-card ml-span2" style="padding:8px 20px;gap:0"><h3 class="ml-h3" style="padding:12px 0 4px">Blocs</h3><div class="ml-two">'
      + sh.blocks.map(function(b, j){ var lab = ML_SBLOCKS.filter(function(x){ return x[0]===b.k; })[0][1];
          return '<div class="ml-blrow" data-j="'+j+'" style="opacity:'+(b.on ? 1 : .55)+'"><span class="ml-steps"><button class="ml-step2" type="button" data-bm="-1" aria-label="Monter '+lab+'"'+(j ? "" : " disabled")+'>▲</button><button class="ml-step2" type="button" data-bm="1" aria-label="Descendre '+lab+'"'+(j < sh.blocks.length-1 ? "" : " disabled")+'>▼</button></span><span style="flex:1;font-size:15px;font-weight:600">'+lab+'</span>'+mlSw(b.on, 'data-bon="1"', "Afficher "+lab)+'</div>'; }).join("")
      + '</div></div></section></div>';
  }

  // ---------- Assistant « Ajouter un site » : dans la page Configuration, sous Mes sites ----------
  (function(){
    var sec = sov.querySelector('section[data-sec="ml-sites"]'); if(!sec) return;
    sec.appendChild(mlWiz); mlWiz.setAttribute("role", "region"); mlWiz.removeAttribute("aria-modal");
  })();
  function mlWizOpen(){
    W = mlWizBlank(); mlWiz.hidden = false; mlWizRender();
    var sec = sov.querySelector('section[data-sec="ml-sites"]'); if(sec) sec.classList.add("ml-wizon");
    mlOpenCfg("ml-sites");
    (function f(n){ var u = mlWiz.querySelector("#mlw-url"); if(u && u.offsetParent){ u.focus(); window.scrollTo(0, 0); } else if(n < 60) setTimeout(function(){ f(n+1); }, 25); })(0);
  }
  var _mlWizClose0 = mlWizClose;
  mlWizClose = function(){
    _mlWizClose0(); document.body.style.overflow = "";
    var sec = sov.querySelector('section[data-sec="ml-sites"]'); if(sec) sec.classList.remove("ml-wizon");
    mlCfgRender();
  };
  var _mlWizAdv0 = mlWizAdvanced;
  mlWizAdvanced = function(){ _mlWizAdv0(); document.body.style.overflow = ""; var sec = sov.querySelector('section[data-sec="ml-sites"]'); if(sec) sec.classList.remove("ml-wizon"); };
  // un clic dans la rangée de catégories ou les sous-onglets referme l'assistant (l'essai en cours est annulé)
  mlCfgNavBox.addEventListener("click", function(e){ if(!mlWiz.hidden && e.target.closest("button")) mlWizClose(); }, true);
  var _mlSetTab1 = setTab;
  setTab = function(t){ if(t!=="ml-sites" && !mlWiz.hidden) mlWizClose(); _mlSetTab1(t); };
  mlRouteHooks.push(function(p){ if(p!=="configuration" && !mlWiz.hidden) mlWizClose(); });
  // les boutons « Ajouter un site » (page Sites, Mes sites) ouvrent la nouvelle version
  (function(){ var b = mlSites.querySelector("#ml-add"); if(b){ var nb = b.cloneNode(true); b.parentNode.replaceChild(nb, b); nb.addEventListener("click", function(){ mlWizOpen(); }); } })();
  var ML_SHIELD = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;color:var(--m-ok)"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  var mlWizRender_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlWizRender(){ var r = mlWizRender_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlWizRender_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlWizRender", e); }catch(x){} } }); return r; }
  function mlWizRender_base(){
    if(!W) return;
    var box = mlWiz.querySelector(".ml-wizin"), s = W.screen, H = "";
    if(s==="site"){
      var t = W.tracker, dok = !!W.domain, taken = W.name && mlNameTaken(W.name);
      if(!W.totp) W.totpOn = undefined;   // recalculé d'après le site choisi
      H = '<div class="ml-chips"><button class="ml-chip" type="button" data-w="close">← Tous les sites</button></div>'
        + '<section class="ml-card" style="gap:16px"><h1 class="ml-h1" style="font-size:24px" id="ml-wiz-t">Ajouter un site</h1>'
        + '<p class="ml-wp">Malinois se connecte au site avec ton compte, puis relève tes statistiques (upload, download, ratio…) à chaque collecte. Indique le site et ta façon de t\'y connecter : un test vérifie la connexion avant l\'ajout.</p>'
        + '<h2 class="ml-h3">Avant de commencer, aie sous la main</h2><ul class="ml-wul"><li>tes identifiants du site, ou les cookies d\'une session ouverte dans ton navigateur ;</li><li>le secret 2FA si le site demande un code à chaque connexion ;</li><li>deux minutes.</li></ul>'
        + '<ol class="ml-wsteps2">'+[["Le site","adresse et nom"],["La connexion","identifiants ou cookies"],["Le test","une seule tentative"],["L\'ajout","relevé à chaque collecte"]].map(function(x, i){ return '<li><span class="ml-num">'+(i+1)+'</span><b>'+x[0]+'</b><span class="ml-lab">'+x[1]+'</span></li>'; }).join("")+'</ol></section>'
        + '<section class="ml-card" style="gap:14px"><h2 class="ml-h3">Le site</h2><div class="ml-wgrid2">'
        + '<div class="ml-wf"><label class="ml-lab" for="mlw-url">Adresse du site, ou son nom dans la liste des trackers connus</label><input class="ml-inp" id="mlw-url" list="ml-trlist" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://tracker.exemple.org" value="'+mlEsc(W.url)+'"></div>'
        + '<div class="ml-wf"><label class="ml-lab" for="mlw-name">Nom affiché</label><input class="ml-inp" id="mlw-name" autocomplete="off" placeholder="Exemple" value="'+mlEsc(W.name)+'"></div></div>'
        + (W.url ? (t ? '<span class="ml-wnote ok">Reconnu : <b>'+mlEsc(t.n)+'</b> ('+mlEsc(t.d)+' · '+mlEsc(t.p)+') — connexion et statistiques préréglées'+(t.s || t.sj ? "" : ", sans statistiques prédéfinies")+'.</span>'
            : (dok ? '<span class="ml-wnote">Site inconnu du dashboard : la connexion sera essayée en formulaire classique. Si le test échoue, « Réglages avancés » donne tous les paramètres, et l\'inspecteur aide pour les statistiques.</span>'
            : '<span class="ml-wnote bad">Adresse invalide : un domaine comme tracker.exemple.org est attendu.</span>')) : "")
        + (taken ? '<span class="ml-wnote bad">Un site porte déjà ce nom.</span>' : "")
        + '<span class="ml-lab">Comment Malinois se connecte</span><div class="ml-chips" role="radiogroup" aria-label="Méthode de connexion">'
        + (t && t.au==="key" ? '<button class="ml-chip" type="button" role="radio" aria-checked="true" aria-pressed="true">Clé privée (imposée par ce site)</button>'
          : [["user","Identifiant et mot de passe"],["cookie","Cookies de session"]].map(function(m){ return '<button class="ml-chip" type="button" role="radio" data-wm="'+m[0]+'" aria-checked="'+(W.method===m[0])+'" aria-pressed="'+(W.method===m[0])+'">'+m[1]+'</button>'; }).join(""))+'</div>'
        + '<span class="ml-lab" style="line-height:1.5;max-width:820px">'+(W.method==="cookie" ? "Pour les sites à captcha ou Cloudflare : ouvre une session dans ton navigateur, puis colle ses cookies à l\'écran suivant." : W.method==="key" ? "Le site fournit une clé privée dans ton profil." : "Malinois remplit le formulaire de connexion du site, comme toi.")+'</span></section>'
        + '<section class="ml-card" style="gap:12px"><div style="display:flex;gap:10px;align-items:flex-start">'+ML_SHIELD+'<span style="line-height:1.6">Tes identifiants vont au service Malinois de ton serveur, nulle part ailleurs, et ne sont jamais renvoyés à l\'écran. Malinois ne se connecte qu\'<b>une seule fois</b> pour le test, et ne réessaie jamais tout seul.</span></div>'
        + '<div class="ml-chips"><button class="ml-chip on ml-cta" type="button" data-w="next"'+(dok && W.name.trim() && !taken ? "" : " disabled")+'>Continuer</button><button class="ml-chip" type="button" data-w="adv"'+(dok ? "" : " disabled")+'>Réglages avancés</button></div></section>';
    } else if(s==="conn"){
      var f = mlWizFields(), t2 = W.tracker;
      if(W.totpOn===undefined) W.totpOn = !!(f.totpReq || W.totp);
      var stats = t2 ? (t2.s ? "préréglées ("+Object.keys(t2.s).length+" champs)" : t2.sj ? "lues par l\'API du site" : "aucune prédéfinie : à définir ensuite avec l\'inspecteur") : "aucune : à définir ensuite avec l\'inspecteur";
      H = '<div class="ml-chips"><button class="ml-chip" type="button" data-w="back">‹ Retour</button><button class="ml-chip" type="button" data-w="close">Annuler</button></div>'
        + '<section class="ml-card" style="gap:12px"><h1 class="ml-h1" style="font-size:24px" id="ml-wiz-t">Récapitulatif : '+mlEsc(W.name.trim())+'</h1><div class="ml-read">'
        + [["Nom", W.name.trim()], ["Adresse", W.tracker ? W.tracker.d : W.domain], ["Réglages", W.tracker ? "reconnus ("+W.tracker.p+")" : "formulaire classique, à ajuster si besoin"],
           ["Méthode", W.method==="cookie" ? "cookies de session" : W.method==="key" ? "clé privée" : "identifiant et mot de passe"], ["Statistiques", stats]].map(function(x){ return '<div><span class="ml-lab">'+x[0]+'</span><span>'+mlEsc(x[1])+'</span></div>'; }).join("")+'</div></section>'
        + '<section class="ml-card" style="gap:12px"><h2 class="ml-h3">'+(W.method==="cookie" ? "Cookies pour la collecte" : "Identifiants pour la collecte")+'</h2><div class="ml-wgrid2">'
        + (f.user ? '<div class="ml-wf"><label class="ml-lab" for="mlw-user">'+mlEsc(f.userLab)+'</label><input class="ml-inp" id="mlw-user" autocomplete="off" spellcheck="false" value="'+mlEsc(W.user)+'"></div>' : "")
        + (f.pass ? '<div class="ml-wf"><label class="ml-lab" for="mlw-pass">'+mlEsc(f.passLab)+'</label><input class="ml-inp" id="mlw-pass" type="password" autocomplete="new-password" value="'+mlEsc(W.pass)+'"></div>' : "")+'</div>'
        + (f.cookies ? '<label class="ml-lab" for="mlw-ck">Cookies de session</label><textarea class="ml-inp" id="mlw-ck" rows="5" spellcheck="false" autocomplete="off" placeholder="Colle le bloc tel quel depuis F12 → Réseau → Cookies de la requête (ou Stockage → Cookies)">'+mlEsc(W.cookies)+'</textarea>'
          + '<label class="ml-lab" for="mlw-ua">User-Agent du navigateur d\'où viennent les cookies</label><input class="ml-inp" id="mlw-ua" autocomplete="off" spellcheck="false" value="'+mlEsc(W.ua)+'"><span class="ml-lab">Prérempli avec celui de ce navigateur : garde-le si tu as copié les cookies d\'ici.</span>' : "")
        + (f.totp ? '<div class="ml-trow"><span><b>Le site demande un code 2FA (application)'+(f.totpReq ? " — c\'est le cas ici" : "")+'</b><span class="ml-lab">Malinois génère le code à chaque visite</span></span>'+mlSw(W.totpOn, 'data-wt="1"', "Le site demande un code 2FA")+'</div>'
          + (W.totpOn ? '<label class="ml-lab" for="mlw-totp">Clé secrète 2FA (base32)</label><input class="ml-inp" id="mlw-totp" type="password" autocomplete="off" spellcheck="false" placeholder="SECRET_BASE32" value="'+mlEsc(W.totp)+'">' : "") : "")
        + (W.err ? '<span class="ml-wnote bad">'+mlEsc(W.err)+'</span>' : "")+'</section>'
        + '<section class="ml-card ml-wact"><button class="ml-chip on ml-cta" type="button" data-w="test">Tester la connexion</button><button class="ml-chip" type="button" data-w="adv">Réglages avancés</button><span class="ml-lab" style="flex:1;min-width:220px;line-height:1.5">Malinois se connecte une seule fois. Rien n\'est enregistré tant que tu n\'as pas ajouté le site.</span></section>';
    } else {
      var res;
      if(W.busy) res = '<div class="ml-wbusy"><span class="av-spin"></span><span>Malinois se connecte à '+mlEsc(W.tracker ? W.tracker.d : W.domain)+'… (une seule tentative'+(W.tracker && W.tracker.br ? ", 20 à 30 s avec le navigateur" : "")+')</span></div>';
      else if(W.added) res = '<div class="ml-wres ok"><h1 class="ml-h1" style="font-size:24px;color:inherit" id="ml-wiz-t">« '+mlEsc(W.name.trim())+' » est ajouté</h1><p>Il est relevé à chaque collecte planifiée. Ses premières statistiques viennent du test que tu viens de faire.</p></div>';
      else if(W.ok) res = '<div class="ml-wres ok"><h1 class="ml-h1" style="font-size:24px;color:inherit" id="ml-wiz-t">Connexion réussie : '+mlEsc(W.name.trim())+'</h1><p>Rien n\'est encore enregistré : « Ajouter le site à Malinois » le valide.</p></div>';
      else res = '<div class="ml-wres bad"><h1 class="ml-h1" style="font-size:24px;color:inherit" id="ml-wiz-t">'+(W.err ? "Test impossible" : "Connexion en échec")+'</h1><p>'+(W.err ? mlEsc(W.err) : "Le site n\'a pas accepté la connexion. Vérifie les identifiants ou les cookies, ou ajuste les réglages avancés (plateforme, chemin de connexion, Cloudflare). Malinois ne réessaie pas tout seul : deux échecs de suite peuvent bloquer un compte.")+'</p></div>';
      H = (!W.busy && !W.added ? '<div class="ml-chips"><button class="ml-chip" type="button" data-w="back">‹ Corriger</button><button class="ml-chip" type="button" data-w="close">Annuler</button></div>' : "")
        + '<section class="ml-card" style="gap:12px">'+res+(W.log && !W.busy ? '<details class="ml-wlog"><summary>Journal du test</summary><pre>'+mlEsc(W.log)+'</pre></details>' : "")+'</section>';
      if(W.added) H += '<section class="ml-card ml-wact"><button class="ml-chip on" type="button" data-w="page">Voir la page du site</button>'+(W.tracker && (W.tracker.s || W.tracker.sj) ? "" : '<button class="ml-chip" type="button" data-w="inspect">Définir les statistiques (inspecteur)</button>')+'<button class="ml-chip" type="button" data-w="again">Ajouter un autre site</button><button class="ml-chip" type="button" data-w="close">Retour à Mes sites</button></section>';
      else if(W.ok && !W.busy) H += '<section class="ml-card ml-wact"><button class="ml-chip on ml-cta" type="button" data-w="add">Ajouter le site à Malinois</button><button class="ml-chip" type="button" data-w="adv">Réglages avancés</button><span class="ml-lab" style="flex:1;min-width:220px;line-height:1.5">Le site est ajouté avec les statistiques de ce test, puis relevé à chaque collecte.</span></section>';
      else if(!W.busy) H += '<section class="ml-card ml-wact"><button class="ml-chip" type="button" data-w="adv">Réglages avancés</button></section>';
    }
    box.innerHTML = H;
  }
  mlWiz.addEventListener("click", function(e){
    var t = e.target.closest("button[data-wt]"); if(!t || !W) return;
    mlWizRead(); W.totpOn = !W.totpOn; if(!W.totpOn) W.totp = ""; mlWizRender();
  });

  // ---------- Intégrations : état « lié » et ligne « Lier … » ----------
  
  mlCfgInteg_suite.push(function(_r){ 
    var body = mlBody("ml-integ"); if(!body || !mlIg) return;
    var p = body.querySelector("p.av-hint"); if(p) p.textContent = "Tout est facultatif : sans ces liens, Malinois reste un simple suivi de sites. Les clés API restent sur le serveur et ne reviennent jamais à l'écran. « Tester » vérifie l'adresse et la clé, puis les enregistre si elles fonctionnent.";
    ML_IK.forEach(function(k){
      var card = body.querySelector('[data-ik="'+k[0]+'"]'); if(!card) return;
      var c = mlIg[k[0]] || {}, on = mlIgOn(k[0]), cap = card.querySelector(".ml-cap"), sw = cap && cap.querySelector(".ml-sw");
      var st = on ? ["lié", "background:var(--m-ok-bg);color:var(--m-ok)"] : (c.url || c.key_set ? ["désactivé", ML_PILL.neu] : ["non lié", ML_PILL.neu]);
      if(sw){ sw.remove(); cap.insertAdjacentHTML("beforeend", '<span class="ml-pill" style="'+st[1]+'">'+st[0]+'</span>');
        cap.insertAdjacentHTML("afterend", '<div class="ml-trow"><span><b>Lier '+k[1]+'</b><span class="ml-lab">'+(k[0]==="radarr" ? "Recherche de films dans l\'en-tête et file d\'envoi sur l\'accueil" : "Recherche de séries dans l\'en-tête et file d\'envoi sur l\'accueil")+'</span></span>'+sw.outerHTML+'</div>'); }
    });
  });


  /* ================= v174 : RECETTE CÔTE À CÔTE AVEC LA MAQUETTE =================
     Écarts relevés en affichant la maquette et le banc au même thème, page par page. */

  // ---------- Indicateur « Gain d'upload » (accueil et statistiques), d'après l'historique réel ----------
  function mlGainTotal(per){
    if(!mlH.rows) return null;
    var since = mlSince(per), t0 = null, t1 = null, tot = 0, n = 0;
    mlNames().forEach(function(nm){ var s = mlSeries(nm, "upload", since); if(s.length < 2) return;
      tot += s[s.length-1].v - s[0].v; n++;
      if(!t0 || s[0].d < t0) t0 = s[0].d; if(!t1 || s[s.length-1].d > t1) t1 = s[s.length-1].d; });
    return n ? {tot:tot, n:n, days:Math.max(1, (t1 - t0)/864e5)} : {tot:null, n:0};
  }
  var _mlKpis0 = ML_BLOCK.kpis;
  ML_BLOCK.kpis = function(c){
    var h = _mlKpis0(c); if(!h) return h;
    var ev = (mlUi && mlUi.evo) || {}, per = mlPage()==="statistiques" ? (["30","90","tout"].indexOf(ev.period)>=0 ? ev.period : "90") : "30";
    if(!mlH.rows) mlHistLoad();
    var g = mlGainTotal(per), lab = "Gain d'upload "+(per==="tout" ? "depuis le premier relevé" : "sur "+per+" jours");
    var val = !g ? "…" : g.tot==null ? "—" : (g.tot >= 0 ? "+" : "−")+mlVol(Math.abs(g.tot));
    var sub = !g ? "lecture de l'historique" : g.tot==null ? "pas encore deux relevés par site" : "≈ "+mlVol(Math.abs(g.tot)/g.days)+" par jour";
    var card = '<div class="ml-card ml-kpi hov ml-rise" style="animation-delay:175ms"><span class="ml-lab">'+lab+'</span><span class="ml-big ml-num" style="color:'+(g && g.tot!=null && g.tot < 0 ? "var(--m-bad)" : "var(--m-ok)")+'">'+val+'</span><span class="ml-lab">'+mlEsc(sub)+'</span></div>';
    var mark = '<div class="ml-card ml-kpi hov ml-rise" style="animation-delay:210ms">';
    return h.indexOf(mark) >= 0 ? h.replace(mark, card + mark) : h;
  };

  // ---------- Page d'un site : « Suivi et notes » réglable sur place, comme la maquette ----------
  
  mlSiteRender_suite.push(function(r){  mlNotesUpg(); return r; });
  mlSitePg.addEventListener("click", function(e){
    var t = e.target.closest("button.ml-sw[data-k][data-n]"); if(!t || !mlSitePg.contains(t)) return;
    var nm = t.getAttribute("data-n"), k = t.getAttribute("data-k"); mlTrSet(nm, k, !mlTr(nm)[k]);
    if(mlPage()==="site") mlSiteRender();
    var b = mlSitePg.querySelector('button.ml-sw[data-k="'+k+'"]'); if(b) b.focus();
  });
  mlSitePg.addEventListener("change", function(e){ if(e.target.id==="ml-snote"){ var n = e.target.getAttribute("data-n"); mlTrSet(n, "note", e.target.value.slice(0, 500)); mlToast("Note enregistrée"); } });
  if(mlPage()==="site") mlSiteRender();

  // ---------- Configuration : pas de barre de sous-onglets pour une catégorie d'une seule page ----------
  var _mlCfgNav0 = mlCfgNav;
  mlCfgNav = function(){ _mlCfgNav0(); var g = mlGroupOf(mlCfgTab()), st = mlCfgNavBox.querySelector(".ml-subtabs"); if(st) st.hidden = !g || g.subs.length < 2; };
  mlCfgNav();

  // ---------- Sécurité : explication du 2FA, boutons principaux en couleur d'accent ----------
  (function(){
    var c = sov.querySelector(".ml-sec2fa"); if(!c || c.querySelector(".ml-2faexp")) return;
    var p = document.createElement("p"); p.className = "ml-lab ml-2faexp"; p.style.cssText = "margin:0;line-height:1.5";
    p.textContent = "Un code à usage unique, généré par ton application d'authentification, est demandé en plus du mot de passe à chaque connexion.";
    var st = c.querySelector("#se-2fastate"), h = c.querySelector("h3");
    if(st){ p.style.margin = "0 0 12px"; st.insertAdjacentElement("afterend", p); } else if(h) h.insertAdjacentElement("afterend", p);
  })();


  /* ================= v175 : ACTIONS SUR UN SITE FIABLES, NOTIFICATIONS AU THÈME =================
     Désactiver / supprimer : la réponse du serveur est lue (erreur affichée), et la liste est rechargée
     même si une actualisation était déjà en cours (avant, ce rechargement pouvait être ignoré en silence). */
  // un rechargement demandé pendant une actualisation en cours est rejoué juste après (au lieu d'être ignoré)
  var _mlRefresh0 = refresh, mlRefWait = false;
  refresh = function(silent){
    if(!refreshing) return _mlRefresh0(silent);
    if(mlRefWait) return; mlRefWait = true;
    (function f(n){ if(refreshing && n < 40) return setTimeout(function(){ f(n+1); }, 300); mlRefWait = false; _mlRefresh0(true); })(0);
  };
  function mlRefreshNow(){ refresh(true); }
  function mlSiteAct(route, slug, okMsg, after){
    return post(route, {slug:slug}, 30000).then(function(j){
      if(j && j.ok){ mlToast(okMsg); if(after) after(j); mlRefreshNow(); }
      else mlToast("Échec : "+((j && j.error) || "réponse inattendue du serveur"));
      return j;
    }).catch(function(){ mlToast("Échec : serveur injoignable"); });
  }
  // la fiche (Configuration › Mes sites) : ces deux actions passent par ici, avant l'ancien gestionnaire
  sov.addEventListener("click", function(e){
    var t = e.target.closest('button[data-y="toggle"],button[data-y="delete"]'); if(!t || t.disabled || !sov.contains(t) || mlCfgTab()!=="ml-sites") return;
    e.stopImmediatePropagation();
    var rr = mlCfgSite ? mlAllRows().filter(function(q){ return q.name===mlCfgSite; })[0] : null; if(!rr) return;
    if(t.getAttribute("data-y")==="toggle")
      askConfirm((rr.off ? "Réactiver la collecte de" : "Désactiver la collecte de")+" « "+rr.name+" » ?", false, function(){
        mlSiteAct("/toggle", rr.slug, rr.off ? "Collecte de « "+rr.name+" » réactivée" : "Collecte de « "+rr.name+" » désactivée"); });
    else
      askConfirm("Supprimer « "+rr.name+" » ? Sa configuration sera effacée.", true, function(){
        mlSiteAct("/delete", rr.slug, "« "+rr.name+" » supprimé", function(){ mlCfgSite = null; mlCfgRender(); }); });
  }, true);

  // ---------- Alertes et notifications : le formulaire dans le thème ----------
  (function(){
    var sec = sov.querySelector('section[data-sec="alertes"]'); if(!sec) return;
    sec.querySelectorAll(".ml-chan").forEach(function(b){
      var row = b.querySelector(":scope > .av-switch-row"); if(row){ row.classList.add("ml-chanh"); var sp = row.querySelector(":scope > span:last-child"); if(sp) sp.classList.add("ml-h3"); }
      var body = b.querySelector(":scope > div"); if(body) body.classList.add("ml-chanb");
    });
    var tpl = SQ("#al-msg-tpl"), tb = tpl && tpl.closest(".al-block");
    if(tb){ tb.classList.add("ml-tplb"); var h = tb.querySelector(".av-switch-row > span"); if(h){ h.classList.add("ml-h3"); h.style.fontSize = "17px"; } }
    var all = SQ("#al-test"); if(all && all.parentNode) all.parentNode.classList.add("ml-alltest");
  })();


  /* ================= v176 : SITE INCONNU EN MODE COOKIES : PAGE À VÉRIFIER =================
     L'assistant demande (facultatif) une page du compte ; sans elle, l'accueil du site. */
  var _mlWizPrepare0 = mlWizPrepare;
  mlWizPrepare = function(){ _mlWizPrepare0(); if(W && !W.tracker && W.method==="cookie") Q("#av-path").value = (W.vp || "").trim(); };
  var _mlWizRead0 = mlWizRead;
  mlWizRead = function(){ _mlWizRead0(); var e = mlWiz.querySelector("#mlw-vp"); if(e && W) W.vp = e.value; };
  
  mlWizRender_suite.push(function(_r){ 
    if(!W || W.screen!=="conn" || W.tracker || W.method!=="cookie") return;
    var ua = mlWiz.querySelector("#mlw-ua"); if(!ua || mlWiz.querySelector("#mlw-vp")) return;
    var hint = ua.nextElementSibling && ua.nextElementSibling.classList.contains("ml-lab") ? ua.nextElementSibling : ua;
    hint.insertAdjacentHTML("afterend", '<label class="ml-lab" for="mlw-vp">Page de ton compte où vérifier la session (facultatif)</label>'
      + '<input class="ml-inp" id="mlw-vp" autocomplete="off" spellcheck="false" placeholder="/ (accueil du site) — ex. /profil ou /mon-compte" value="'+mlEsc(W.vp || "")+'">'
      + '<span class="ml-lab">Une page qu\'on ne voit que connecté. Laisse vide pour l\'accueil du site.</span>');
  });
  if(alertsCfg) mlEvRender();

  /* ================= v177 : CHOISIR LES STATISTIQUES SUR LA PAGE (option A, lot 1) =================
     Une visite (POST /inspect : la page que reçoit la collecte, avec la session du site, secrets masqués),
     la page affichée dans un cadre isolé (aucun script, aucune requête vers le site, passkeys masquées),
     un clic sur une valeur → son rôle → Malinois écrit l'expression, la vérifie sur la page, puis
     l'enregistre comme l'inspecteur (POST /sitestats, sauvegarde .statsbak) et relance la visite du site. */
  var ML_PK = [["upload","Upload"],["download","Download"],["ratio","Ratio"],["bonus","Bonus / points"],["seeding","En seed"],["class","Rang"],["bufferbytes","Buffer"]];
  var P = null;
  var mlPick = el('<div class="ml-pick" hidden role="dialog" aria-modal="true" aria-labelledby="mlp-t"><div class="ml-pickin">'
    + '<div class="ml-pickh"><div><h2 class="ml-h3" id="mlp-t">Choisir les statistiques</h2><span class="ml-lab" id="mlp-sub"></span></div><button class="ml-ico" type="button" data-p="close" aria-label="Fermer">✕</button></div>'
    + '<div class="ml-pickb"><div class="ml-pickv"><iframe sandbox="allow-same-origin" title="Page relevée (cliquable)"></iframe><div class="ml-pickempty"></div></div><aside class="ml-picks" aria-label="Statistiques choisies"></aside></div></div></div>');
  document.body.appendChild(mlPick);
  var mlpFrame = mlPick.querySelector("iframe"), mlpEmpty = mlPick.querySelector(".ml-pickempty"), mlpSide = mlPick.querySelector(".ml-picks");

  function mlpNorm(s){ return String(s == null ? "" : s).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim(); }
  function mlpDecode(s){ var t = document.createElement("textarea"); t.innerHTML = s; return t.value; }
  function mlpEsc(s){ return s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
  function mlpFlex(s){ return mlpEsc(s).replace(/\s+/g, "\\s+"); }
  function mlpPat(spec){ return spec && typeof spec==="object" ? spec.pattern : spec; }
  // même lecture que la collecte : re.search(motif, html, IGNORECASE | DOTALL), groupe 1
  function mlpTest(spec, html){
    var pat = mlpPat(spec); if(!pat || !html) return null;
    try{ var m = new RegExp(pat, "is").exec(html); return m ? mlpNorm(mlpDecode(m[1] || "")) : false; }catch(e){ return undefined; }
  }
  function mlpKey(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 32); }

  /* La page relevée, rendue inoffensive : ni script, ni requête sortante, ni passkey visible. */
  function mlpSanitize(html){
    var d = new DOMParser().parseFromString(html, "text/html");
    d.querySelectorAll("script,noscript,iframe,frame,frameset,object,embed,link,meta,base,template,audio,video,source,track").forEach(function(e){ e.remove(); });
    d.querySelectorAll("*").forEach(function(e){
      Array.prototype.slice.call(e.attributes).forEach(function(a){
        var n = a.name.toLowerCase();
        if((n==="href" || n==="xlink:href") && !/^\s*(javascript|data|vbscript):/i.test(a.value) && a.value.length <= 300) e.setAttribute("data-mlp-h", a.value.replace(/[a-f0-9]{32,}/gi, "••••"));   // v223 : ancre possible, inerte
        if(/^on/.test(n) || n==="src" || n==="srcset" || n==="href" || n==="action" || n==="formaction" || n==="background" || n==="poster" || n==="value" || n==="xlink:href") e.removeAttribute(a.name);
        else if(n==="style" && /url\s*\(|expression/i.test(a.value)) e.setAttribute("style", a.value.replace(/url\s*\([^)]*\)/gi, "none"));
        else if(/[a-f0-9]{32,}/i.test(a.value)) e.setAttribute(a.name, a.value.replace(/[a-f0-9]{32,}/gi, "••••"));
      });
    });
    d.querySelectorAll("style").forEach(function(s){ s.textContent = s.textContent.replace(/@import[^;]*;?/gi, "").replace(/url\s*\([^)]*\)/gi, "none"); });
    var w = d.createTreeWalker(d.body || d.documentElement, NodeFilter.SHOW_TEXT), t;
    while((t = w.nextNode())) if(/[a-f0-9]{32,}/i.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/[a-f0-9]{32,}/gi, "••••");
    var head = d.head || d.documentElement.insertBefore(d.createElement("head"), d.body);
    var csp = d.createElement("meta"); csp.setAttribute("http-equiv", "Content-Security-Policy"); csp.setAttribute("content", "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:");
    head.insertBefore(csp, head.firstChild);
    var st = d.createElement("style");
    st.textContent = "html{background:#fff}body{cursor:crosshair;margin:12px 16px;font:14px/1.5 system-ui,sans-serif;color:#222;background:#fff;max-width:1200px}"
      + "svg{width:auto!important;height:auto!important;max-width:28px!important;max-height:28px!important;vertical-align:middle}img,picture,video,canvas,object{max-width:220px!important;max-height:120px!important;height:auto!important}"
      + "*{position:static!important;float:none!important}nav,header,aside{display:block}table{border-collapse:collapse;margin:6px 0}td,th{padding:3px 8px;border-bottom:1px solid #eee;text-align:left}"
      + "a{color:#1a4f8b}h1,h2,h3{font-size:1.1em;margin:.6em 0}" + ".mlp-hov{outline:2px solid #e0892b!important;outline-offset:1px;cursor:pointer;background:rgba(224,137,43,.12)!important}.mlp-sel{outline:3px solid #1f7a4d!important;outline-offset:1px;background:rgba(31,122,77,.15)!important}.mlp-got{box-shadow:inset 0 -3px 0 #1f7a4d!important}";
    head.appendChild(st);
    return "<!doctype html>" + d.documentElement.outerHTML;
  }

  /* Textes qui précèdent l'élément (étiquette probable : « Upload », « Ratio : »…), du plus proche au plus loin. */
  /* v233 : le premier texte qui suit l'élément choisi, s'il peut servir d'étiquette (des lettres, aucun chiffre) */
  function mlpLabelAfter(elt){
    var doc = elt.ownerDocument, w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT), t, past = false;
    while((t = w.nextNode())){
      if(elt.contains(t)){ past = true; continue; }
      var pe = t.parentElement; if(!past || (pe && /^(STYLE|SCRIPT|TEMPLATE)$/.test(pe.tagName))) continue;
      var v = mlpNorm(t.nodeValue); if(!v) continue;
      return /[A-Za-zÀ-ÿ]/.test(v) && !/\d/.test(v) && v.length <= 60 ? v : "";
    }
    return "";
  }
  function mlpFlexE(s){ return mlpEsc(s).replace(/\s+/g, "(?:\\s|&nbsp;|&#160;)+").replace(/[À-ÿ]/g, function(c){ return "(?:"+c+"|&#?\\w+;)"; }); }
  function mlpLabels(elt){
    var doc = elt.ownerDocument, w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT), t, before = [];
    while((t = w.nextNode())){ if(elt.contains(t)) break; var v = mlpNorm(t.nodeValue); if(v && /[A-Za-zÀ-ÿ]/.test(v)) before.push(v.length > 40 ? v.slice(-40).replace(/^\S*\s/, "") : v); }
    return before.slice(-3).reverse();
  }
  /* v223 : valeur sans étiquette écrite, précédée d'une icône (« <i class="fa fa-signal" title="Ratio"></i> 1.00 ») :
     ancres possibles sur l'infobulle ou une classe de cette icône. Éléments regardés : ceux de l'élément choisi qui
     précèdent son premier texte, puis les deux éléments qui le précèdent (et ce qu'ils contiennent). Chaque ancre ne
     sert que si l'expression redonne exactement la valeur choisie sur la page brute (vérifié dans mlpGen).
     side "in" : l'icône dans l'élément choisi (ancre la plus sûre) ; sinon : les éléments qui le précèdent. */
  function mlpAttrAnchors(elt, side){
    var els = [], out = [], seen = {}, w = elt.ownerDocument.createTreeWalker(elt, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), n;
    if(side==="in"){ while((n = w.nextNode())){ if(n.nodeType===3){ if(mlpNorm(n.nodeValue)) break; } else els.push(n); }
      for(var up = elt, j = 0; up && up.tagName && up.tagName!=="BODY" && j < 3; up = up.parentElement, j++) if(up.hasAttribute("data-mlp-h")) els.push(up); }
    else for(var sb = elt.previousElementSibling, i = 0; sb && i < 2; sb = sb.previousElementSibling, i++){
      els.push(sb); Array.prototype.slice.call(sb.querySelectorAll("*"), 0, 4).forEach(function(x){ els.push(x); }); }
    var cls = [];
    function add(a){ if(!seen[a]){ seen[a] = 1; out.push(a); } }
    els.forEach(function(e){
      ["title", "aria-label", "data-original-title", "data-bs-original-title", "alt", "data-icon", "data-lucide", "icon", "name"].forEach(function(at){
        var v = mlpNorm(e.getAttribute(at)); if(v && v.length <= 40 && /[A-Za-zÀ-ÿ]/.test(v) && !/[•&<>"']/.test(v)) add(at+"=[\"']\\s*"+mlpFlex(v)+"\\s*[\"']"); });
      (e.getAttribute("class") || "").split(/\s+/).filter(function(c){ return c && !/^mlp-/.test(c) && c.length > 2 && !/[•"'<>]/.test(c); }).slice(0, 4).forEach(function(c){
        cls.push("class=[\"'](?:[^\"']*\\s)?"+mlpEsc(c)+"(?:\\s[^\"']*)?[\"']"); });   // les classes en dernier : souvent communes à toutes les icônes
      // v223 : icône SVG sans classe propre : le début de son tracé
      var dd = e.tagName && e.tagName.toLowerCase()==="path" ? mlpNorm(e.getAttribute("d")) : "";
      if(dd.length >= 12 && !/[•"'<>]/.test(dd)) add("\\sd=[\"']\\s*"+mlpFlex(dd.slice(0, 32).trim()));
      // v223 : adresse du lien (gardée par mlpSanitize, inerte) : fin du chemin, ou l'ancre « #icône » d'un <use>
      var hv = (e.getAttribute("data-mlp-h") || "").trim();
      if(hv && !/[•"'<>\s]/.test(hv)){
        var fr = hv.indexOf("#") >= 0 ? hv.slice(hv.indexOf("#") + 1) : "", segs = hv.replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]+/i, "").split(/[?#]/)[0].split("/").filter(Boolean);
        if(fr && /^[\w-]{2,60}$/.test(fr)) add("href=[\"'][^\"']*#"+mlpEsc(fr)+"[\"']");
        else if(segs.length) add("href=[\"'][^\"']*"+mlpEsc(segs.slice(-2).join("/"))+"\\/?(?:[?#][^\"']*)?[\"']");
      }
    });
    cls.forEach(add);
    return out;
  }
  /* v223 : la règle doit retomber sur l'élément cliqué, ou sur son double identique (menu mobile répété), et non sur une
     autre valeur égale par hasard (upload et download à « 1 KB » sur un compte neuf). Le texte cliqué est retrouvé dans
     la page brute par son rang (mêmes textes, hors éléments retirés par mlpSanitize) ; une règle est gardée si sa
     première prise tombe dans un élément de même forme (balises et attributs, sans le texte). Sans correspondance sûre
     (page modifiée, navigateur ancien), on revient à la seule vérification de la valeur. */
  var MLP_RM = "script,noscript,iframe,frame,frameset,object,embed,link,meta,base,template,audio,video,source,track";
  function mlpTexts(doc){ var out = [], w = doc.createTreeWalker(doc.body || doc.documentElement, NodeFilter.SHOW_TEXT), t;
    while((t = w.nextNode())){ var pe = t.parentElement; if(pe && pe.closest(MLP_RM)) continue; out.push(t); } return out; }
  function mlpSig(t){
    var pe = t && t.parentElement; if(!pe) return ""; var c = pe.cloneNode(true);
    (function strip(n){
      Array.prototype.slice.call(n.childNodes).forEach(function(k){ if(k.nodeType===3 || k.nodeType===8) n.removeChild(k); else if(k.nodeType===1) strip(k); });
      Array.prototype.slice.call(n.attributes).forEach(function(a){ if(/^data-mlp/i.test(a.name)) n.removeAttribute(a.name); });
      var cl = n.getAttribute("class"); if(cl!=null) n.setAttribute("class", cl.split(/\s+/).filter(function(x){ return x && !/^mlp-/.test(x); }).join(" "));
    })(c);
    return c.outerHTML.slice(0, 800);
  }
  function mlpPlace(elt, html){
    try{
      var tx = mlpTexts(elt.ownerDocument), last = null;
      tx.forEach(function(t){ if(elt.contains(t) && mlpNorm(t.nodeValue)) last = t; });
      if(!last) return null;
      var raw = new DOMParser().parseFromString(html, "text/html"), rt = mlpTexts(raw)[tx.indexOf(last)];
      if(!rt || mlpNorm(rt.nodeValue).replace(/[a-f0-9]{32,}/gi, "••••")!==mlpNorm(last.nodeValue)) return null;
      return {sig:mlpSig(rt), ser:"<!doctype html>"+raw.documentElement.outerHTML};
    }catch(e){ return null; }
  }
  function mlpSame(pl, spec){
    if(!pl) return true;
    try{
      var m = new RegExp(mlpPat(spec), "isd").exec(pl.ser); if(!m) return false; if(!m.indices || !m.indices[1]) return true;
      var p = m.indices[1][0], d2 = new DOMParser().parseFromString(pl.ser.slice(0, p)+"\uE123"+pl.ser.slice(p), "text/html"), w = d2.createTreeWalker(d2.body || d2.documentElement, NodeFilter.SHOW_TEXT), t;
      while((t = w.nextNode())) if(t.nodeValue.indexOf("\uE123") >= 0) return mlpSig(t)===pl.sig;
      return false;
    }catch(e){ return true; }
  }
  /* Écrit une expression qui redonne exactement la valeur choisie sur la page relevée. */
  function mlpGen(elt, kind, html){
    var text = mlpNorm(elt.textContent), want = text, pre = "";
    var VAL = kind==="class" ? "([^<>]{1,60}?)" : "([^<>]*?\\d[^<>]*?)";
    var split = /^(.*?[A-Za-zÀ-ÿ][^\d]*?)\s*[:：]\s*(\S.*)$/.exec(text);   // « Upload : 1,65 To » dans un même élément
    if(split && kind!=="class"){ pre = split[1]; want = split[2]; }
    var cands = [];
    if(pre) cands.push(mlpFlex(pre)+"\\s*[:：]\\s*(?:<[^>]+>\\s*)*"+VAL+"\\s*<");
    // v205 : d'abord un libellé qui est tout le texte de son élément (« <td>Bonus</td> »), suivi de la valeur ; la recherche
    // ignore la casse comme la collecte, donc un « bonus » d'en-tête ou un attribut class= ne doit pas servir d'ancre
    var CLOSE = "</(?:t[dh]|d[td]|span|div|b|strong|em|label|li|p|h[1-6]|font|th|legend|small|i)>";
    // v223 : l'icône de la valeur d'abord ; un texte qui contient un chiffre (« 1.00 KB ») est une autre valeur, pas une étiquette
    mlpAttrAnchors(elt, "in").forEach(function(a){ cands.push(a+"[^>]*>\\s*(?:<[^>]+>\\s*)*"+VAL+"\\s*<"); });
    var labs = mlpLabels(elt).filter(function(l){ return !/\d/.test(l); });
    labs.forEach(function(l){ cands.push(">\\s*"+mlpFlex(l)+"\\s*[:：]?\\s*"+CLOSE+"\\s*(?:<[^>]+>\\s*)*"+VAL+"\\s*<"); });
    labs.forEach(function(l){ cands.push(">\\s*"+mlpFlex(l)+"\\s*[:：]?\\s*(?:<[^>]+>\\s*)+"+VAL+"\\s*<"); });
    // v233 : étiquette écrite sous la valeur (« 135 » puis « Torrents partagés ») : le texte qui suit, séparé de la valeur par
    // des balises seulement ; ses accents et ses espaces peuvent être écrits en entités dans la page brute (&eacute;, &nbsp;)
    var aft = mlpLabelAfter(elt);
    if(aft) cands.push(">\\s*"+VAL+"\\s*(?:<[^>]+>\\s*){1,8}"+mlpFlexE(aft)+"\\s*[:：]?\\s*<");
    mlpAttrAnchors(elt, "out").forEach(function(a){ cands.push(a+"[^>]*>\\s*(?:<[^>]+>\\s*)*"+VAL+"\\s*<"); });   // v223 : icône voisine
    labs.forEach(function(l){ cands.push(mlpFlex(l)+"[\\s\\S]{0,300}?>\\s*"+VAL+"\\s*<"); });
    for(var e = elt, i = 0; e && e.tagName && e.tagName!=="BODY" && i < 3; e = e.parentElement, i++){
      if(e.id) cands.push("id=[\"']"+mlpEsc(e.id)+"[\"'][^>]*>\\s*(?:<[^>]+>\\s*)*"+VAL+"\\s*<");
      (e.getAttribute("class") || "").split(/\s+/).filter(function(c){ return c && !/^mlp-/.test(c) && c.length > 2; }).slice(0, 2).forEach(function(c){
        cands.push("class=[\"'][^\"']*\\b"+mlpEsc(c)+"\\b[^\"']*[\"'][^>]*>\\s*(?:<[^>]+>\\s*)*"+VAL+"\\s*<"); });
    }
    var pl = mlpPlace(elt, html);   // v223
    for(var k = 0; k < cands.length; k++){ if(mlpTest(cands[k], html)===want && mlpSame(pl, cands[k])) return {pattern:cands[k], value:want}; }
    return null;
  }

  var mlpRender_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlpRender(){ var r = mlpRender_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlpRender_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlpRender", e); }catch(x){} } }); return r; }
  function mlpRender_base(){
    if(!P) return;
    var H = '<section class="ml-card ml-pkcard"><h3 class="ml-h3">Page à relever</h3>'
      + '<label class="ml-lab" for="mlp-url">Adresse de la page des statistiques (vide : la page habituelle de la collecte)</label>'
      + '<input class="ml-inp" id="mlp-url" autocomplete="off" spellcheck="false" placeholder="ex. /user.php ou /profil" value="'+mlEsc(P.url)+'"'+(P.busy ? " disabled" : "")+'>'
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-p="fetch"'+(P.busy || P.api ? " disabled" : "")+'>'+(P.busy ? '<span class="av-spin"></span>Visite en cours…' : (P.html ? "Relever de nouveau" : "Relever la page"))+'</button></div>'
      + '<span class="ml-lab" style="line-height:1.5">Une seule visite réelle du site, avec ta session. Rien n\'est enregistré avant « Enregistrer ».</span></section>';
    if(P.sel){
      H += '<section class="ml-card ml-pkcard ml-pksel"><h3 class="ml-h3">Valeur choisie</h3><span class="ml-pkval">« '+mlEsc(P.sel.text.slice(0, 60))+' »</span><span class="ml-lab">C\'est :</span>'
        + '<div class="ml-chips">'+ML_PK.map(function(k){ return '<button class="ml-chip ml-sm" type="button" data-pk="'+k[0]+'">'+k[1]+'</button>'; }).join("")+'</div>'
        + '<div class="ml-pkcust"><input class="ml-inp" id="mlp-custom" autocomplete="off" placeholder="autre : invitations, jetons…" aria-label="Autre statistique : son nom"><button class="ml-chip ml-sm" type="button" data-p="custom">Ajouter</button></div>'
        + (P.selErr ? '<span class="ml-wnote bad">'+mlEsc(P.selErr)+'</span>' : "")
        + '<button class="ml-lnk" type="button" data-p="unsel" style="width:auto">Annuler ce choix</button></section>';
    }
    var keys = Object.keys(P.rules);
    H += '<section class="ml-card ml-pkcard"><h3 class="ml-h3">Statistiques du site</h3>'
      + (keys.length ? '<ul class="ml-pklist">'+keys.map(function(k){ var r = P.html ? mlpTest(P.rules[k], P.html) : null, lab = (ML_PK.filter(function(x){ return x[0]===k; })[0] || [0, k])[1];
          return '<li><span class="ml-pkk">'+mlEsc(lab)+'</span><span class="ml-pkr '+(r ? "ok" : (r===false ? "bad" : ""))+'">'+(r ? mlEsc(r) : r===false ? "introuvable sur cette page" : r===undefined ? "règle avancée" : "—")+'</span><button class="ml-ico ml-xs" type="button" data-rm="'+mlEsc(k)+'" aria-label="Retirer '+mlEsc(lab)+'">✕</button></li>'; }).join("")+'</ul>'
        : '<span class="ml-lab">Aucune pour l\'instant : clique une valeur sur la page.</span>')
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-p="save"'+(P.dirty && !P.busy && !P.api ? "" : " disabled")+'>Enregistrer les statistiques</button><button class="ml-chip" type="button" data-p="close">Fermer</button></div>'
      + (P.msg ? '<span class="ml-lab" style="color:'+(P.msg.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(P.msg.t)+'</span>' : "")
      + '<span class="ml-lab" style="line-height:1.5">Chaque expression est vérifiée sur la page relevée avant d\'être retenue. Les anciennes règles restent jusqu\'à ce que tu les retires.</span></section>';
    mlpSide.innerHTML = H;
    mlpEmpty.hidden = !!P.html && !P.api;
    if(!P.html || P.api) mlpEmpty.innerHTML = P.api ? '<p><b>Ce site lit ses statistiques par l\'API du site (JSON)</b>, pas sur une page : la sélection à la souris ne s\'applique pas. L\'inspecteur reste disponible dans la fiche du site.</p>'
      : (P.err ? '<p class="bad">'+mlEsc(P.err)+'</p>' : '<p>« Relever la page » affiche ici la page que reçoit la collecte. Survole une valeur (upload, ratio, bonus…), clique-la, puis dis ce que c\'est.</p>');
  }
  function mlpMark(){
    var d = mlpFrame.contentDocument; if(!d || !d.body || !P) return;
    d.querySelectorAll(".mlp-sel,.mlp-got").forEach(function(e){ e.classList.remove("mlp-sel", "mlp-got"); });
    if(P.sel && P.sel.el && d.contains(P.sel.el)) P.sel.el.classList.add("mlp-sel");
  }
  function mlpWire(){
    var d = mlpFrame.contentDocument; if(!d || !d.body) return;
    var hov = null;
    d.addEventListener("mouseover", function(e){ var t = e.target; if(hov) hov.classList.remove("mlp-hov"); hov = null;
      if(t && t.nodeType===1 && t!==d.body && mlpNorm(t.textContent).length && mlpNorm(t.textContent).length <= 80){ hov = t; t.classList.add("mlp-hov"); } });
    d.addEventListener("click", function(e){
      e.preventDefault(); e.stopPropagation(); var t = e.target; if(!t || t.nodeType!==1 || t===d.body) return;
      var tx = mlpNorm(t.textContent);
      if(!tx){ return; }
      if(tx.length > 80){ P.sel = null; P.selErr = ""; P.msg = {ok:false, t:"Zone trop large : clique directement sur la valeur."}; mlpRender(); return; }
      P.sel = {el:t, text:tx}; P.selErr = ""; P.msg = null; mlpMark(); mlpRender();
      var f = mlpSide.querySelector("[data-pk]"); if(f) f.focus();
    }, true);
    d.addEventListener("submit", function(e){ e.preventDefault(); }, true);
    mlpMark();
  }
  mlpFrame.addEventListener("load", mlpWire);

  function mlpOpen(slug, name){
    P = {slug:slug, name:name, url:"", rules:{}, html:"", busy:false, err:"", sel:null, selErr:"", msg:null, dirty:false, api:false};
    mlPick.querySelector("#mlp-t").textContent = "Choisir les statistiques : "+name;
    mlPick.querySelector("#mlp-sub").textContent = "Clique une valeur sur la page relevée, puis dis ce que c'est.";
    mlpFrame.removeAttribute("srcdoc"); mlpFrame.src = "about:blank";
    mlPick.hidden = false; document.body.style.overflow = "hidden"; mlpRender();
    mlSiteGet(slug).then(function(j){
      if(!P || P.slug!==slug) return;
      var s = (j && j.ok && j.site) || {}, hasX = !!(s.extra_url && s.extra_stats && Object.keys(s.extra_stats).length);
      if(s.stats && Object.keys(s.stats).length) P.rules = JSON.parse(JSON.stringify(s.stats));
      else if(s.stats_json && Object.keys(s.stats_json).length) P.api = true;
      else if(hasX) P.rules = JSON.parse(JSON.stringify(s.extra_stats));
      if(hasX) P.url = s.extra_url;
      delete P.rules._malinois_probe;
      mlpRender();
    }).catch(function(){});
    setTimeout(function(){ var b = mlPick.querySelector('[data-p="fetch"]'); if(b) b.focus(); }, 30);
  }
  function mlpClose(){
    if(P && P.dirty && !window.confirm("Fermer sans enregistrer les statistiques choisies ?")) return;
    P = null; mlPick.hidden = true; document.body.style.overflow = ""; mlpFrame.removeAttribute("srcdoc");
  }
  function mlpFetch(){
    var u = (mlPick.querySelector("#mlp-url") || {}).value; P.url = (u || "").trim();
    P.busy = true; P.err = ""; P.sel = null; P.msg = null; mlpRender();
    var body = {slug:P.slug}; if(P.url) body.extra_url = P.url;
    var my = P;
    post("/inspect", body, 200000).then(function(j){
      if(P!==my) return; P.busy = false;
      if(!j || !j.ok || !j.content){ P.err = (j && j.error) || "Rien relevé."; P.html = ""; return mlpRender(); }
      var c = String(j.content);
      if(/^\s*[\[{]/.test(c)){ P.err = "La page relevée est du JSON (API du site) : la sélection à la souris ne s'applique pas, utilise l'inspecteur."; P.html = ""; return mlpRender(); }
      P.html = c; mlpRender();
      mlpFrame.srcdoc = mlpSanitize(c);
      if(j.truncated) P.msg = {ok:false, t:"Page très longue : seul le début a été relevé."};
      mlpRender();
    }).catch(function(){ if(P!==my) return; P.busy = false; P.err = "Service injoignable."; mlpRender(); });
  }
  function mlpAdd(key){
    if(!P || !P.sel) return;
    var r = mlpGen(P.sel.el, key==="class" ? "class" : "num", P.html);
    if(!r && key!=="class") r = mlpGen(P.sel.el, "class", P.html);   // valeur sans chiffre (ex. « Donor ») choisie comme statistique libre
    if(!r){ P.selErr = "Pas d'expression sûre pour cette valeur (elle n'est pas lue de la même façon dans la page brute). Essaie l'élément voisin, ou l'inspecteur."; return mlpRender(); }
    P.rules[key] = r.pattern; P.dirty = true; P.sel = null; P.selErr = ""; P.msg = {ok:true, t:"« "+r.value+" » retenu."}; mlpMark(); mlpRender();
  }
  function mlpSave(){
    var obj = {}; Object.keys(P.rules).forEach(function(k){ obj[k] = P.rules[k]; });
    var payload = P.url ? {slug:P.slug, extra_url:P.url, extra_stats:obj} : {slug:P.slug, extra_url:"", stats:obj};
    P.busy = true; mlpRender(); var my = P;
    post("/sitestats", payload, 15000).then(function(j){
      if(P!==my) return; P.busy = false;
      if(!j || !j.ok){ P.msg = {ok:false, t:"Échec : "+((j && j.error) || "réponse inattendue")}; return mlpRender(); }
      P.dirty = false; mlToast("Statistiques de « "+P.name+" » enregistrées · nouvelle visite lancée");
      mlpClose();   // v191 : retour à la page d'où le sélecteur a été ouvert
      post("/revisit", {slug:my.slug}, 15000).then(function(r){ if(r && r.ok){ mlRevisit[my.slug] = true; setTimeout(function(){ mlVisitPoll(my.slug, 0); }, 3000); } }).catch(function(){});
      refresh(true);
    }).catch(function(){ if(P!==my) return; P.busy = false; P.msg = {ok:false, t:"Service injoignable."}; mlpRender(); });
  }
  mlPick.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled || !P) return;
    var a = t.getAttribute("data-p");
    if(a==="close") return mlpClose();
    if(a==="fetch") return mlpFetch();
    if(a==="unsel"){ P.sel = null; P.selErr = ""; mlpMark(); return mlpRender(); }
    if(a==="save") return mlpSave();
    if(a==="custom"){ var k = mlpKey((mlPick.querySelector("#mlp-custom") || {}).value); if(!k){ P.selErr = "Donne un nom à cette statistique."; return mlpRender(); } return mlpAdd(k); }
    if(t.hasAttribute("data-pk")) return mlpAdd(t.getAttribute("data-pk"));
    if(t.hasAttribute("data-rm")){ delete P.rules[t.getAttribute("data-rm")]; P.dirty = true; return mlpRender(); }
  });
  mlPick.addEventListener("keydown", function(e){ if(e.key==="Enter" && e.target.id==="mlp-custom"){ e.preventDefault(); var b = mlPick.querySelector('[data-p="custom"]'); if(b) b.click(); } if(e.key==="Enter" && e.target.id==="mlp-url"){ e.preventDefault(); mlpFetch(); } });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && !mlPick.hidden && !(P && P.busy)){ e.stopImmediatePropagation(); mlpClose(); } }, true);

  // ---------- Entrées : fiche du site (Actions) et fin de l'assistant d'ajout ----------
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var ed = body.querySelector('.ml-fiche [data-y="edit"]');
    if(ed && !body.querySelector('[data-y="pick"]')) ed.insertAdjacentHTML("beforebegin", '<button class="ml-chip on" type="button" data-y="pick">'+ICON.inspect+'Choisir les statistiques sur la page</button>');
  });
  sov.addEventListener("click", function(e){
    var t = e.target.closest('button[data-y="pick"]'); if(!t || !sov.contains(t)) return;
    e.stopImmediatePropagation();
    var rr = mlCfgSite ? mlAllRows().filter(function(q){ return q.name===mlCfgSite; })[0] : null; if(rr) mlpOpen(rr.slug, rr.name);
  }, true);
  mlWiz.addEventListener("click", function(e){
    var t = e.target.closest('button[data-w="inspect"]'); if(!t || !W || !W.added) return;
    e.stopImmediatePropagation(); var sl = W.added, nm = W.name.trim(); mlWizClose(); mlpOpen(sl, nm);
  }, true);
  
  mlWizRender_suite.push(function(_r){  var b = mlWiz.querySelector('button[data-w="inspect"]'); if(b) b.textContent = "Choisir les statistiques sur la page"; });


  /* ================= v178 : FILES RADARR ET SONARR SÉPARÉES SUR L'ACCUEIL =================
     Deux blocs au lieu d'un : « File Radarr · films » et « File Sonarr · séries », chacun affiché dès que
     son intégration est liée, réglables séparément dans Mon dashboard → Disposition. Une disposition
     enregistrée avec l'ancien bloc « File Radarr / Sonarr » donne les deux à la même place. */
  (function(){
    var i = -1; ML_LAYOUT_DEF.forEach(function(d, j){ if(d.k==="queue") i = j; });
    if(i >= 0) ML_LAYOUT_DEF.splice(i, 1, {k:"qRadarr", span:6, on:true}, {k:"qSonarr", span:6, on:true});
  })();
  var _mlLayout8 = mlLayout;
  mlLayout = function(){
    if(mlUi && Array.isArray(mlUi.layout) && mlUi.layout.some(function(b){ return b && b.k==="queue"; })){
      var o = []; mlUi.layout.forEach(function(b){ if(b && b.k==="queue"){ o.push(Object.assign({}, b, {k:"qRadarr"})); o.push(Object.assign({}, b, {k:"qSonarr"})); } else o.push(b); });
      mlUi.layout = o;
    }
    return _mlLayout8();
  };
  var _mlLinesOf8 = mlLinesOf;
  mlLinesOf = function(k, v){ return _mlLinesOf8(k==="qRadarr" || k==="qSonarr" ? "queue" : k, v); };
  var _mlAvail8 = mlAvail;
  mlAvail = function(k){ if(k==="qRadarr" || k==="qSonarr") return mlIgOn(k==="qRadarr" ? "radarr" : "sonarr"); return _mlAvail8(k); };
  function mlQueueCard(kind, c){
    c = c || {}; if(!mlIgOn(kind)) return null;
    var nm = kind==="radarr" ? "Radarr" : "Sonarr", what = kind==="radarr" ? "films" : "séries", n = c.lines || 5;
    var it = mlQ.items===null ? null : (mlQ.items || []).filter(function(q){ return q.kind===kind; }), err = mlQ.errors && mlQ.errors[kind];
    var body = it===null ? '<span class="ml-lab">Lecture de la file…</span>'
      : (it.length ? it.slice(0, n).map(function(q){
          var st = ML_QST[String(q.status || "").toLowerCase()] || q.status || "";
          return '<div class="ml-qrow"><div class="ml-qmain"><span style="font-weight:600">'+mlEsc(q.title)+'</span>'
            + '<div class="ml-track" style="height:8px"><div class="ml-fill" style="background:var(--m-accent)" data-w="'+(q.pct==null ? 0 : q.pct)+'%"></div></div></div>'
            + '<div class="ml-qside"><span class="ml-num" style="font-weight:600">'+(q.pct==null ? "—" : mlFr(q.pct, 0)+" %")+'</span><span class="ml-lab">'+mlEsc(st)+(q.timeleft ? " · "+mlEsc(q.timeleft) : "")+'</span></div></div>'; }).join("")
          + (it.length > n ? '<span class="ml-lab ml-note">… et '+(it.length-n)+' autre'+(it.length-n>1?"s":"")+'.</span>' : "")
        : '<span class="ml-lab" style="line-height:1.5">Aucun envoi en cours. La loupe en haut envoie '+(kind==="radarr" ? "un film" : "une série")+' à '+nm+'.</span>');
    return mlCard("File "+nm, "File "+nm+" · "+what, '<span class="ml-lab">'+(it ? it.length+" en cours" : "")+'</span>', body + (err ? '<span class="ml-lab ml-note" style="color:var(--m-bad)">'+mlEsc(nm+" : "+err)+'</span>' : ""));
  }
  ML_BLOCK.qRadarr = function(c){ return mlQueueCard("radarr", c); };
  ML_BLOCK.qSonarr = function(c){ return mlQueueCard("sonarr", c); };
  delete ML_BLOCK.queue;
  ML_BLABEL.qRadarr = "File Radarr · films (si Radarr est lié)"; ML_BLABEL.qSonarr = "File Sonarr · séries (si Sonarr est lié)";
  ML_BDESC.qRadarr = "Films envoyés à Radarr : progression"; ML_BDESC.qSonarr = "Épisodes envoyés à Sonarr : progression";
  ML_LINES.qRadarr = 5; ML_LINES.qSonarr = 5;
  if(mlHome) mlHomeRender();

  /* ================= v179 : CLIENTS TORRENT (rTorrent/ruTorrent, qBittorrent), AFFICHAGE SEUL =================
     Intégrations : une carte par client (adresse, chemin XML-RPC pour rTorrent, identifiant, mot de passe gardé
     sur le serveur). Accueil : « Torrents en téléchargement », « Derniers téléchargements », « Torrents les plus seedés ». */
  var ML_TK = [["rtorrent","rTorrent / ruTorrent","XML-RPC par le greffon httprpc de ruTorrent"],["qbittorrent","qBittorrent","interface web (API v2)"]];
  var mlTc = null, mlTcMsg = {}, mlT = {data:null, err:"", loading:false, at:0};
  function mlTcOn(k){ var c = mlTc && mlTc[k]; return !!(c && c.enabled && c.url); }
  function mlTcAny(){ return ML_TK.some(function(k){ return mlTcOn(k[0]); }); }
  function mlTcLoad(){ fetch("/tc", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){ if(j && j.ok){ mlTc = j.tc; mlTLoad(true); mlCfgRender(); } }).catch(function(){}); }
  // v226 : à l'arrivée des données des outils, la page affichée est redessinée (accueil, Statistiques, page perso)
  function mlFeedRedraw(){ var p = mlPage(); if(p==="accueil"){ if(mlHome) mlHomeRender(); } else if(p==="statistiques"){ if(typeof mlStatRender==="function") mlStatRender(); } else if(p==="p" && typeof mlPageRender==="function") mlPageRender(); }
  function mlTLoad(force){
    if(!mlTcAny()){ mlT.data = null; mlFeedRedraw(); return; }
    if(mlT.loading || (!force && Date.now() - mlT.at < 30000)) return;
    mlT.loading = true;
    fetch("/tc/torrents", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
      mlT.loading = false; mlT.at = Date.now();
      if(j && j.ok){ mlT.data = j; mlT.err = ""; } else mlT.err = (j && j.error) || "lecture impossible";
      mlFeedRedraw();
    }).catch(function(){ mlT.loading = false; mlT.err = "service injoignable"; });
  }
  mlDataHooks.push(function(){ if(mlTc) mlTLoad(false); });
  setInterval(function(){ var pg = mlPage(); if((pg==="accueil" || pg==="statistiques" || pg==="p") && !document.hidden && mlTcAny()) mlTLoad(false); }, 30000);

  // ---------- Intégrations : les cartes des clients ----------
  
  mlCfgInteg_suite.push(function(_r){ 
    var body = mlBody("ml-integ"); if(!body) return;
    if(!mlTc){ mlTcLoad(); return; }
    var keep = {}; body.querySelectorAll("input[data-tf]").forEach(function(i){ keep[i.getAttribute("data-tk")+"."+i.getAttribute("data-tf")] = i.value; });
    var old = body.querySelector(".ml-tcwrap"); if(old) old.remove();
    var v = function(k, f, def){ var x = keep[k+"."+f]; return x!==undefined ? x : def; };
    body.insertAdjacentHTML("beforeend", '<div class="ml-tcwrap"><h3 class="ml-h3" style="font-size:20px;margin:24px 0 4px">Clients torrent</h3>'
      + '<p class="av-hint" style="margin:0 0 14px">Affichage seul : Malinois lit tes torrents (en cours, terminés, seed) pour l\'accueil, sans jamais en ajouter ni en arrêter. Le mot de passe reste sur le serveur.</p><div class="ml-igrid">'
      + ML_TK.map(function(k){ var c = mlTc[k[0]] || {}, m = mlTcMsg[k[0]], on = mlTcOn(k[0]);
        var st = on ? ["lié", "background:var(--m-ok-bg);color:var(--m-ok)"] : (c.url ? ["désactivé", ML_PILL.neu] : ["non lié", ML_PILL.neu]);
        return '<section class="ml-card" data-tcard="'+k[0]+'"><div class="ml-cap" style="align-items:center"><h3 class="ml-h3">'+k[1]+' <span class="ml-lab" style="font-weight:400">· '+k[2]+'</span></h3><span class="ml-pill" style="'+st[1]+'">'+st[0]+'</span></div>'
          + '<div class="ml-trow"><span><b>Lier '+k[1]+'</b><span class="ml-lab">Blocs « Torrents en téléchargement », « Derniers téléchargements » et « Plus seedés » de l\'accueil</span></span>'+mlSw(c.enabled, 'data-tk="'+k[0]+'" data-ta="enabled"', "Lier "+k[1])+'</div>'
          + '<div class="ml-tcgrid"><div class="ml-wf"><label class="ml-lab" for="ml-'+k[0]+'-url">Adresse</label><input class="ml-inp" id="ml-'+k[0]+'-url" data-tk="'+k[0]+'" data-tf="url" type="url" spellcheck="false" placeholder="'+(k[0]==="rtorrent" ? "https://seedbox.exemple" : "http://192.168.0.x:8080")+'" value="'+mlEsc(v(k[0], "url", c.url || ""))+'"></div>'
          + (k[0]==="rtorrent" ? '<div class="ml-wf"><label class="ml-lab" for="ml-rtorrent-path">Chemin XML-RPC</label><input class="ml-inp" id="ml-rtorrent-path" data-tk="rtorrent" data-tf="path" spellcheck="false" value="'+mlEsc(v("rtorrent", "path", c.path || "/rutorrent/plugins/httprpc/action.php"))+'"></div>' : '<div></div>')
          + '<div class="ml-wf"><label class="ml-lab" for="ml-'+k[0]+'-user">Identifiant</label><input class="ml-inp" id="ml-'+k[0]+'-user" data-tk="'+k[0]+'" data-tf="user" autocomplete="off" spellcheck="false" value="'+mlEsc(v(k[0], "user", c.user || ""))+'"></div>'
          + '<div class="ml-wf"><label class="ml-lab" for="ml-'+k[0]+'-pass">Mot de passe '+(c.pass_set ? '<span style="color:var(--m-ok)">· enregistré</span>' : "")+'</label><input class="ml-inp" id="ml-'+k[0]+'-pass" data-tk="'+k[0]+'" data-tf="pass" type="password" autocomplete="new-password" placeholder="'+(c.pass_set ? "laisser vide pour conserver" : "")+'" value="'+mlEsc(v(k[0], "pass", ""))+'"></div></div>'
          + '<div class="ml-chips"><button class="ml-chip ml-sm on" type="button" data-tk="'+k[0]+'" data-ta="test">Tester et enregistrer</button><button class="ml-chip ml-sm" type="button" data-tk="'+k[0]+'" data-ta="save">Enregistrer sans tester</button>'
          + (c.url || c.pass_set ? '<button class="ml-chip ml-sm ml-danger" type="button" data-tk="'+k[0]+'" data-ta="forget">Oublier</button>' : "")+'</div>'
          + (m ? '<span class="ml-lab" style="color:'+(m.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(m.t)+'</span>'
               : (c.version ? '<span class="ml-lab">Dernier test réussi : '+mlEsc(k[1].split(" ")[0]+" "+c.version)+(c.count!=null ? " · "+c.count+" torrent"+(c.count>1?"s":"") : "")+'</span>' : ""))
          + '</section>'; }).join("")+'</div></div>');
  });
  function mlTcPost(url, payload, k, okText){
    mlTcMsg[k] = {ok:true, t:"…"}; mlCfgInteg();
    return post(url, payload, 60000).then(function(j){
      if(j && j.tc) mlTc = j.tc;
      if(j && j.ok){ mlTcMsg[k] = {ok:true, t:okText(j)}; var pi = sov.querySelector("#ml-"+k+"-pass"); if(pi) pi.value = ""; mlTLoad(true); }
      else mlTcMsg[k] = {ok:false, t:"Échec : "+((j && j.error) || "réponse inattendue")};
      mlCfgInteg();
    }).catch(function(){ mlTcMsg[k] = {ok:false, t:"Serveur injoignable"}; mlCfgInteg(); });
  }
  sov.addEventListener("click", function(e){
    if(mlCfgTab()!=="ml-integ") return;
    var t = e.target.closest("button[data-tk]"); if(!t || t.disabled) return;
    var k = t.getAttribute("data-tk"), a = t.getAttribute("data-ta"), nm = k==="rtorrent" ? "rTorrent" : "qBittorrent";
    var f = function(x){ var i = sov.querySelector("#ml-"+k+"-"+x); return i ? i.value : undefined; };
    var data = {kind:k, url:f("url") || "", user:f("user") || "", pass:f("pass") || ""}; if(k==="rtorrent") data.path = f("path") || "";
    if(a==="enabled") return mlTcPost("/tc", {kind:k, enabled:!(mlTc[k] && mlTc[k].enabled)}, k, function(){ return nm+(mlTc[k].enabled ? " lié." : " délié."); });
    if(a==="test") return mlTcPost("/tc/test", data, k, function(j){ return "Connexion réussie : "+nm+" "+j.version+" · "+j.count+" torrent"+(j.count>1?"s":"")+". Enregistré et lié."; });
    if(a==="save") return mlTcPost("/tc", data, k, function(){ return "Enregistré. « Tester » pour vérifier."; });
    if(a==="forget") return askConfirm("Oublier l'adresse et les identifiants de "+nm+" ?", true, function(){ mlTcPost("/tc", {kind:k, forget:true}, k, function(){ return nm+" oublié."; }); });
  });

  // ---------- Accueil : trois blocs ----------
  function mlRate(b){ return b ? mlVol(b)+"/s" : "—"; }
  function mlAgo(ts){ if(!ts) return ""; var s = Date.now()/1000 - ts; if(s < 3600) return "il y a "+Math.max(1, Math.round(s/60))+" min"; if(s < 86400) return "il y a "+Math.round(s/3600)+" h"; var d = new Date(ts*1000); return "le "+d.toLocaleDateString("fr-FR", {day:"numeric", month:"short"}); }
  function mlTcBody(list, n, row, empty){
    if(!mlT.data) return '<span class="ml-lab">'+(mlT.err ? "Lecture impossible : "+mlEsc(mlT.err) : "Lecture des torrents…")+'</span>';
    var errs = Object.keys(mlT.data.errors || {}).map(function(k){ return (k==="rtorrent" ? "rTorrent" : "qBittorrent")+" : "+mlT.data.errors[k]; });
    return (list.length ? list.slice(0, n).map(row).join("") + (list.length > n ? '<span class="ml-lab ml-note">… et '+(list.length-n)+' autre'+(list.length-n>1?"s":"")+'.</span>' : "") : '<span class="ml-lab">'+empty+'</span>')
      + (errs.length ? '<span class="ml-lab ml-note" style="color:var(--m-bad)">'+mlEsc(errs.join(" · "))+'</span>' : "");
  }
  var ML_TST = {down:"téléchargement", seed:"seed", pause:"arrêté", check:"vérification", err:"erreur"};
  ML_BLOCK.dl = function(c){ c = c || {}; if(!mlTcAny()) return null; mlTLoad(false);
    var d = mlT.data, list = d ? d.downloading : [], tt = d ? d.totals : null;
    return mlCard("Torrents en téléchargement", "Torrents en téléchargement", '<span class="ml-lab">'+(tt ? "↓ "+mlRate(tt.dl)+" · ↑ "+mlRate(tt.up) : "")+'</span>',
      mlTcBody(list, c.lines || 5, function(t){
        var eta = t.dl ? Math.round((t.sz - t.dn)/t.dl) : 0, es = eta ? (eta > 86400 ? Math.round(eta/86400)+" j" : eta > 3600 ? Math.round(eta/3600)+" h" : Math.max(1, Math.round(eta/60))+" min") : "";
        return '<div class="ml-qrow"><div class="ml-qmain"><span class="ml-tcn" title="'+mlEsc(t.n)+'">'+mlEsc(t.n)+'</span><div class="ml-track" style="height:8px"><div class="ml-fill" style="background:var(--m-accent)" data-w="'+t.pct+'%"></div></div></div>'
          + '<div class="ml-qside"><span class="ml-num" style="font-weight:600">'+mlFr(t.pct, 0)+' %</span><span class="ml-lab">'+(t.dl ? mlRate(t.dl)+(es ? " · "+es : "") : ML_TST[t.st] || "")+'</span></div></div>'; },
        "Rien en téléchargement."+(d && d.totals ? " "+d.totals.seed+" torrent"+(d.totals.seed>1?"s":"")+" en seed." : "")));
  };
  ML_BLOCK.recent = function(c){ c = c || {}; if(!mlTcAny()) return null; mlTLoad(false);
    return mlCard("Derniers téléchargements", "Derniers téléchargements", '<span class="ml-lab">terminés</span>',
      mlTcBody(mlT.data ? mlT.data.recent : [], c.lines || 5, function(t){
        return '<div class="ml-tcrow"><span class="ml-tcn" title="'+mlEsc(t.n)+'">'+mlEsc(t.n)+'</span><span class="ml-lab ml-num">'+mlVol(t.sz)+'</span><span class="ml-lab">'+mlEsc(mlAgo(t.fin))+(t.tr ? " · "+mlEsc(t.tr) : "")+'</span></div>'; },
        "Aucun téléchargement terminé (ou date de fin non fournie par le client)."));
  };
  ML_BLOCK.topSeeded = function(c){ c = c || {}; if(!mlTcAny()) return null; mlTLoad(false);
    return mlCard("Torrents les plus seedés", "Torrents les plus seedés", '<span class="ml-lab">upload envoyé</span>',
      mlTcBody(mlT.data ? mlT.data.seeded : [], c.lines || 5, function(t){
        return '<div class="ml-tcrow"><span class="ml-tcn" title="'+mlEsc(t.n)+'">'+mlEsc(t.n)+'</span><span class="ml-num" style="font-weight:600">'+mlVol(t.ut)+'</span><span class="ml-lab ml-num">ratio '+mlFr(t.ra, 2)+'</span></div>'; },
        "Aucun torrent."));
  };
  var _mlAvail9 = mlAvail;
  mlAvail = function(k){ if(k==="dl" || k==="recent" || k==="topSeeded") return mlTcAny(); return _mlAvail9(k); };
  var _mlLinesOf9 = mlLinesOf;
  mlLinesOf = function(k, v){ if(k==="dl" || k==="recent" || k==="topSeeded"){ v = +v; return (v >= 3 && v <= 20) ? v : 5; } return _mlLinesOf9(k, v); };
  ML_BLABEL.dl = "Torrents en téléchargement (si un client torrent est lié)"; ML_BLABEL.recent = "Derniers téléchargements (si un client torrent est lié)"; ML_BLABEL.topSeeded = "Torrents les plus seedés (si un client torrent est lié)";
  ML_BDESC.dl = "Progression, vitesse et temps restant"; ML_BDESC.recent = "Les derniers torrents terminés"; ML_BDESC.topSeeded = "Les torrents qui ont le plus envoyé";
  ML_LINES.dl = 5; ML_LINES.recent = 5; ML_LINES.topSeeded = 5;
  mlTcLoad();


  /* ================= v180 : TORRENTS LIÉS À UN SITE (page du site) =================
     Le client torrent donne le domaine du tracker de chaque torrent ; il est rapproché du domaine du site.
     Quand le tracker annonce sur un autre domaine, on le rattache à la main (réglage du site « trk »). */
  ML_SBLOCKS.push(["linked", "Torrents liés", 12]);
  ML_TR_DEF.trk = "";   // domaine du tracker choisi à la main (vide : domaine du site)
  function mlBase(h){ h = String(h || "").toLowerCase().replace(/^www\./, ""); var p = h.split("."); return p.length > 2 ? p.slice(-2).join(".") : h; }
  function mlSiteHost(r){ try{ return new URL(r.site && r.site.url ? r.site.url : "https://x.invalid").hostname.replace(/^www\./, ""); }catch(e){ return ""; } }
  function mlTrackersOf(r){
    var trk = (mlT.data && mlT.data.trackers) || {}, fixed = mlTr(r.name).trk;
    if(fixed) return Object.keys(trk).filter(function(d){ return d===fixed; });
    var h = mlSiteHost(r), b = mlBase(h); if(!h) return [];
    return Object.keys(trk).filter(function(d){ return d===h || mlBase(d)===b; });
  }
  function mlLinkedBlock(r){
    if(!mlTcAny()) return null;
    mlTLoad(false);
    if(!mlT.data) return '<section class="ml-card" aria-label="Torrents liés"><h2 class="ml-h3">Torrents liés</h2><span class="ml-lab">'+(mlT.err ? "Lecture impossible : "+mlEsc(mlT.err) : "Lecture des torrents…")+'</span></section>';
    var trk = mlT.data.trackers || {}, doms = mlTrackersOf(r), fixed = mlTr(r.name).trk;
    var agg = {n:0, ut:0, sz:0, seed:0, down:0, up:0}, top = [];
    doms.forEach(function(d){ var a = trk[d]; ["n","ut","sz","seed","down","up"].forEach(function(k){ agg[k] += a[k] || 0; }); top = top.concat(a.top || []); });
    top.sort(function(a, b){ return b.ut - a.ut; });
    var claimed = {}; mlAllRows().forEach(function(x){ if(x.name!==r.name) mlTrackersOf(x).forEach(function(d){ claimed[d] = 1; }); });
    var free = Object.keys(trk).filter(function(d){ return !claimed[d]; }).sort();
    var pick = '<div class="ml-lkfix"><label class="ml-lab" for="ml-lktrk">Tracker de ce site dans le client torrent</label><select class="ml-inp" id="ml-lktrk" data-n="'+mlEsc(r.name)+'"><option value="">'+(fixed ? "automatique (domaine du site)" : "automatique : "+mlEsc(mlSiteHost(r) || "—"))+'</option>'
      + free.map(function(d){ return '<option value="'+mlEsc(d)+'"'+(d===fixed ? " selected" : "")+'>'+mlEsc(d)+' ('+trk[d].n+')</option>'; }).join("")+'</select></div>';
    var H = '<section class="ml-card" aria-label="Torrents liés"><div class="ml-cap"><h2 class="ml-h3">Torrents liés</h2><span class="ml-lab">'+(doms.length ? mlEsc(doms.join(", ")) : "")+'</span></div>';
    if(!doms.length) return H + '<span class="ml-lab" style="line-height:1.5">Aucun torrent du client n\'annonce sur le domaine de ce site. Si son tracker utilise un autre domaine, choisis-le :</span>'+pick+'</section>';
    H += '<div class="ml-lktiles"><div><span class="ml-lab">Torrents</span><b class="ml-num">'+agg.n+'</b><span class="ml-lab">'+agg.seed+' en seed'+(agg.down ? " · "+agg.down+" en cours" : "")+'</span></div>'
      + '<div><span class="ml-lab">Envoyé par ces torrents</span><b class="ml-num">'+mlVol(agg.ut)+'</b><span class="ml-lab">selon le client torrent</span></div>'
      + '<div><span class="ml-lab">Taille totale</span><b class="ml-num">'+mlVol(agg.sz)+'</b><span class="ml-lab">'+(agg.up ? "↑ "+mlVol(agg.up)+"/s en ce moment" : "aucun envoi en ce moment")+'</span></div></div>'
      + '<div class="ml-lklist">'+top.slice(0, 8).map(function(t){ return '<div class="ml-tcrow"><span class="ml-tcn" title="'+mlEsc(t.n)+'">'+mlEsc(t.n)+'</span><span class="ml-num" style="font-weight:600">'+mlVol(t.ut)+'</span><span class="ml-lab ml-num">ratio '+mlFr(t.ra, 2)+(t.st==="down" ? " · "+mlFr(t.pct, 0)+" %" : "")+'</span></div>'; }).join("")+'</div>'
      + (agg.n > 8 ? '<span class="ml-lab ml-note">Les 8 qui ont le plus envoyé, sur '+agg.n+'.</span>' : "");
    return H + '<details class="ml-adv"><summary>Rattachement au tracker</summary>'+pick+'</details></section>';
  }
  
  mlSiteRender_suite.push(function(res){ 
    var name = mlSitePg.getAttribute("data-name"), grid = mlSitePg.querySelector(".ml-grid"); if(!name || !grid) return res;
    var r = mlAllRows().filter(function(x){ return x.name===name; })[0], sh = mlSheet(name), bl = sh.blocks, i = -1;
    bl.forEach(function(b, j){ if(b.k==="linked") i = j; });
    if(!r || i < 0 || !bl[i].on) return res;
    var html = mlLinkedBlock(r); if(!html) return res;
    var cell = el('<div class="ml-hb" data-k="linked" style="--span:12"></div>'); cell.innerHTML = html;
    var next = null; for(var j = i + 1; j < bl.length && !next; j++) next = grid.querySelector('.ml-hb[data-k="'+bl[j].k+'"]');
    var empty = grid.querySelector(".ml-hb:not([data-k])"); if(empty) empty.remove();
    grid.insertBefore(cell, next);
    return res;
  });
  mlSitePg.addEventListener("change", function(e){ if(e.target.id==="ml-lktrk"){ mlTrSet(e.target.getAttribute("data-n"), "trk", e.target.value); mlSiteRender(); } });
  // la page du site se redessine quand la liste des torrents arrive
  setInterval(function(){ if(mlPage()==="site" && mlT.data && mlSitePg.getAttribute("data-tat")!==String(mlT.at)){ mlSitePg.setAttribute("data-tat", String(mlT.at)); mlSiteRender(); } }, 1500);

  // feuilles de style réunies (8), dans leur ordre d'origine : la cascade ne change pas
  var mlCss3 = document.createElement("style"); mlCss3.id = "ml-css-3";
  mlCss3.textContent = [
    /* mlCfgPgStyle */ `
  html.ml .cfg-page{position:static;inset:auto;z-index:auto;overflow:visible;background:transparent;color:inherit}
  html.ml .cfg-shell{display:block;min-height:0}
  html.ml .cfg-side{display:none}
  html.ml .cfg-main{padding:0}
  .ml-cfgnav{display:flex;flex-direction:column;gap:20px;margin:0 0 24px}
  .ml-gtabs{display:flex;gap:8px;flex-wrap:wrap}
  .ml-gtab{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--m-line);border-radius:8px;background:var(--m-panel);color:var(--m-fg);font-size:15px;font-weight:500;cursor:pointer}
  .ml-gtab:hover{border-color:var(--m-accent)}
  .ml-gtab[aria-current=page]{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent);font-weight:600}
  .ml-gicon,.ml-hubi{font-family:'DejaVu Sans','Noto Sans Symbols 2','Noto Sans Symbols','Segoe UI Symbol','Apple Symbols',sans-serif;font-variant-emoji:text}
  .ml-gicon{font-size:17px;line-height:1}
  .ml-gicon svg{width:18px;height:18px;display:block}
  .ml-hubi svg{width:26px;height:26px;display:block}
  .ml-subtabs{display:flex;gap:8px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid var(--m-line)}
  .ml-subtabs[hidden]{display:none}
  html.ml .ml-subtabs .cfg-tab{min-height:44px;padding:0 16px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;font-size:15px;font-weight:500;color:var(--m-muted);text-align:center;width:auto}
  html.ml .ml-subtabs .cfg-tab:not(.active):hover{color:var(--m-fg);background:transparent;border-color:transparent}
  html.ml .ml-subtabs .cfg-tab.active,html.ml .ml-subtabs .cfg-tab.active:hover{color:var(--m-fg);background:transparent;border-bottom:2px solid var(--m-accent);font-weight:600}
  html.ml .cfg-sec h2{margin:0 0 16px}
  .ml-hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
  .ml-hubt{text-align:left;align-items:stretch;gap:12px;min-height:0}
  .ml-hubh{display:flex;align-items:center;gap:14px}
  .ml-hubi{width:48px;height:48px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;background:var(--m-accent);color:var(--m-onaccent);flex-shrink:0}
  .ml-hubl{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:20px}
  #ml-cfg.on{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}`,
    /* mlFidStyle */ `
  .ml-intro{display:block;margin:-8px 0 18px;line-height:1.5;max-width:860px}
  .ml-nmatrix{padding:0;gap:0;overflow:hidden;margin-bottom:16px}
  .ml-nhead{display:flex;flex-direction:column;gap:4px;padding:18px 22px;border-bottom:1px solid var(--m-line)}
  .ml-nmatrix > .ml-lab{padding:12px 22px}
  .ml-nrow{display:grid;grid-template-columns:minmax(240px,1fr) 90px 90px 90px 90px 100px;align-items:center;padding:2px 22px;min-height:52px;border-bottom:1px solid var(--m-line)}
  .ml-nrowh{min-height:44px;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--m-muted)}
  .ml-nrow:not(.ml-nrowh):hover{background:var(--m-hover)}
  .ml-ncol{display:flex;flex-direction:column;gap:2px}
  .ml-ncol .ml-lab{font-size:12px}
  .ml-sw:disabled{opacity:.35;cursor:not-allowed}
  html.ml .cfg-sec[data-sec="alertes"]>div.al-block.ml-chan{grid-column:auto;align-self:stretch}
  html.ml .cfg-sec[data-sec="alertes"]>div.al-block:not(.ml-chan){grid-column:1/-1}
  .ml-lrow2{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid var(--m-line)}
  .ml-lrow2:last-child{border-bottom:0}
  .ml-steps{display:flex;flex-direction:column;gap:2px}
  .ml-step2{min-width:44px;height:30px;border-radius:6px;border:1px solid var(--m-line);background:var(--m-panel);color:var(--m-fg);font-size:13px;font-weight:600;cursor:pointer;padding:0}
  .ml-step2:hover{border-color:var(--m-accent)} .ml-step2:disabled{opacity:.35;cursor:default}
  .ml-lcol{display:flex;flex-direction:column;gap:2px;flex:1;min-width:150px}
  .ml-seg{display:inline-flex;border:1px solid var(--m-line);border-radius:6px;overflow:hidden}
  .ml-seg button{border:0;min-width:58px;min-height:36px;font-size:13px;background:var(--m-panel);color:var(--m-fg);cursor:pointer}
  .ml-seg button[aria-pressed=true]{background:var(--m-accent);color:var(--m-onaccent)}
  .ml-seg button:disabled{opacity:.4;cursor:default}
  .ml-lines{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--m-line);border-radius:6px;padding-left:10px}
  .ml-lines .ml-step2{border:0;height:34px}
  .ml-sticky{position:sticky;top:16px}
  .ml-pvgrid{padding:10px;border:1px dashed var(--m-line);border-radius:8px;background:var(--m-bg);gap:8px}
  .ml-pv{border:1px solid var(--m-line);border-left:3px solid var(--m-accent);border-radius:4px;background:var(--m-panel);padding:6px 8px;font-size:11px;font-weight:600;line-height:1.3}
  .ml-appcard{display:flex;flex-direction:column;gap:14px}
  .ml-appcard .ml-setrow{align-items:flex-start;flex-direction:column;gap:6px}
  .ml-appcard .ml-setlab{min-width:0;font-weight:500;font-size:13px;color:var(--m-muted)}
  .ml-appcard .ml-setrow.ml-animrow{flex-direction:row;align-items:center;justify-content:space-between}
  .ml-appcard .av-field{margin:0}
  #se-accent{width:44px;height:44px;padding:2px;border-radius:8px}
  .ml-primary{background:var(--m-accent)!important;border-color:var(--m-accent)!important;color:var(--m-onaccent)!important}
  .ml-phrase2{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:20px;line-height:1.4}
  .ml-adv{border-top:1px solid var(--m-line);padding-top:12px}
  .ml-adv summary{cursor:pointer;font-size:14px;font-weight:600;min-height:32px;display:flex;align-items:center}
  .ml-advin{display:flex;flex-direction:column;gap:12px;padding-top:12px}
  .ml-codel{line-height:1.6;word-break:break-all}
  .ml-codel code{font-family:ui-monospace,monospace;background:var(--m-track);padding:2px 6px;border-radius:4px;color:var(--m-fg)}
  .ml-jcard{display:flex;flex-direction:column;gap:12px;background:transparent;border:0;padding:0}
  .ml-sbar{flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 18px;margin-bottom:16px}
  .ml-vsep{width:1px;height:24px;background:var(--m-line)}
  .ml-pagecol{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
  .ml-pagecol > span:first-child{min-width:0}
  @media (max-width:1100px){.ml-sticky{position:static}}`,
    /* mlFid2Style */ `
  .ml-fiche{display:flex;flex-direction:column;gap:16px;align-items:stretch}
  .ml-fiche .ml-ph{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}
  html.ml .cfg-sec .ml-wizin h1,html.ml .cfg-sec .ml-wizin h2{margin:0}
  html.ml .cfg-sec .ml-wizin h2.ml-h3{font-size:17px;font-weight:600}
  .ml-fhead{flex-direction:row;align-items:center;gap:18px;flex-wrap:wrap}
  .ml-fhc{flex-grow:1;display:flex;flex-direction:column;gap:6px;min-width:220px}
  .ml-fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:16px;align-items:start}
  .ml-span2{grid-column:span 2}
  .ml-blrow{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--m-line)}
  .ml-fiche .ml-chips .ml-chip svg{width:16px;height:16px}
  section[data-sec="ml-sites"].ml-wizon > :not(.ml-wiz){display:none!important}
  html.ml .ml-wiz{position:static;inset:auto;z-index:auto;overflow:visible;background:transparent}
  html.ml .ml-wizin{max-width:none;padding:0;gap:16px}
  .ml-wp{margin:0;line-height:1.6;max-width:860px;font-size:15px}
  .ml-wul{margin:0;padding-left:20px;line-height:1.7;font-size:15px}
  .ml-wsteps2{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
  .ml-wsteps2 li{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:1px solid var(--m-line);border-radius:8px}
  .ml-wsteps2 li > .ml-num{width:26px;height:26px;border-radius:6px;background:var(--m-accent-bg);color:var(--m-accent-ink);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px}
  .ml-wgrid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
  .ml-wf{display:flex;flex-direction:column;gap:4px}
  .ml-chip.ml-cta{min-height:48px;padding:0 22px}
  .ml-wact{flex-direction:row;flex-wrap:wrap;align-items:center;gap:12px}
  @media (max-width:760px){.ml-span2{grid-column:auto}}`,
    /* mlRecStyle */ `
  html.ml .ml-head{margin-bottom:0;box-sizing:content-box}
  .ml-subtabs[hidden]{display:none!important}
  html.ml section[data-sec="securite"] .av-btn.save,html.ml section[data-sec="securite"] #se-2fabtn{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  html.ml section[data-sec="securite"] .av-btn.save:hover{filter:brightness(1.08)}
  section[aria-label="Suivi et notes"] .ml-trow{border-bottom:1px solid var(--m-line)}`,
    /* mlActStyle */ `
  html.ml section[data-sec="alertes"] .al-block{border-radius:10px;padding:20px 22px}
  html.ml .ml-chan .ml-chanh{flex-direction:row-reverse;justify-content:space-between;gap:12px;cursor:pointer}
  html.ml .ml-chan .ml-chanh .ml-h3{font-size:17px}
  html.ml .ml-chanb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px;align-items:end;margin-top:14px!important}
  html.ml .ml-chanb > *{min-width:0;margin:0!important}
  html.ml .ml-chanb > p,html.ml .ml-chanb > div:has(> .av-btn){grid-column:1/-1}
  html.ml .ml-chanb > div:has(> .av-field){display:flex;gap:12px}
  html.ml .ml-chanb .av-field{margin:0}
  html.ml section[data-sec="alertes"] .av-field label{font-size:13px;color:var(--m-muted);margin:0 0 6px}
  html.ml section[data-sec="alertes"] .av-field input:not([type=checkbox]),html.ml section[data-sec="alertes"] .av-field select{min-height:42px;border-radius:8px;font-size:14px}
  html.ml section[data-sec="alertes"] .av-btn{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid var(--m-line);background:var(--m-panel);color:var(--m-fg);font:500 14px Inter,system-ui,sans-serif;cursor:pointer}
  html.ml section[data-sec="alertes"] .av-btn:hover{border-color:var(--m-accent)}
  html.ml section[data-sec="alertes"] .av-btn.save{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  html.ml section[data-sec="alertes"] .av-btn.save:hover{filter:brightness(1.08)}
  html.ml section[data-sec="alertes"] input[type=checkbox]{accent-color:var(--m-accent)}
  html.ml section[data-sec="alertes"] #al-statsna-fields{border-color:var(--m-line)!important;border-radius:8px!important}
  html.ml .ml-alltest{margin:0}
  html.ml .ml-tplb > div{display:flex;flex-direction:column;gap:2px}
  html.ml .ml-tplb > div label{font-size:13px!important;opacity:1!important;color:var(--m-muted);margin:10px 0 4px!important}
  html.ml .ml-tplb > .av-switch-row{margin:0;color:var(--m-fg)}
  html.ml .ml-tplb textarea{background:var(--m-bg)!important;color:var(--m-fg);border:1px solid var(--m-line)!important;border-radius:8px;padding:10px 12px;box-sizing:border-box;font:13px/1.5 ui-monospace,Menlo,Consolas,monospace!important}
  html.ml .ml-tplb textarea:focus{outline:none;border-color:var(--m-accent)!important}
  html.ml .ml-tplb .al-emobar,html.ml .ml-tplb .al-varbar{display:inline-flex;flex-wrap:wrap;gap:4px;vertical-align:middle}
  html.ml .ml-tplb .al-emobar button,html.ml .ml-tplb .al-varbar button{border:1px solid var(--m-line)!important;opacity:1!important;background:var(--m-panel)!important;color:var(--m-fg);border-radius:6px!important;min-height:30px;padding:0 8px!important;margin:0!important}
  html.ml .ml-tplb .al-emobar button:hover,html.ml .ml-tplb .al-varbar button:hover{border-color:var(--m-accent)!important}
  html.ml .ml-tplb pre{border:1px dashed var(--m-line)!important;opacity:1!important;background:var(--m-bg);color:var(--m-muted);padding:10px 12px!important}
  @media (max-width:900px){html.ml .ml-chanb{grid-template-columns:1fr}}`,
    /* mlPickStyle */ `
  .ml-pick{position:fixed;inset:0;z-index:9990;background:var(--m-bg);color:var(--m-fg)}
  .ml-pick[hidden]{display:none}
  .ml-pickin{height:100%;display:flex;flex-direction:column;box-sizing:border-box;padding:16px 24px;gap:12px}
  .ml-pickh{display:flex;align-items:center;gap:16px;justify-content:space-between}
  .ml-pickb{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:16px}
  .ml-pickv{position:relative;border:1px solid var(--m-line);border-radius:10px;overflow:hidden;background:#fff}
  .ml-pickv iframe{width:100%;height:100%;border:0;display:block;background:#fff}
  .ml-pickempty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:32px;text-align:center;background:var(--m-panel);color:var(--m-muted);line-height:1.6;font-size:15px}
  .ml-pickempty[hidden]{display:none}
  .ml-pickempty .bad{color:var(--m-bad)}
  .ml-picks{overflow:auto;display:flex;flex-direction:column;gap:12px}
  .ml-pkcard{gap:10px}
  .ml-pksel{border-color:var(--m-ok)}
  .ml-pkval{font:600 18px 'Space Grotesk',sans-serif}
  .ml-pkcust{display:flex;gap:8px}
  .ml-pkcust .ml-inp{flex:1;min-height:36px}
  .ml-pklist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
  .ml-pklist li{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--m-line)}
  .ml-pkk{font-weight:600;min-width:90px}
  .ml-pkr{flex:1;font-size:14px;color:var(--m-muted);overflow-wrap:anywhere}
  .ml-pkr.ok{color:var(--m-ok)} .ml-pkr.bad{color:var(--m-bad)}
  @media (max-width:900px){.ml-pickb{grid-template-columns:1fr;grid-template-rows:55vh auto}.ml-pickin{padding:10px;overflow:auto}}`,
    /* mlTcStyle */ `
  .ml-tcgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px}
  .ml-tcgrid .ml-inp{min-height:42px}
  .ml-tcn{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
  .ml-qmain .ml-tcn{display:block}
  .ml-tcrow{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px 14px;align-items:center;padding:8px 0;border-top:1px solid var(--m-line)}
  .ml-tcrow:first-child{border-top:0}
  @media (max-width:900px){.ml-tcgrid{grid-template-columns:1fr}.ml-tcrow{grid-template-columns:minmax(0,1fr) auto}}`,
    /* mlLkStyle */ `
  .ml-lktiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
  .ml-lktiles > div{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1px solid var(--m-line);border-radius:8px}
  .ml-lktiles b{font:700 22px 'Space Grotesk',sans-serif}
  .ml-lkfix{display:flex;flex-direction:column;gap:6px;max-width:460px;margin-top:8px}
  @media (max-width:900px){.ml-lktiles{grid-template-columns:1fr}}`
  ].join("\n");
  document.head.appendChild(mlCss3);

  /* ================= v181 : ACTIVER / DÉSACTIVER UN SITE D'UN CLIC =================
     Interrupteur « Collecte » dans le tableau Mes sites et dans l'en-tête de la fiche du site.
     Désactiver garde la configuration et l'historique : le site n'est simplement plus visité. */
  sov.addEventListener("click", function(e){
    var t = e.target.closest('button.ml-sw[data-x="col"]'); if(!t || !sov.contains(t) || t.disabled) return;
    e.stopImmediatePropagation(); e.preventDefault();
    var slug = t.getAttribute("data-slug"), nm = t.getAttribute("data-n"), on = t.getAttribute("aria-checked")==="true";
    t.disabled = true;
    mlSiteAct("/toggle", slug, on ? "Collecte de « "+nm+" » désactivée" : "Collecte de « "+nm+" » réactivée").then(function(){ t.disabled = false; });
  }, true);
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0], head = body.querySelector(".ml-fhead"); if(!r || !head) return;
    var ch = head.querySelector(':scope > button[data-y="page"]');
    var box = el('<div class="ml-fcol"><span class="ml-lab">Collecte</span><span class="ml-fcolv">'+mlSw(!r.off, 'data-x="col" data-slug="'+mlEsc(r.slug)+'" data-n="'+mlEsc(r.name)+'"', "Collecte de "+r.name)+'<b>'+(r.off ? "désactivée" : "active")+'</b></span></div>');
    head.insertBefore(box, ch);
  });
  var mlColStyle = document.createElement("style");
  mlColStyle.textContent = `.ml-fcol{display:flex;flex-direction:column;gap:4px;align-items:flex-start}.ml-fcolv{display:flex;align-items:center;gap:8px}`;
  document.head.appendChild(mlColStyle);

  /* ================= v182 : NOTIFICATIONS DU NAVIGATEUR QUI S'AFFICHENT VRAIMENT =================
     - Android / Chrome mobile refusent « new Notification() » : on passe par un service worker (/ml-sw.js),
       et seulement s'il est indisponible par l'ancienne méthode ;
     - elles suivent la cloche : chaque nouvel élément de la cloche (événements cochés « cloche » dans
       Notifications) donne une notification, une seule fois par navigateur ;
     - la carte dit précisément pourquoi rien ne s'affiche (HTTP, certificat, autorisation, mode économie). */
  var mlSwk = {reg:null, err:"", tried:false};
  function mlSwInit(){
    if(mlSwk.tried) return Promise.resolve(mlSwk.reg); mlSwk.tried = true;
    if(!("serviceWorker" in navigator)){ mlSwk.err = "service worker indisponible"; return Promise.resolve(null); }
    return navigator.serviceWorker.register("/ml-sw.js", {scope:"/"}).then(function(r){ mlSwk.reg = r; return r; })
      .catch(function(e){ mlSwk.err = String((e && e.message) || e).slice(0, 160); return null; });
  }
  function mlNotify(title, body, tag){
    if(!("Notification" in window) || Notification.permission!=="granted") return Promise.resolve(false);
    var opt = {body:body, tag:tag || "malinois", icon:"/malinois-icon-192.png", badge:"/malinois-icon.png", data:{url:location.origin+"/#/accueil"}, renotify:!!tag};
    return mlSwInit().then(function(r){
      if(r && r.showNotification) return r.showNotification(title, opt).then(function(){ return true; });
      throw new Error("sans service worker");
    }).catch(function(){ try{ new Notification(title, opt); return true; }catch(e){ mlSwk.err = mlSwk.err || String(e.message || e).slice(0, 160); return false; } });
  }
  function mlBrWhy(){
    if(!("Notification" in window)) return "Ce navigateur ne gère pas les notifications.";
    if(!window.isSecureContext) return "La page est en HTTP : les navigateurs n'autorisent les notifications qu'en HTTPS (Configuration → Sécurité → HTTPS).";
    if(Notification.permission==="denied") return "Bloquées pour ce site : autorise-les dans les réglages du navigateur (cadenas à gauche de l'adresse), puis recharge la page.";
    if(Notification.permission!=="granted") return "Pas encore autorisées : « Tester la notification » demande l'autorisation.";
    if(mlSwk.err && /SSL|certificate|security/i.test(mlSwk.err)) return "Le certificat HTTPS n'est pas reconnu par ce navigateur : sur téléphone, les notifications demandent un certificat valide (Let's Encrypt) ou le certificat local importé dans l'appareil.";
    return "";
  }
  function mlBrMsg(okText){
    var m = SQ("#al-br-msg"); if(!m) return; var why = mlBrWhy();
    m.style.color = why ? "var(--m-bad)" : "var(--m-ok)"; m.textContent = okText || why || "Autorisées sur ce navigateur. Elles suivent la cloche : les événements cochés « Cloche » dans le tableau ci-dessus.";
  }
  function brUpdateMsg(){ mlBrMsg(); }
  (function(){
    var b = SQ("#al-br-test"); if(!b) return; var nb = b.cloneNode(true); b.parentNode.replaceChild(nb, b);
    nb.addEventListener("click", function(){
      var go = function(){ mlNotify("Malinois", "Notification de test : elles fonctionnent sur ce navigateur ✓", "ml-test").then(function(ok){ mlBrMsg(ok ? "✓ Notification envoyée. Si rien n'apparaît, vérifie le mode « Ne pas déranger » et les réglages de notifications du système." : (mlBrWhy() || "Le navigateur a refusé l'affichage ("+(mlSwk.err || "raison inconnue")+").")); }); };
      if(!("Notification" in window)) return mlBrMsg();
      if(Notification.permission==="granted") return go();
      Notification.requestPermission().then(function(p){ if(p==="granted"){ brSave(true); var c = SQ("#al-br-on"); if(c) c.checked = true; go(); } else mlBrMsg(); });
    });
    var p = sov.querySelector("#al-br-on"), card = p && p.closest(".al-block"), hint = card && card.querySelector("p.av-hint");
    if(hint) hint.textContent = "Une notification système pour chaque nouvel élément de la cloche (site injoignable, échec, ratio, message privé, grade…), tant que Malinois est ouvert dans ce navigateur, même en arrière-plan. À autoriser sur chaque appareil.";
  })();
  // les anciennes règles (échec, stats N/A) sont remplacées par le suivi de la cloche
  function browserNotifyCheck(){}
  var ML_BRK = "malinois-br-vus";
  function mlBrCheck(){
    try{
      if(!alertsCfg || !alertsCfg.browser || !alertsCfg.browser.enabled) return;
      if(!("Notification" in window) || Notification.permission!=="granted" || !mlD.loaded) return;
      var D = mlBellData(), items = D.act.map(function(a){ return {k:a.key, n:a.name, t:a.text}; }).concat(D.feed.map(function(e){ return {k:e.key, n:e.name, t:e.text}; }));
      var seen = null; try{ seen = JSON.parse(localStorage.getItem(ML_BRK) || "null"); }catch(e){}
      var keys = items.map(function(x){ return x.k; });
      var uniq = function(a){ var o = {}, r = []; a.forEach(function(k){ if(!o[k]){ o[k] = 1; r.push(k); } }); return r; };
      if(!Array.isArray(seen)){ localStorage.setItem(ML_BRK, JSON.stringify(uniq(keys))); return; }   // premier passage : rien d'ancien n'est notifié
      var fresh = items.filter(function(x){ return seen.indexOf(x.k) < 0; });
      // v226 : on garde l'ensemble des éléments actuels de la cloche (avant : les 400 derniers vus, qui chassaient
      // des éléments encore présents : « N nouvelles alertes » toutes les 30 s au-delà de 400) ; une alerte qui
      // disparaît puis revient (nouvel échec) est de nouveau signalée
      try{ localStorage.setItem(ML_BRK, JSON.stringify(uniq(keys))); }catch(e){}
      if(!fresh.length) return;
      if(fresh.length <= 3) fresh.forEach(function(x){ mlNotify("Malinois — "+(x.n || ""), x.t || "", x.k); });
      else mlNotify("Malinois — "+fresh.length+" nouvelles alertes", fresh.slice(0, 4).map(function(x){ return (x.n ? x.n+" : " : "")+x.t; }).join("\n")+(fresh.length > 4 ? "\n…" : ""), "ml-lot");
    }catch(e){}
  }
  mlDataHooks.push(function(){ setTimeout(mlBrCheck, 400); });
  if("Notification" in window && Notification.permission==="granted") mlSwInit();
  
  mlCfgRender_suite.push(function(_r){  if(mlCfgTab()==="alertes") mlBrMsg(); });

  /* ================= v184 : DISPOSITION LIBRE (ACCUEIL ET STATISTIQUES), ACTIVABLE DANS LES RÉGLAGES =================
     Un même mécanisme pour les deux pages. Il agit sur les blocs déjà affichés (.ml-hb[data-k]) : place sur une
     grille de 12 colonnes (x, y), largeur, hauteur en rangées de 86 px. Hauteur par défaut = celle du contenu
     (mesurée) ; une hauteur choisie à la main est gardée. « Disposer » : glisser, coin pour redimensionner,
     flèches / Maj + flèches, trous hachurés, « Combler les trous ». Désactivable : Mon dashboard → Disposition. */
  var ML_ROW = 86, ML_GAP = 16;
  function mlFreeOn(){ return !(mlUi && mlUi.freeLayout===false); }
  var _mlLayout13 = mlLayout;
  mlLayout = function(){
    var out = _mlLayout13(), src = (mlUi && Array.isArray(mlUi.layout)) ? mlUi.layout : [];
    out.forEach(function(b){ var s = src.filter(function(x){ return x && x.k===b.k; })[0] || {};
      if(s.x!=null && s.y!=null){ b.x = Math.max(0, Math.min(11, +s.x || 0)); b.y = Math.max(0, +s.y || 0); }
      b.h = (s.h>=1 && s.h<=16) ? +s.h : null; });
    return out;
  };
  function mlOver(a, b){ return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; }
  function mlFit(placed, b){ b.w = Math.max(1, Math.min(12, Math.round(+b.w) || 4)); b.h = Math.max(1, Math.round(+b.h) || 1);   // v226 : une largeur illisible (réglage restauré) ne bloque plus la page
    for(var y = 0; y < 500; y++) for(var x = 0; x + b.w <= 12; x++){ var t = {x:x, y:y, w:b.w, h:b.h}; if(!placed.some(function(o){ return mlOver(t, o); })) return t; } return {x:0, y:500, w:b.w, h:b.h}; }
  function mlGravity(list){ list.slice().sort(function(a, b){ return a.y - b.y || a.x - b.x; }).forEach(function(b){ while(b.y > 0){ b.y--; if(list.some(function(o){ return o!==b && mlOver(b, o); })){ b.y++; break; } } }); }
  function mlPush(list, m){ var q = [m], n = 0; while(q.length && n++ < 500){ var a = q.shift(); list.forEach(function(o){ if(o!==a && mlOver(a, o)){ o.y = a.y + a.h; q.push(o); } }); } }
  function mlDense(list){
    var placed = []; list.slice().sort(function(a, b){ return a.y - b.y || a.x - b.x; }).forEach(function(b){ var t = mlFit(placed, b); b.x = t.x; b.y = t.y; placed.push(b); });
    list.forEach(function(b){ while(b.x + b.w < 12){ var t = {x:b.x + b.w, y:b.y, w:1, h:b.h}; if(list.some(function(o){ return o!==b && mlOver(t, o); })) break; b.w++; } });
  }
  var mlFreeAct = null;   // instance en cours d'édition
  var mlEdTools = el('<div class="ml-edbar" hidden role="toolbar" aria-label="Disposition"><b id="ml-edt">Disposition</b><span class="ml-lab" id="ml-edinfo"></span><span style="flex-grow:1"></span>'
    + '<button class="ml-chip ml-sm" type="button" data-ed="pack">Combler les trous</button><button class="ml-chip ml-sm" type="button" data-ed="auto">Places automatiques</button><button class="ml-chip ml-sm" type="button" data-ed="cancel">Annuler</button><button class="ml-chip ml-sm on" type="button" data-ed="done">Enregistrer</button></div>');
  document.body.appendChild(mlEdTools);
  var mlFreeAll = [];
  mlRouteHooks.push(function(){ setTimeout(function(){ mlFreeAll.forEach(function(F){ var g = F.grid(); if(F.stale && g && g.offsetParent) F.apply(); }); }, 0); });
  window.addEventListener("resize", function(){ clearTimeout(mlFreeAll.t); mlFreeAll.t = setTimeout(function(){ mlFreeAll.forEach(function(F){ var g = F.grid(); if(!F.ed && g && g.offsetParent) F.apply(); }); }, 250); });
  /* v219 : un bloc dont on a réglé la hauteur à la main n'affiche que les lignes qui tiennent, puis « … et N autres » */
  var ML_FITROW = ".ml-brow,.ml-tcrow,.ml-qrow,.ml-grkr";
  function mlFitReset(g){ g.querySelectorAll(".ml-fitoff").forEach(function(r){ r.classList.remove("ml-fitoff"); }); g.querySelectorAll(".ml-fitmore").forEach(function(n){ n.remove(); }); }
  function mlFitRows(g, list){
    mlFitReset(g); if(!list) return; var hand = {}; list.forEach(function(b){ if(b.hand) hand[b.k] = 1; });
    g.querySelectorAll(":scope > .ml-free[data-k]").forEach(function(cell){
      if(!hand[cell.getAttribute("data-k")]) return;
      var card = cell.firstElementChild; if(!card || card.scrollHeight <= card.clientHeight + 2) return;
      var rows = Array.prototype.slice.call(card.querySelectorAll(ML_FITROW)).filter(function(r){ return r.offsetParent; }); if(rows.length < 2) return;
      var note = el('<span class="ml-lab ml-fitmore"></span>'), last = rows[rows.length - 1]; last.parentNode.insertBefore(note, last.nextSibling);
      var hidden = 0;
      while(card.scrollHeight > card.clientHeight + 2 && hidden < rows.length - 1){ rows[rows.length - 1 - hidden].classList.add("ml-fitoff"); hidden++; note.textContent = "… et "+hidden+" autre"+(hidden>1?"s":""); }
      if(!hidden) note.remove();
    });
  }
  function MLFree(o){
    var F = {ed:null, o:o}; mlFreeAll.push(F);
    F.grid = function(){ return o.grid(); };
    F.blocks = function(){ var g = F.grid(); return g ? Array.prototype.slice.call(g.querySelectorAll(":scope > .ml-hb[data-k]")) : []; };
    F.measure = function(){   // hauteur naturelle de chaque bloc, à sa largeur
      var g = F.grid(), out = {}; if(!g) return out;
      mlFitReset(g);
      g.classList.remove("ml-freegrid"); var bl = F.blocks(), sv = o.saved();
      bl.forEach(function(e){ var k = e.getAttribute("data-k"), s = sv[k] || {}, w = Math.max(o.minW || 3, Math.min(12, s.w || o.defW(k, e))); e.classList.remove("ml-free"); e.style.gridColumn = "span "+w; e.style.gridRow = ""; });
      bl.forEach(function(e){ var c = e.firstElementChild, h = c ? c.getBoundingClientRect().height : 120; out[e.getAttribute("data-k")] = Math.max(1, Math.min(16, Math.ceil((h + ML_GAP) / (ML_ROW + ML_GAP) - 0.01))); });
      return out;
    };
    F.places = function(fresh){
      var sv = fresh ? {} : o.saved(), mh = F.measure(), placed = [];
      var list = F.blocks().map(function(e){ var k = e.getAttribute("data-k"), s = sv[k] || {};
        return {k:k, w:Math.max(o.minW || 3, Math.min(12, s.w || o.defW(k, e))), h:s.h || mh[k] || 3, x:s.x, y:s.y, hand:!!s.h}; });
      list.filter(function(b){ return b.x!=null; }).sort(function(a, b){ return a.y - b.y || a.x - b.x; }).forEach(function(b){ b.x = Math.min(b.x, 12 - b.w); var guard = 0; while(placed.some(function(p){ return mlOver(b, p); }) && guard++ < 200){ b.y = Math.max.apply(null, placed.filter(function(p){ return mlOver(b, p); }).map(function(p){ return p.y + p.h; })); }   // v218 : on garde la place choisie (un bloc qui a grandi repousse vers le bas, rien ne saute ailleurs)
        placed.push(b); });
      list.filter(function(b){ return b.x==null; }).forEach(function(b){ var t = mlFit(placed, b); b.x = t.x; b.y = t.y; placed.push(b); });
      mlGravity(list);   // v220 : les blocs remontent seuls, comme avant la v218
      return list;
    };
    F.apply = function(){
      var g = F.grid(); if(!g) return;
      if(!g.offsetParent && mlFreeOn()){ F.stale = true; return; }   // v202 : page cachée = hauteurs nulles ; on placera en revenant
      F.stale = false;
      g.querySelectorAll(".ml-hole,.ml-edh,.ml-edsz").forEach(function(x){ x.remove(); });
      if(o.btn) o.btn.hidden = !mlFreeOn() || !!F.ed;
      if(!mlFreeOn()){ F.ed = null; g.classList.remove("ml-freegrid", "ml-editing"); F.blocks().forEach(function(e){ e.classList.remove("ml-free", "sel"); e.style.gridColumn = ""; e.style.gridRow = ""; }); mlEdBar(); return; }
      var list = F.ed ? F.ed.list : F.places(), map = {}; list.forEach(function(b){ map[b.k] = b; });
      g.classList.add("ml-freegrid"); g.classList.toggle("ml-editing", !!F.ed);
      var bl = F.blocks();
      bl.forEach(function(e){ var k = e.getAttribute("data-k"), b = map[k]; if(!b) return;
        e.classList.add("ml-free"); e.style.setProperty("--span", b.w); e.style.gridColumn = (b.x+1)+" / span "+b.w; e.style.gridRow = (b.y+1)+" / span "+b.h;
        e.classList.toggle("sel", !!(F.ed && F.ed.sel===k));
        if(F.ed){ e.tabIndex = 0; e.setAttribute("aria-label", (o.label(k) || k)+" : "+b.w+" colonnes, "+b.h+" rangées");
          e.insertAdjacentHTML("beforeend", '<span class="ml-edh" aria-hidden="true">⠿ '+b.w+' × '+b.h+'</span><span class="ml-edsz" data-sz="1" title="Redimensionner"></span>'); }
        else { e.removeAttribute("tabindex"); e.removeAttribute("aria-label"); } });
      bl.sort(function(a, c){ var A = map[a.getAttribute("data-k")] || {y:0, x:0}, C = map[c.getAttribute("data-k")] || {y:0, x:0}; return A.y - C.y || A.x - C.x; }).forEach(function(e){ g.appendChild(e); });   // ordre de lecture
      if(F.ed){ var occ = {}, low = {}, R = 1, nh = 0, H = "";
        list.forEach(function(b){ for(var y = b.y; y < b.y + b.h; y++) for(var x = b.x; x < b.x + b.w; x++) occ[x+","+y] = 1; for(var x2 = b.x; x2 < b.x + b.w; x2++) low[x2] = Math.max(low[x2] || 0, b.y + b.h); R = Math.max(R, b.y + b.h); });
        for(var y = 0; y < R; y++) for(var x = 0; x < 12; x++) if(!occ[x+","+y] && y < (low[x] || 0)){ nh++; H += '<div class="ml-hole" style="grid-column:'+(x+1)+'/span 1;grid-row:'+(y+1)+'/span 1"></div>'; }
        g.insertAdjacentHTML("afterbegin", H); F.ed.holes = nh; }
      mlEdBar();
      mlFitRows(g, list);
    };
    F.start = function(){ if(mlFreeAct && mlFreeAct!==F) mlFreeAct.ed = null; mlFreeAct = F; F.ed = {list:F.places(), sel:null, holes:0}; F.apply(); };
    F.stop = function(save){
      if(!F.ed) return; var list = F.ed.list; F.ed = null; if(mlFreeAct===F) mlFreeAct = null;
      if(save){ o.save(list); mlSave(); mlToast("Disposition enregistrée"); }
      o.rerender();
    };
    return F;
  }
  var mlEdBar_suite = [];   // compléments, dans l'ordre (repli des enveloppes)
  function mlEdBar(){ var r = mlEdBar_base.apply(this, arguments), a = [r].concat(Array.prototype.slice.call(arguments)), self = this;
    mlEdBar_suite.forEach(function(h){ try{ h.apply(self, a); }catch(e){ try{ console.error("Malinois : mlEdBar", e); }catch(x){} } }); return r; }
  function mlEdBar_base(){
    var F = mlFreeAct, on = !!(F && F.ed);
    mlEdTools.hidden = !on; document.body.classList.toggle("ml-edmode", on);
    if(on){ mlEdTools.querySelector("#ml-edt").textContent = "Disposition : "+F.o.title;
      mlEdTools.querySelector("#ml-edinfo").textContent = "Glisse un bloc, tire son coin pour le redimensionner (flèches et Maj + flèches au clavier). "+(F.ed.holes ? F.ed.holes+" case"+(F.ed.holes>1?"s":"")+" vide"+(F.ed.holes>1?"s":"")+"." : "Aucun espace vide."); }
  }
  mlEdTools.addEventListener("click", function(e){ var t = e.target.closest("[data-ed]"), F = mlFreeAct; if(!t || !F || !F.ed) return; var a = t.getAttribute("data-ed");
    if(a==="pack"){ mlDense(F.ed.list); return F.apply(); }
    if(a==="auto"){ F.ed.list = F.places(true); return F.apply(); }
    if(a==="cancel") return F.stop(false);
    if(a==="done") return F.stop(true); });
  // glisser, redimensionner, clavier (communs aux deux pages)
  var mlDrag = null;
  function mlCell(g, ev){ var r = g.getBoundingClientRect(), cw = (r.width + ML_GAP) / 12; return {x:Math.floor((ev.clientX - r.left) / cw), y:Math.floor((ev.clientY - r.top) / (ML_ROW + ML_GAP))}; }
  document.addEventListener("pointerdown", function(ev){
    var F = mlFreeAct; if(!F || !F.ed || ev.button > 0) return; var g = F.grid(); if(!g || !g.contains(ev.target)) return;
    var blk = ev.target.closest(".ml-free"); if(!blk) return;
    var k = blk.getAttribute("data-k"), b = F.ed.list.filter(function(x){ return x.k===k; })[0]; if(!b) return;
    var c = mlCell(g, ev); F.ed.sel = k;
    mlDrag = {k:k, mode:ev.target.closest("[data-sz]") ? "size" : "move", dx:c.x - b.x, dy:c.y - b.y, orig:JSON.parse(JSON.stringify(F.ed.list))};
    ev.preventDefault();
  });
  document.addEventListener("pointermove", function(ev){
    var F = mlFreeAct; if(!mlDrag || !F || !F.ed) return; var c = mlCell(F.grid(), ev);
    F.ed.list = JSON.parse(JSON.stringify(mlDrag.orig)); var b = F.ed.list.filter(function(x){ return x.k===mlDrag.k; })[0];
    if(mlDrag.mode==="move"){ b.x = Math.max(0, Math.min(12 - b.w, c.x - mlDrag.dx)); b.y = Math.max(0, c.y - mlDrag.dy); }
    else { b.w = Math.max(F.o.minW || 3, Math.min(12 - b.x, c.x - b.x + 1)); b.h = Math.max(1, Math.min(16, c.y - b.y + 1)); b.hand = true; }
    mlPush(F.ed.list, b); F.apply();
  });
  document.addEventListener("pointerup", function(){ var F = mlFreeAct; if(!mlDrag || !F || !F.ed){ mlDrag = null; return; } var k = mlDrag.k; mlDrag = null; mlGravity(F.ed.list); F.apply();
    var e = F.grid().querySelector('.ml-free[data-k="'+k+'"]'); if(e) e.focus({preventScroll:true}); });
  document.addEventListener("click", function(ev){ var F = mlFreeAct; if(!F || !F.ed) return; var g = F.grid(); if(g && g.contains(ev.target)){ ev.preventDefault(); ev.stopPropagation(); } }, true);
  document.addEventListener("keydown", function(ev){
    var F = mlFreeAct; if(!F || !F.ed) return;
    if(ev.key==="Escape" && !mlDrag){ ev.stopPropagation(); return F.stop(false); }
    var g = F.grid(), blk = ev.target.closest && ev.target.closest(".ml-free"); if(!g || !blk || !g.contains(blk)) return;
    var d = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[ev.key]; if(!d) return;
    ev.preventDefault(); var k = blk.getAttribute("data-k"), b = F.ed.list.filter(function(x){ return x.k===k; })[0]; F.ed.sel = k;
    if(ev.shiftKey){ b.w = Math.max(F.o.minW || 3, Math.min(12 - b.x, b.w + d[0])); b.h = Math.max(1, Math.min(16, b.h + d[1])); b.hand = true; } else { b.x = Math.max(0, Math.min(12 - b.w, b.x + d[0])); b.y = Math.max(0, b.y + d[1]); }
    mlPush(F.ed.list, b); mlGravity(F.ed.list); F.apply(); var e = g.querySelector('.ml-free[data-k="'+k+'"]'); if(e) e.focus({preventScroll:true});
  }, true);
  function mlDispBtn(){ return el('<button class="ml-chip ml-sm ml-dispbtn" type="button"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/></svg>Disposer</button>'); }

  // ---------- Accueil ----------
  var mlHomeBtn = mlDispBtn(); mlHomeBtn.id = "ml-disposer";
  (function(){ var ph = mlHome.querySelector(".ml-ph"); if(ph) ph.appendChild(mlHomeBtn); })();
  var mlFreeHome = MLFree({title:"accueil", packKey:function(){ return "accueil"; }, grid:function(){ return mlHome.querySelector("#ml-home-grid"); }, btn:mlHomeBtn,
    label:function(k){ return (ML_BLABEL[k] || k).replace(/ \(.*\)$/, ""); },
    saved:function(){ var o = {}; mlLayout().forEach(function(b){ o[b.k] = {x:b.x, y:b.y, w:b.span, h:b.h}; }); return o; },
    defW:function(k){ var b = mlLayout().filter(function(x){ return x.k===k; })[0]; return b ? b.span : 6; },
    save:function(list){ var lay = mlLayout(); list.forEach(function(p){ var b = lay.filter(function(x){ return x.k===p.k; })[0]; if(b){ b.x = p.x; b.y = p.y; b.span = p.w; b.h = p.hand ? p.h : null; } });
      mlUi.layout = lay.map(function(b){ var o = {k:b.k, on:b.on, span:b.span, rows:b.rows, lines:b.lines}; if(b.x!=null){ o.x = b.x; o.y = b.y; } if(b.h) o.h = b.h; return o; }); },
    reset:function(){ var lay = mlLayout(); mlUi.layout = lay.map(function(b){ return {k:b.k, on:b.on, span:b.span, rows:b.rows, lines:b.lines}; }); },
    rerender:function(){ mlHomeRender(); }});
  function mlHomeRender(){
    var grid = mlHome.querySelector("#ml-home-grid");
    if(!mlD.loaded){ grid.innerHTML = '<div class="ml-hb" style="--span:12"><div class="ml-card"><span class="ml-lab">Lecture des données…</span></div></div>'; return; }
    var rows = mlRows(), alerts = mlAlerts(rows), ctx = {rows:rows, alerts:alerts};
    if(mlUi && Array.isArray(mlUi.alertsHidden) && mlD.status && (mlD.status.sites||[]).length){
      var keys = alerts.map(function(a){ return a.key; }), kept = mlUi.alertsHidden.filter(function(k){ return keys.indexOf(k) >= 0; });
      if(kept.length !== mlUi.alertsHidden.length){ mlUi.alertsHidden = kept; mlSave(true); }
    }
    var html = "";
    mlLayout().forEach(function(b){ if(!b.on || !ML_BLOCK[b.k]) return; var inner = ML_BLOCK[b.k](Object.assign({}, ctx, {lines:b.lines})); if(!inner) return;
      html += '<div class="ml-hb" data-k="'+b.k+'" style="--span:'+b.span+';--rows:1">'+inner+'</div>'; });
    grid.classList.toggle("ml-still", mlAnimDone);
    grid.innerHTML = html || '<div class="ml-hb" style="--span:12"><div class="ml-card"><span class="ml-lab">Aucun bloc à afficher. Les blocs se règlent dans Configuration.</span></div></div>';
    var up = mlD.status && mlD.status.updated, n = rows.length;
    mlHome.querySelector("#ml-home-sub").textContent = (up ? "Dernière collecte : "+fmtDate(up)+" · " : "") + n+" site"+(n>1?"s":"")+" suivi"+(n>1?"s":"");
    var fills = grid.querySelectorAll(".ml-fill");
    function setW(){ fills.forEach(function(f){ f.style.width = f.getAttribute("data-w"); }); }
    if(mlAnimDone || !mlUi || !mlUi.anim) setW(); else requestAnimationFrame(function(){ requestAnimationFrame(setW); });
    mlAnimDone = true;
    mlFreeHome.apply();
  }
  mlHomeBtn.addEventListener("click", function(){ mlFreeHome.start(); });

  // ---------- Statistiques ----------
  var ML_STW = {kpis:12, evo:12, upBars:6, ratioBars:6, donut:4, gain:4, seed:4, ranks:12};
  var ML_STLAB = {kpis:"Indicateurs", evo:"Évolution", upBars:"Upload par site", ratioBars:"Ratio par site", donut:"Répartition de l'upload", gain:"Progression", seed:"Torrents en seed", ranks:"Grades et compteurs"};
  var mlStatBtn = mlDispBtn(); mlStatBtn.id = "ml-disposer-st";
  var mlFreeStats = MLFree({title:"statistiques", packKey:function(){ return "stats"; }, grid:function(){ return mlStatPg.querySelector(".ml-grid"); }, btn:mlStatBtn,
    label:function(k){ return ML_STLAB[k] || k; },
    saved:function(){ var o = {}; ((mlUi && Array.isArray(mlUi.statsLayout)) ? mlUi.statsLayout : []).forEach(function(b){ if(b && b.k) o[b.k] = {x:b.x, y:b.y, w:b.w, h:b.h}; }); return o; },
    defW:function(k){ return ML_STW[k] || 6; },
    save:function(list){ mlUi.statsLayout = list.map(function(b){ var o = {k:b.k, x:b.x, y:b.y, w:b.w}; if(b.hand) o.h = b.h; return o; }); },
    reset:function(){ mlUi.statsLayout = []; },
    rerender:function(){ mlStatRender(); }});
  
  mlStatRender_suite.push(function(r){ 
    var ph = mlStatPg.querySelector(".ml-ph"); if(ph && !ph.contains(mlStatBtn)) ph.appendChild(mlStatBtn);
    mlFreeStats.apply(); return r;
  });
  mlStatBtn.addEventListener("click", function(){ mlFreeStats.start(); });
  mlRouteHooks.push(function(p){ if(mlFreeAct && ((p!=="accueil" && mlFreeAct===mlFreeHome) || (p!=="statistiques" && mlFreeAct===mlFreeStats))){ mlFreeAct.ed = null; mlFreeAct = null; mlEdBar(); } });

  // ---------- Mon dashboard → Disposition : activer / désactiver, disposer, places automatiques ----------
  
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-free],[data-place]"); if(!t || !sov.contains(t)) return; e.stopImmediatePropagation();
    if(t.hasAttribute("data-free")){ mlUi.freeLayout = !mlFreeOn(); mlSave(); mlCfgRender(); mlHomeRender(); if(mlPage()==="statistiques") mlStatRender(); mlToast(mlFreeOn() ? "Disposition libre activée" : "Disposition libre désactivée"); return; }
    var w = t.getAttribute("data-place");
    if(w==="reset"){ mlFreeHome.o.reset(); mlFreeStats.o.reset(); mlSave(); mlApply(); mlToast("Places automatiques rétablies"); return; }
    mlGo(w); setTimeout(function(){ (w==="accueil" ? mlFreeHome : mlFreeStats).start(); }, 350); }, true);

  if(mlD.loaded) mlHomeRender();

  /* ================= v184 : BANDEAU D'ALERTES TOUJOURS MASQUABLE =================
     « Masquer » est proposé même sans alerte. Masqué, le bandeau reste caché tant qu'il n'y a rien de nouveau,
     et revient de lui-même dès qu'une alerte apparaît (une alerte déjà vue au moment du masquage ne le rouvre pas). */
  var _mlBlkAlerts = ML_BLOCK.alerts;
  ML_BLOCK.alerts = function(c){
    var hid = (mlUi && mlUi.alertsHidden) || [], shown = (c.alerts || []).filter(function(a){ return hid.indexOf(a.key) < 0; });
    if(!shown.length && mlUi && mlUi.alertsOff) return null;
    var h = _mlBlkAlerts(c); if(!h) return h;
    if(!shown.length) h = h.replace('<button class="ml-chip ml-sm" type="button" data-act="alertcfg">', '<button class="ml-chip ml-sm" type="button" data-act="hide" title="Le bandeau reviendra à la prochaine alerte">Masquer</button><button class="ml-chip ml-sm" type="button" data-act="alertcfg">');
    return h;
  };
  mlHome.addEventListener("click", function(e){ var t = e.target.closest('[data-act="hide"]'); if(t && mlUi) mlUi.alertsOff = true; }, true);   // avant l'ancien gestionnaire, qui enregistre
  sov.addEventListener("click", function(e){ var t = e.target.closest("[data-unhide]"); if(t && mlUi) mlUi.alertsOff = false; }, true);
  

  /* ================= v185 : ASSISTANT D'AJOUT EN DIDACTICIEL (démo validée le 23/11) =================
     Cinq étapes, chacune vérifiée sur le vrai site avant la suivante : 1. le site (une visite de l'accueil,
     sans connexion : domaine, HTTPS, anti-robot, page de connexion, plateforme) ; 2. la connexion (une seule
     tentative par « Tester ») ; 3. les statistiques (sélecteur sur la page relevée, préréglages vérifiés) et les
     signaux freeleech / invitations ; 4. les alertes ; 5. la création et la première collecte. */
  var ML_WSTEP = [["site","Le site","adresse vérifiée"],["conn","La connexion","une seule tentative"],["stats","Les statistiques","clic sur la page"],["alerts","Les alertes","seuils et signaux"],["create","La création","première collecte"]];
  function mlWStep(){ var s = W ? W.screen : "site"; return s==="test" ? 1 : Math.max(0, ML_WSTEP.map(function(x){ return x[0]; }).indexOf(s)); }
  function mlWRail(){
    var cur = mlWStep(), done = W.done || {};
    return '<nav class="ml-wzrail" aria-label="Étapes de l\'ajout">'+ML_WSTEP.map(function(s, i){ var c = i===cur ? "cur" : (done[s[0]] ? "done" : "");
        return '<div class="ml-wzst '+c+'"'+(i===cur ? ' aria-current="step"' : "")+'><span class="ml-wzn">'+(done[s[0]] && i!==cur ? "✓" : i+1)+'</span><span><b>'+s[1]+'</b><small>'+(done[s[0]] ? "validé" : s[2])+'</small></span></div>'; }).join("")
      + '<div class="ml-wzsave">'+(W.added ? "Site créé et enregistré. Il est relevé à chaque collecte." : staged ? "Session de test gardée sur le serveur pendant l\'ajout. Fermer l\'assistant l\'annule." : "Rien n\'est encore enregistré.")+'</div></nav>';
  }
  function mlWChecks(list){ return '<ul class="ml-wzchk">'+list.map(function(c){ var cl = c.run ? "run" : (c.ok===false ? "ko" : (c.warn ? "warn" : (c.ok ? "ok" : "wait")));
      return '<li class="'+cl+'"><span class="ml-wzi" aria-hidden="true">'+(cl==="ok" ? "✓" : cl==="ko" ? "✕" : cl==="warn" ? "!" : cl==="run" ? "…" : "·")+'</span><span>'+mlEsc(c.label)+'</span><small>'+mlEsc(c.detail || "")+'</small></li>'; }).join("")+'</ul>'; }
  var ML_PROBE_LAB = {"Le nom de domaine repond":"Le nom de domaine répond", "HTTPS valide":"HTTPS valide", "Protection anti-robot":"Protection anti-robot", "Page de connexion":"Page de connexion", "Plateforme":"Plateforme", "Le site repond":"Le site répond"};
  function mlWProbe(then){
    var dom = W.domain, my = W; W.probe = {dom:dom, busy:true, checks:[{label:"Le nom de domaine répond", run:true}, {label:"HTTPS valide"}, {label:"Protection anti-robot"}, {label:"Page de connexion"}, {label:"Plateforme"}]}; mlWizRender();
    post("/probe", {url:dom}, 30000).then(function(j){
      if(W!==my) return;
      if(!j || !j.ok && !j.checks){ W.probe = {dom:dom, busy:false, err:(j && j.error) || "vérification impossible", checks:[]}; return mlWizRender(); }
      var cs = (j.checks || []).map(function(c){ return {label:ML_PROBE_LAB[c.label] || c.label, ok:c.ok, warn:c.warn, detail:String(c.detail || "").replace(/a preciser/, "à préciser").replace(/trouve /, "trouvé ").replace(/conseillee/, "conseillée").replace(/defi/g, "défi").replace(/cachee derriere/, "cachée derrière").replace(/non reconnue/, "non reconnue").replace(/detectee/, "détectée")}; });
      var k = 0; W.probe.checks = cs.map(function(c){ return {label:c.label}; });
      (function step(){ if(W!==my) return; if(k < cs.length){ W.probe.checks[k] = cs[k]; if(k+1 < cs.length) W.probe.checks[k+1] = {label:cs[k+1].label, run:true}; k++; mlWizRender(); return setTimeout(step, 260); }
        W.probe.busy = false; W.probe.ok = cs.every(function(c){ return c.ok!==false; }); W.probe.cf = !!j.cloudflare;
        if(W.probe.ok && j.cloudflare && !W.tracker && W.method==="user") W.method = "cookie";
        mlWizRender(); if(W.probe.ok && then) then(); })();
    }).catch(function(){ if(W!==my) return; W.probe = {dom:dom, busy:false, err:"service injoignable", checks:[]}; mlWizRender(); });
  }
  var _mlWizRender20 = mlWizRender;
  mlWizRender = function(){
    if(!W) return;
    W.done = W.done || {};
    var box = mlWiz.querySelector(".ml-wizin"), s = W.screen;
    if(s==="site" || s==="conn" || s==="test"){
      _mlWizRender20();
      var inner = box.innerHTML;
      box.innerHTML = '<div class="ml-wzlay">'+mlWRail()+'<div class="ml-wzmain">'+inner+'</div></div>';
      var main = box.querySelector(".ml-wzmain");
      if(s==="site"){
        var pr = W.probe && W.probe.dom===W.domain ? W.probe : null, card = main.querySelectorAll("section.ml-card")[1];
        var html = '<div class="ml-wzprobe">'+(pr ? mlWChecks(pr.checks) + (pr.err ? '<span class="ml-wnote bad">'+mlEsc(pr.err)+'</span>' : (!pr.busy && pr.ok===false ? '<span class="ml-wnote bad">Le site ne répond pas correctement : corrige l\'adresse, ou réessaie plus tard.</span>' : (!pr.busy && pr.ok ? '<span class="ml-wnote ok">Site joignable'+(W.tracker ? " et reconnu : connexion et statistiques préréglées." : " : Malinois s\'adapte, tu choisiras les statistiques à l\'étape 3.")+(pr.cf ? " Cloudflare présent : la connexion par cookies est choisie." : "")+'</span>' : ""))) : '<span class="ml-lab">« Continuer » vérifie d\'abord le site : une seule visite de sa page d\'accueil, sans connexion.</span>')+'</div>';
        if(pr && !pr.busy && !pr.ok) html += '<div class="ml-chips"><button class="ml-chip" type="button" data-w2="force">Continuer quand même</button><button class="ml-chip" type="button" data-w2="reprobe">Vérifier de nouveau</button><span class="ml-lab">La vérification est un conseil : la connexion, elle, sera testée à l\'étape suivante.</span></div>';
        if(card) card.insertAdjacentHTML("beforeend", html);
        var nx = main.querySelector('[data-w="next"]'); if(nx){ nx.textContent = pr && pr.ok ? "Continuer : la connexion" : (pr && pr.busy ? "Vérification…" : "Vérifier le site et continuer"); if(pr && pr.busy) nx.disabled = true; if(pr && !pr.busy && !pr.ok) nx.textContent = "Vérifier de nouveau et continuer"; }
      }
      if(s==="test" && !W.busy && W.ok===false && !W.added && !(W.tracker && W.tracker.au==="key")){   // v187 : en cas d'échec, proposer les cookies
        var ck = W.method==="cookie", act2 = main.querySelector("section.ml-wact");
        var help = '<section class="ml-card ml-ckhelp" style="gap:10px"><h2 class="ml-h3">'+(ck ? "Recoller des cookies récents" : "Essayer avec les cookies de ta session")+'</h2>'
          + '<p class="ml-wp" style="font-size:14px">'+(ck ? "Les cookies collés ont sans doute expiré, ou viennent d\'un autre navigateur. Reconnecte-toi au site, puis recopie-les :" : "Beaucoup de trackers (captcha, Cloudflare, 2FA par e-mail) refusent une connexion par formulaire venant d\'un serveur. Avec les cookies d\'une session ouverte dans ton navigateur, Malinois n\'a pas à se connecter :")+'</p>'
          + '<ol class="ml-wlist" style="font-size:14px;line-height:1.7"><li>Ouvre '+mlEsc(W.tracker ? W.tracker.d : W.domain)+' dans ton navigateur et connecte-toi.</li><li>Appuie sur <b>F12</b>, onglet <b>Réseau</b>, puis recharge la page (F5).</li><li>Clique la première requête (la page), cherche <b>Cookie</b> dans les en-têtes de la requête et copie toute la valeur.</li><li>Colle-la à l\'étape « La connexion ». Garde le User-Agent prérempli si tu as copié depuis ce navigateur.</li></ol>'
          + '<div class="ml-chips"><button class="ml-chip on ml-cta" type="button" data-w2="tocookie">'+(ck ? "Recoller les cookies" : "Passer aux cookies de session")+'</button></div></section>';
        if(act2) act2.insertAdjacentHTML("beforebegin", help);
      }
      if(s==="test" && W.ok && !W.added){
        var act = main.querySelector('section.ml-wact'); if(act) act.outerHTML = '<section class="ml-card ml-wact"><button class="ml-chip on ml-cta" type="button" data-w2="tostats">Continuer : les statistiques</button><button class="ml-chip" type="button" data-w="adv">Réglages avancés</button><span class="ml-lab" style="flex:1;min-width:220px;line-height:1.5">Connexion validée. Le site n\'est pas encore créé : tu choisis d\'abord ce que Malinois relève.</span></section>';
      }
      return;
    }
    var n = mlEsc(W.name.trim()), H = "";
    if(s==="stats"){
      var t = W.tracker, pre = t && (t.s || t.sj), keys = (W.rules ? Object.keys(W.rules) : []).filter(function(k){ return !/^sig_/.test(k); }), sig = W.rules ? Object.keys(W.rules).filter(function(k){ return /^sig_/.test(k); }) : [];
      H = '<div class="ml-chips"><button class="ml-chip" type="button" data-w2="back">‹ Retour</button><button class="ml-chip" type="button" data-w="close">Annuler</button></div>'
        + '<section class="ml-card" style="gap:12px"><h1 class="ml-h1" style="font-size:24px" id="ml-wiz-t">3. Les statistiques de '+n+'</h1>'
        + '<p class="ml-wp">'+(pre ? "Ce tracker est connu : ses statistiques sont préréglées. Vérifie-les sur ta page (une visite), ou complète-les." : "Malinois relève ta page de compte avec la session validée, puis tu cliques chaque valeur (upload, ratio…) et tu dis ce que c\'est. Tu peux aussi cliquer un bandeau freeleech ou d\'invitations : il deviendra un signal surveillé.")+'</p>'
        + '<div class="ml-chips"><button class="ml-chip on" type="button" data-w2="pick">'+(keys.length || pre ? "Vérifier ou modifier sur la page" : "Choisir les statistiques sur la page")+'</button></div>'
        + (keys.length ? '<div class="ml-read">'+keys.map(function(k){ return '<div><span class="ml-lab">'+mlEsc(k)+'</span><span style="color:var(--m-ok)">✓ retenue</span></div>'; }).join("")+'</div>' : (pre ? '<span class="ml-wnote ok">Préréglées : '+(t.s ? Object.keys(t.s).length+" valeurs" : "lues par l\'API du site")+'.</span>' : '<span class="ml-wnote">Aucune statistique choisie pour l\'instant.</span>'))
        + (sig.length ? '<span class="ml-wnote acc">Signaux repérés : '+sig.map(function(k){ return k==="sig_fl" ? "freeleech" : "invitations"; }).join(", ")+'</span>' : "")
        + '</section><section class="ml-card ml-wact"><button class="ml-chip on ml-cta" type="button" data-w2="toalerts">Continuer : les alertes</button>'
        + (!pre && !keys.length ? '<span class="ml-lab" style="flex:1;min-width:220px;line-height:1.5">Sans statistique, Malinois vérifie seulement que la connexion fonctionne.</span>' : "")+'</section>';
    } else if(s==="alerts"){
      var sg = W.rules ? Object.keys(W.rules).filter(function(k){ return /^sig_/.test(k); }) : [];
      var T = function(k, lab, sub){ return '<div class="ml-trow"><span><b>'+lab+'</b><span class="ml-lab">'+sub+'</span></span>'+mlSw(W[k]!==false, 'data-wa="'+k+'"', lab)+'</div>'; };
      H = '<div class="ml-chips"><button class="ml-chip" type="button" data-w2="back">‹ Retour</button><button class="ml-chip" type="button" data-w="close">Annuler</button></div>'
        + '<section class="ml-card" style="gap:10px"><h1 class="ml-h1" style="font-size:24px" id="ml-wiz-t">4. Les alertes de '+n+'</h1>'
        + '<div class="ml-trow"><span><b>Freeleech</b><span class="ml-lab">'+(sg.indexOf("sig_fl")>=0 ? "repéré sur la page : vérifié à chaque collecte" : "non repéré : clique le bandeau à l\'étape 3, sinon réglage à la main")+'</span></span><span class="ml-pill" style="'+(sg.indexOf("sig_fl")>=0 ? "background:var(--m-ok-bg);color:var(--m-ok)" : ML_PILL.neu)+'">'+(sg.indexOf("sig_fl")>=0 ? "automatique" : "à la main")+'</span></div>'
        + '<div class="ml-trow"><span><b>Invitations ouvertes</b><span class="ml-lab">'+(sg.indexOf("sig_invit")>=0 ? "repérées sur la page : vérifiées à chaque collecte" : "non repérées : clique le texte à l\'étape 3, sinon réglage à la main")+'</span></span><span class="ml-pill" style="'+(sg.indexOf("sig_invit")>=0 ? "background:var(--m-ok-bg);color:var(--m-ok)" : ML_PILL.neu)+'">'+(sg.indexOf("sig_invit")>=0 ? "automatique" : "à la main")+'</span></div>'
        + '<div class="ml-trow"><span><b>Ratio minimum</b><span class="ml-lab">Exigé par le site</span></span><span class="ml-step"><button class="ml-chip ml-xs" type="button" data-wm2="-0.5" aria-label="Baisser le ratio minimum">−</button><span class="ml-num">'+mlFr(W.min==null ? 1 : W.min, 1)+'</span><button class="ml-chip ml-xs" type="button" data-wm2="0.5" aria-label="Monter le ratio minimum">+</button></span></div>'
        + T("ra", "Alerte ratio sous le minimum", "Notification selon Configuration → Notifications") + T("da", "Alerte si le site ne répond pas", "Notification « Site injoignable »")
        + '<span class="ml-lab">Les messages privés sont relevés par la collecte, comme pour les autres sites.</span></section>'
        + '<section class="ml-card ml-wact"><button class="ml-chip on ml-cta" type="button" data-w2="tocreate">Continuer : la création</button></section>';
    } else if(s==="create"){
      var rows = [["Adresse", W.tracker ? W.tracker.d : W.domain], ["Connexion", W.method==="cookie" ? "cookies de session" : W.method==="key" ? "clé privée" : "identifiant et mot de passe"],
        ["Statistiques", W.rules ? Object.keys(W.rules).filter(function(k){ return !/^sig_/.test(k); }).join(", ") || "aucune" : (W.tracker && (W.tracker.s || W.tracker.sj) ? "préréglées" : "aucune")],
        ["Alertes", "ratio min "+mlFr(W.min==null ? 1 : W.min, 1)+(W.ra!==false ? ", alerte ratio" : "")+(W.da!==false ? ", alerte injoignable" : "")]];
      H = (!W.added && !W.busy ? '<div class="ml-chips"><button class="ml-chip" type="button" data-w2="back">‹ Retour</button><button class="ml-chip" type="button" data-w="close">Annuler</button></div>' : "")
        + '<section class="ml-card" style="gap:12px"><h1 class="ml-h1" style="font-size:24px" id="ml-wiz-t">5. La création de '+n+'</h1><div class="ml-read">'+rows.map(function(x){ return '<div><span class="ml-lab">'+x[0]+'</span><span>'+mlEsc(x[1])+'</span></div>'; }).join("")+'</div>'
        + (W.first ? mlWChecks(W.first) : "")
        + (W.err ? '<span class="ml-wnote bad">'+mlEsc(W.err)+'</span>' : "")
        + (W.added && W.firstDone ? (W.firstRow ? '<div class="ml-wzk">'+[["Upload", W.firstRow.up!=null ? mlVol(W.firstRow.up) : "—"], ["Download", W.firstRow.dn!=null ? mlVol(W.firstRow.dn) : "—"], ["Ratio", W.firstRow.ra!=null ? mlRat(W.firstRow.ra) : "—"], ["Bonus", W.firstRow.bo || "—"]].map(function(x){ return '<div><span class="ml-lab">'+x[0]+'</span><b class="ml-num">'+mlEsc(x[1])+'</b></div>'; }).join("")+'</div>' : "") : "")
        + '</section>'
        + (W.added ? '<section class="ml-card ml-wact"><button class="ml-chip on" type="button" data-w="page">Voir la page du site</button><button class="ml-chip" type="button" data-w="again">Ajouter un autre site</button><button class="ml-chip" type="button" data-w="close">Retour à Mes sites</button></section>'
          : '<section class="ml-card ml-wact"><button class="ml-chip on ml-cta" type="button" data-w="add"'+(W.busy ? " disabled" : "")+'>Créer le site et lancer la première collecte</button></section>');
    }
    box.innerHTML = '<div class="ml-wzlay">'+mlWRail()+'<div class="ml-wzmain">'+H+'</div></div>';
  };
  // « Continuer » de l'étape 1 : vérifie d'abord le site, puis avance
  mlWiz.addEventListener("click", function(e){
    var t = e.target.closest('button[data-w="next"]'); if(!t || t.disabled || !W || W.screen!=="site") return;
    var pr = W.probe; if(pr && pr.dom===W.domain && pr.ok){ W.done.site = true; return; }
    e.stopImmediatePropagation(); mlWProbe(function(){ W.done.site = true; setTimeout(function(){ if(W && W.screen==="site"){ var b = mlWiz.querySelector('[data-w="next"]'); if(b) b.click(); } }, 500); });
  }, true);
  mlWiz.addEventListener("click", function(e){
    var t = e.target.closest("button"); if(!t || t.disabled || !W) return;
    var a = t.getAttribute("data-w2");
    if(a==="tocookie"){ W.method = "cookie"; W.screen = "conn"; W.err = ""; W.ok = null; W.log = ""; mlWizRender(); var c0 = mlWiz.querySelector("#mlw-ck"); if(c0){ c0.value = ""; W.cookies = ""; c0.focus(); } return; }
    if(a==="force"){ W.done.site = true; W.screen = "conn"; W.err = ""; mlWizRender(); var f0 = mlWiz.querySelector("#mlw-user,#mlw-pass,#mlw-ck"); if(f0) f0.focus(); return; }
    if(a==="reprobe"){ W.probe = null; return mlWProbe(); }
    if(a==="tostats"){ W.done.conn = true; W.screen = "stats"; return mlWizRender(); }
    if(a==="toalerts"){ W.done.stats = true; W.screen = "alerts"; return mlWizRender(); }
    if(a==="tocreate"){ W.done.alerts = true; W.screen = "create"; return mlWizRender(); }
    if(a==="back"){ W.screen = {stats:"test", alerts:"stats", create:"alerts"}[W.screen] || "site"; return mlWizRender(); }
    if(a==="pick" && staged){ var my = W; mlpOpen(staged.slug, W.name.trim(), {wiz:function(rules){ if(W!==my) return; W.rules = rules; mlWizRender(); }}); return; }
    if(t.hasAttribute("data-wm2")){ W.min = Math.max(0, Math.min(50, Math.round(((W.min==null ? 1 : W.min) + (+t.getAttribute("data-wm2")))*2)/2)); return mlWizRender(); }
    if(t.hasAttribute("data-wa")){ var k = t.getAttribute("data-wa"); W[k] = W[k]===false; return mlWizRender(); }
  });
  // création : /confirm (mlWizAdd), réglages du site, puis première visite suivie jusqu'au bout
  var _mlWizAdd20 = mlWizAdd;
  mlWizAdd = function(){
    if(!W || W.screen!=="create") return _mlWizAdd20();
    var my = W, name = W.name.trim();
    W.first = [{label:"Création du site dans Malinois", run:true}, {label:"Première visite avec la session validée"}, {label:"Lecture des statistiques"}]; mlWizRender();
    _mlWizAdd20();
    (function wait(n){
      if(W!==my) return;
      if(W.busy && n < 60) return setTimeout(function(){ wait(n+1); }, 300);
      if(!W.added){ W.first[0] = {label:"Création du site dans Malinois", ok:false, detail:W.err || "refusée"}; W.screen = "create"; return mlWizRender(); }
      W.screen = "create"; W.first[0] = {label:"Création du site dans Malinois", ok:true, detail:"configuration enregistrée"}; W.first[1] = {label:"Première visite avec la session validée", run:true};
      var u = mlUi.trackers && typeof mlUi.trackers==="object" ? mlUi.trackers : (mlUi.trackers = {}), tr = u[name] || {};
      tr.min = W.min==null ? 1 : W.min; tr.ratioAlert = W.ra!==false; tr.downAlert = W.da!==false; u[name] = tr; mlSave(true);
      mlWizRender();
      var slug = W.added;
      post("/revisit", {slug:slug}, 15000).then(function(){
        (function poll(k){
          fetch("/revisitstate?slug="+encodeURIComponent(slug), {credentials:"same-origin"}).then(function(x){ return x.json(); }).then(function(j){
            if(W!==my) return;
            if(j && j.running && k < 60) return setTimeout(function(){ poll(k+1); }, 3000);
            refresh(true);
            setTimeout(function(){ if(W!==my) return;
              var r = mlAllRows().filter(function(x){ return x.slug===slug || x.name===name; })[0];
              var okv = !!(r && r.ok), stv = r && r.ok && (r.up!=null || r.ra!=null);
              W.first[1] = {label:"Première visite avec la session validée", ok:okv ? true : (r && r.fail ? false : undefined), warn:!r || (!okv && !(r && r.fail)), detail:okv ? "connecté" : (r && r.fail ? ((r.st && r.st.msg) || "échec") : "pas encore relevée : elle apparaîtra à la prochaine collecte")};
              W.first[2] = {label:"Lecture des statistiques", ok:stv ? true : undefined, warn:!stv, detail:stv ? "valeurs lues" : "aucune valeur lue pour l\'instant"};
              W.firstRow = r || null; W.firstDone = true; W.done.create = true; mlWizRender(); }, 1500);
          }).catch(function(){ if(W!==my) return; W.first[1] = {label:"Première visite avec la session validée", warn:true, detail:"suivi impossible : elle se fera à la prochaine collecte"}; W.firstDone = true; mlWizRender(); });
        })(0);
      }).catch(function(){ W.first[1] = {label:"Première visite", warn:true, detail:"non lancée : elle se fera à la prochaine collecte"}; W.firstDone = true; mlWizRender(); });
    })(0);
  };

  // ---------- sélecteur : mode assistant (pas de nouvelle visite, retour des règles) et signaux ----------
  var _mlpOpen20 = mlpOpen;
  mlpOpen = function(slug, name, opt){ _mlpOpen20(slug, name); if(P) P.wiz = opt && opt.wiz || null; };
  var ML_SIG = [["sig_fl","Freeleech"],["sig_invit","Invitations ouvertes"]];
  
  mlpRender_suite.push(function(_r){  if(!P) return;
    var sel = mlpSide.querySelector(".ml-pksel .ml-chips"); if(sel && !mlpSide.querySelector("[data-psig]"))
      sel.insertAdjacentHTML("afterend", '<span class="ml-lab">… ou un signal à surveiller à chaque collecte :</span><div class="ml-chips">'+ML_SIG.map(function(s){ return '<button class="ml-chip ml-sm" type="button" data-psig="'+s[0]+'">'+s[1]+'</button>'; }).join("")+'</div>');
    mlpSide.querySelectorAll(".ml-pklist .ml-pkk").forEach(function(e){ var s = ML_SIG.filter(function(x){ return x[0]===e.textContent; })[0]; if(s) e.textContent = "Signal : "+s[1]; });
    if(P.wiz){ var sv = mlpSide.querySelector('[data-p="save"]'); if(sv){ sv.textContent = "Garder ces statistiques"; sv.disabled = !!P.busy; } }
  });
  mlPick.addEventListener("click", function(e){
    var t = e.target.closest("button[data-psig]"); if(!t || !P || !P.sel) return;
    var k = t.getAttribute("data-psig"), r = mlpGen(P.sel.el, "class", P.html);
    if(!r){ P.selErr = "Pas d'expression sûre pour ce texte : essaie l'élément voisin."; return mlpRender(); }
    P.rules[k] = r.pattern; P.dirty = true; P.sel = null; P.selErr = ""; P.msg = {ok:true, t:"Signal retenu : « "+r.value+" »."}; mlpMark(); mlpRender();
  });
  var _mlpSave20 = mlpSave;
  mlpSave = function(){
    if(!P || !P.wiz) return _mlpSave20();
    var obj = {}; Object.keys(P.rules).forEach(function(k){ obj[k] = P.rules[k]; });
    var payload = P.url ? {slug:P.slug, extra_url:P.url, extra_stats:obj} : {slug:P.slug, extra_url:"", stats:obj}, my = P, cb = P.wiz;
    P.busy = true; mlpRender();
    post("/sitestats", payload, 15000).then(function(j){
      if(P!==my) return; P.busy = false;
      if(!j || !j.ok){ P.msg = {ok:false, t:"Échec : "+((j && j.error) || "réponse inattendue")}; return mlpRender(); }
      P.dirty = false; var rules = JSON.parse(JSON.stringify(obj)); mlpClose(); cb(rules);
    }).catch(function(){ if(P!==my) return; P.busy = false; P.msg = {ok:false, t:"Service injoignable."}; mlpRender(); });
  };

  // ---------- signaux relevés par la collecte : freeleech / invitations automatiques ----------
  var _parseStats20 = parseStats;
  parseStats = function(str){ var o = _parseStats20(str); Object.keys(o).forEach(function(k){ if(/^sig_/.test(k)) delete o[k]; }); return o; };   // jamais dans « Autres »
  var _mlTr20 = mlTr;
  mlTr = function(name){ var t = _mlTr20(name), s = mlSigOf(name); if(s.fl){ t.fl = true; t.flAuto = true; } if(s.invit){ t.invit = true; t.invitAuto = true; } return t; };


  /* ================= v188 : SANS ALERTE RATIO, PAS DE MINIMUM AFFICHÉ =================
     Un site dont l'alerte ratio est désactivée (tracker sans ratio exigé) : ni jauge « Ratio et minimum »,
     ni « minimum réglé » sous le ratio, ni étiquette « Ratio sous le minimum », ni rappel dans « Suivi et notes ». */
  function mlLow(r){ var t = mlTr(r.name); return !!t.ratioAlert && r.ra!=null && isFinite(r.ra) && r.ra < t.min; }
  
  mlSiteRender_suite.push(function(res){ var name = mlSitePg.getAttribute("data-name"); if(!name) return res;
    var t = mlTr(name); if(t.ratioAlert) return res;
    var g = mlSitePg.querySelector('.ml-hb[data-k="gauge"]'); if(g) g.remove();
    mlSitePg.querySelectorAll(".ml-kpi .ml-lab, .ml-card .ml-lab").forEach(function(e){ if(/^minimum réglé : /.test(e.textContent)) e.textContent = "donné par le site"; });
    var nt = mlSitePg.querySelector('section[aria-label="Suivi et notes"]'); if(nt) nt.querySelectorAll(".ml-lab").forEach(function(e){ if(/^Alerte ratio : /.test(e.textContent)) e.innerHTML = 'Pas d\'alerte ratio pour ce site. À régler dans <button class="ml-lnk" type="button" data-act="cfg" style="display:inline;width:auto">Configuration → Mes sites</button>.'; });
    return res;
  });

  /* ================= v190 : CLOCHE ALLÉGÉE, COULEURS RÉGLABLES, LU = LU =================
     Une ligne par information : un trait de couleur (selon son type, réglable dans Notifications), le site, le texte,
     l'heure. Marquer une ligne comme lue (✓, ou l'ouvrir) la range dans « Déjà lues », repliée : elle ne revient
     plus dans la liste, même si l'alerte est toujours active. Plus d'étiquettes ni de filtres. */
  var ML_BTYPES = [["down","Site injoignable","#c0392b"],["echec","Visite en échec","#e0533f"],["recovery","Retour à la normale","#2e8b57"],["ratio","Ratio sous le minimum","#d35400"],
    ["fl","Freeleech","#2b7bb9"],["invit","Invitations ouvertes","#8e44ad"],["mp","Message privé","#16a085"],["na","Statistiques non lues","#b7950b"],["grade","Changement de grade","#7f8c8d"],["incident","Incident connu","#a93226"]];
  function mlBCol(t){ var c = (mlUi && mlUi.bellColors) || {}, d = ML_BTYPES.filter(function(x){ return x[0]===t; })[0]; return /^#[0-9a-f]{6}$/i.test(c[t] || "") ? c[t] : (d ? d[2] : "#888888"); }
  function mlBell(){ var b = (mlUi && mlUi.bell && typeof mlUi.bell==="object") ? mlUi.bell : {};
    return {seen:b.seen || "", cleared:b.cleared || "", ack:Array.isArray(b.ack) ? b.ack : [], hidden:Array.isArray(b.hidden) ? b.hidden : [], read:Array.isArray(b.read) ? b.read : []}; }
  function mlBellPut(fn){ var b = mlBell(); fn(b); b.ack = b.ack.slice(-300); b.hidden = b.hidden.slice(-300); b.read = b.read.slice(-300); mlUi.bell = b; mlSave(true); mlBellRender(); }
  function mlBUnread(D, x){ return x.act ? D.b.ack.indexOf(x.key) < 0 : (!!D.b.seen && x.t > D.b.seen && D.b.read.indexOf(x.key) < 0); }
  
  mlBellData_suite.push(function(D){  D.b = mlBell();
    D.items = D.act.map(function(a){ return {key:a.key, type:a.type, name:a.name, text:a.text, act:true}; }).concat(D.feed.map(function(e){ return {key:e.key, type:e.type, name:e.name, text:e.text, t:e.t, d:e.d}; }));
    D.unread = D.items.filter(function(x){ return mlBUnread(D, x); }).length; return D; });
  function mlAgoD(d){ if(!d) return "maintenant"; var s = (Date.now() - d.getTime()) / 1000; if(s < 3600) return "il y a "+Math.max(1, Math.round(s/60))+" min"; if(s < 86400) return "il y a "+Math.round(s/3600)+" h"; return d.toLocaleDateString("fr-FR", {day:"numeric", month:"short"}); }
  function mlBellRender(){
    var D = mlBellData(), n = D.unread, badge = mlBellBtn.querySelector(".ml-badge");
    badge.hidden = !n; badge.textContent = n > 99 ? "99+" : String(n);
    mlBellBtn.classList.toggle("ring", n > 0); mlBellBtn.classList.toggle("urgent", n >= 5);
    mlBellBtn.setAttribute("aria-label", n ? "Notifications : "+n+" non lue"+(n>1?"s":"") : "Notifications");
    mlBellBtn.setAttribute("aria-expanded", String(mlBellOpen));
    mlBellPanel.hidden = !mlBellOpen; if(!mlBellOpen) return;
    var un = D.items.filter(function(x){ return mlBUnread(D, x); }), rd = D.items.filter(function(x){ return !mlBUnread(D, x); });
    var row = function(x, unread){ return '<div class="ml-bi'+(unread ? "" : " rd")+'"><span class="ml-bc" style="background:'+mlBCol(x.type)+'" aria-hidden="true"></span>'
      + '<button type="button" class="ml-bit" data-bo="'+mlEsc(x.name)+'" data-bk="'+mlEsc(x.key)+'"><span><b>'+mlEsc(x.name)+'</b> '+mlEsc(x.text)+'</span><small>'+(x.act ? "en cours" : mlEsc(mlAgoD(x.d)))+'</small></button>'
      + (unread ? '<button class="ml-ico ml-bx" type="button" data-bread="'+mlEsc(x.key)+'" aria-label="Marquer comme lu : '+mlEsc(x.name)+'" title="Marquer comme lu">✓</button>'
                : (x.act ? "" : '<button class="ml-ico ml-bx" type="button" data-bh="'+mlEsc(x.key)+'" aria-label="Retirer : '+mlEsc(x.name)+'" title="Retirer">✕</button>'))+'</div>'; };
    var H = '<div class="ml-cap" style="align-items:center"><h2 class="ml-h3" style="flex-grow:1">Notifications</h2>'+(n ? '<button class="ml-chip ml-sm" type="button" data-b="read">Tout marquer comme lu</button>' : "")+'<button class="ml-ico" type="button" data-b="close" aria-label="Fermer les notifications">✕</button></div>';
    H += un.length ? '<div class="ml-blist">'+un.slice(0, 40).map(function(x){ return row(x, true); }).join("")+'</div>' : '<span class="ml-lab" style="padding:6px 0">'+(mlH.rows || mlH.err ? "Rien de nouveau." : "Lecture de l\'historique…")+'</span>';
    if(rd.length) H += '<details class="ml-bread"'+(mlBellReadOpen ? " open" : "")+'><summary>Déjà lues ('+rd.length+')</summary><div class="ml-blist">'+rd.slice(0, 40).map(function(x){ return row(x, false); }).join("")+'</div>'
      + '<button class="ml-chip ml-xs" type="button" data-b="clear">Vider l\'historique</button></details>';
    H += '<button class="ml-lnk" type="button" data-b="cfg" style="width:auto;align-self:flex-start">Régler les notifications et leurs couleurs</button>';
    mlBellPanel.querySelector(".ml-bellp").innerHTML = H;
  }
  var mlBellReadOpen = false;
  mlBellPanel.addEventListener("toggle", function(e){ if(e.target.classList && e.target.classList.contains("ml-bread")) mlBellReadOpen = e.target.open; }, true);
  mlBellPanel.addEventListener("click", function(e){
    var t = e.target.closest("button[data-bread],button.ml-bit"); if(!t) return;
    var k = t.getAttribute("data-bread") || t.getAttribute("data-bk"), D = mlBellData(), x = D.items.filter(function(i){ return i.key===k; })[0]; if(!x) return;
    var mark = function(b){ if(x.act){ if(b.ack.indexOf(k) < 0) b.ack.push(k); } else if(b.read.indexOf(k) < 0) b.read.push(k); };
    if(t.hasAttribute("data-bread")){ e.stopImmediatePropagation(); return mlBellPut(mark); }
    mlBellPut(mark);   // ouvrir une ligne la marque comme lue ; l'ancien gestionnaire ouvre ensuite le site
  }, true);

  // ---------- Notifications → « Couleurs de la cloche » ----------
  

  sov.addEventListener("input", function(e){ var i = e.target; if(!i.hasAttribute || !i.hasAttribute("data-bcol")) return;
    if(!mlUi.bellColors || typeof mlUi.bellColors!=="object") mlUi.bellColors = {}; mlUi.bellColors[i.getAttribute("data-bcol")] = i.value;
    var sw = i.parentNode.querySelector(".ml-bc"); if(sw) sw.style.background = i.value; mlSave(true); mlBellRender(); });
  sov.addEventListener("click", function(e){ if(e.target.closest("[data-bcreset]")){ mlUi.bellColors = {}; mlSave(); mlBellRender(); } });


  /* ================= v190 : SON DES NOTIFICATIONS DU NAVIGATEUR =================
     Au choix dans la carte « Notifications navigateur » : aucun, bip, carillon, double bip. Joué par la page
     (Web Audio, aucun fichier) quand une notification part, si Malinois est ouvert dans ce navigateur. */
  var ML_SONS = [["aucun","Aucun son"],["bip","Bip"],["carillon","Carillon"],["double","Double bip"]];
  var mlAudio = null;
  function mlSon(kind){
    kind = kind || (mlUi && mlUi.brSound) || "aucun"; if(kind==="aucun") return;
    try{ mlAudio = mlAudio || new (window.AudioContext || window.webkitAudioContext)(); if(mlAudio.state==="suspended") mlAudio.resume(); }catch(e){ return; }
    var notes = kind==="carillon" ? [[880,0,.35],[660,.18,.45]] : kind==="double" ? [[1046,0,.12],[1046,.18,.12]] : [[988,0,.18]];
    notes.forEach(function(n){ var o = mlAudio.createOscillator(), g = mlAudio.createGain(), t0 = mlAudio.currentTime + n[1];
      o.type = "sine"; o.frequency.value = n[0]; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.25, t0 + .02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[2]);
      o.connect(g); g.connect(mlAudio.destination); o.start(t0); o.stop(t0 + n[2] + .05); });
  }
  document.addEventListener("pointerdown", function(){ if(mlUi && mlUi.brSound && mlUi.brSound!=="aucun" && !mlAudio){ try{ mlAudio = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){} } }, {once:true});
  var _mlNotify40 = mlNotify;
  mlNotify = function(title, body, tag){ return _mlNotify40(title, body, tag).then(function(ok){ if(ok) mlSon(); return ok; }); };
  (function(){
    var p = sov.querySelector("#al-br-on"), card = p && p.closest(".al-block"), body = card && card.querySelector(".ml-chanb"); if(!body) return;
    var row = el('<div class="ml-brson"><label class="ml-lab" for="ml-brson">Son</label><span class="ml-chips"><select class="ml-inp" id="ml-brson" style="min-height:40px;width:auto">'+ML_SONS.map(function(x){ return '<option value="'+x[0]+'">'+x[1]+'</option>'; }).join("")+'</select><button class="ml-chip ml-sm" type="button" id="ml-brsonok">Écouter</button></span></div>');
    body.insertBefore(row, body.lastElementChild);
    var sel = row.querySelector("select"); sel.value = (mlUi && mlUi.brSound) || "aucun";
    sel.addEventListener("change", function(){ mlUi.brSound = sel.value; mlSave(); mlSon(sel.value); });
    row.querySelector("#ml-brsonok").addEventListener("click", function(){ mlSon(sel.value==="aucun" ? "bip" : sel.value); });
  })();

  /* ================= v191 : PAGE D'UN SITE : UNE TUILE PAR STATISTIQUE, COURBES AU CHOIX, DISPOSER =================
     - chaque statistique ajoutée (invitations, jetons…) a sa propre tuile au lieu de « Autres compteurs » ;
     - chaque tuile a un bouton « courbe » : la statistique est alors tracée dans le bloc « Courbes » (historique réel) ;
     - la page d'un site se dispose comme l'accueil et les statistiques (places gardées site par site). */
  ML_SBLOCKS.push(["curves", "Courbes", 12]);
  var ML_CURVE_STD = {Upload:"upload", Download:"download", Ratio:"ratio", "Bonus / points":"bonus", "En seed":"seeding", Buffer:"bufferbytes"};
  var _mlSheet50 = mlSheet;
  mlSheet = function(name){ var r = _mlSheet50(name), s = ((mlUi && mlUi.sheets) || {})[name] || {};
    r.curves = Array.isArray(s.curves) ? s.curves.filter(function(x){ return typeof x==="string"; }) : []; r.xtiles = (s.xtiles && typeof s.xtiles==="object") ? s.xtiles : {};
    r.places = (s.places && typeof s.places==="object") ? s.places : {}; return r; };
  function mlSheetPut(name, fn){
    if(!mlUi.sheets || typeof mlUi.sheets!=="object") mlUi.sheets = {};
    var s = mlSheet(name), o = {metric:s.metric, style:s.style, blocks:s.blocks, tiles:s.tiles, curves:s.curves, xtiles:s.xtiles, places:s.places}; fn(o); mlUi.sheets[name] = o; mlSave(); mlApply(); mlCfgRender();
  }
  function mlStatNum(v){ if(v==null) return null; var b = mlBytes(v); if(b!=null && /[kmgtp]?i?[bo]|octet/i.test(String(v))) return b; var n = toNum(v); return n==null || !isFinite(n) ? null : n; }
  function mlStatSeries(name, key){
    var lk = String(key).toLowerCase();
    return (mlH.rows || []).filter(function(r){ return r.s===name && r.ok && r.f; }).map(function(r){
      var k = Object.keys(r.f).filter(function(x){ return x.toLowerCase()===lk; })[0], v = k ? mlStatNum(r.f[k]) : null, d = mlDate(r.t);
      return v==null || !d ? null : {d:d, v:v}; }).filter(Boolean);
  }
  function mlCurveSvg(pts, isBytes){
    if(pts.length < 2) return '<span class="ml-lab">Pas encore deux relevés : la courbe apparaîtra après la prochaine collecte.</span>';
    var W = 600, H = 150, xs = pts.map(function(p){ return p.d.getTime(); }), ys = pts.map(function(p){ return p.v; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys); if(y1===y0){ y1 += 1; y0 -= 1; }
    var X = function(x){ return 8 + (x - x0) / ((x1 - x0) || 1) * (W - 16); }, Y = function(y){ return 10 + (1 - (y - y0) / (y1 - y0)) * (H - 20); };
    var line = pts.map(function(p, i){ return (i ? "L" : "M")+X(p.d.getTime()).toFixed(1)+" "+Y(p.v).toFixed(1); }).join(" ");
    var f = function(v){ return isBytes ? mlVol(v) : mlFr(v, Math.abs(v) < 100 && v % 1 ? 2 : 0); };
    return '<svg class="ml-curve" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" role="img" aria-label="Évolution de '+f(ys[0])+' à '+f(ys[ys.length-1])+'">'
      + '<path d="'+line+" L"+X(x1).toFixed(1)+" "+(H-10)+" L"+X(x0).toFixed(1)+" "+(H-10)+' Z" fill="var(--m-accent-bg)" opacity=".7"/><path d="'+line+'" fill="none" stroke="var(--m-accent)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'
      + '<div class="ml-curvel"><span>'+pts[0].d.toLocaleDateString("fr-FR")+' : '+f(ys[0])+'</span><span>min '+f(Math.min.apply(null, ys))+' · max '+f(Math.max.apply(null, ys))+'</span><b>'+f(ys[ys.length-1])+'</b></div>';
  }
  
  mlSiteRender_suite.push(function(res){ var name = mlSitePg.getAttribute("data-name"); if(!name) return res;
    var r = mlAllRows().filter(function(x){ return x.name===name; })[0], sh = mlSheet(name), grid = mlSitePg.querySelector(".ml-grid"); if(!r || !grid) return res;
    // une tuile par statistique ajoutée
    var kp = mlSitePg.querySelector('.ml-hb[data-k="tiles"] .ml-kpis');
    if(kp){
      var oth = kp.querySelector(".ml-othv"), card = oth && oth.closest(".ml-kpi");
      if(card){ var H = "";
        (r.oth || []).forEach(function(s){ var i = s.indexOf(":"), k = s.slice(0, i).trim(), v = s.slice(i+1).trim(); if(!k || sh.xtiles[k]===false) return;
          H += '<div class="ml-card ml-kpi" data-stat="'+mlEsc(k)+'"><span class="ml-lab">'+mlEsc(mlStatLabel(k))+'</span><span class="ml-big ml-num" style="font-size:24px">'+mlEsc(v)+'</span><span class="ml-lab">relevé sur le site</span></div>'; });
        card.outerHTML = H; }
      kp.querySelectorAll(".ml-kpi").forEach(function(c){ var k = c.getAttribute("data-stat") || ML_CURVE_STD[((c.querySelector(".ml-lab") || {}).textContent || "").trim()]; if(!k) return;
        c.style.position = "relative"; var on = sh.curves.indexOf(k) >= 0;
        c.insertAdjacentHTML("beforeend", '<button class="ml-tcurve" type="button" data-curve="'+mlEsc(k)+'" aria-pressed="'+on+'" title="'+(on ? "Retirer la courbe" : "Tracer la courbe")+'" aria-label="'+(on ? "Retirer la courbe de " : "Tracer la courbe de ")+mlEsc(mlStatLabel(k))+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 17l5-6 4 3 6-8 3 4"/></svg></button>'); });
    }
    // bloc « Courbes »
    var bl = sh.blocks, ci = -1; bl.forEach(function(b, j){ if(b.k==="curves") ci = j; });
    if(ci >= 0 && bl[ci].on && sh.curves.length){
      if(!mlH.rows) mlHistLoad();
      var Hc = '<section class="ml-card" aria-label="Courbes"><div class="ml-cap"><h2 class="ml-h3">Courbes</h2><span class="ml-lab">'+(mlH.rows ? "historique réel" : "lecture de l\'historique…")+'</span></div><div class="ml-curves">'
        + sh.curves.map(function(k){ var pts = mlH.rows ? mlStatSeries(name, k) : [], isB = /upload|download|buffer/i.test(k) || pts.some(function(){ return false; });
          return '<div class="ml-curvec"><div class="ml-cap"><b>'+mlEsc(mlStatLabel(k))+'</b><button class="ml-ico ml-xs" type="button" data-curve="'+mlEsc(k)+'" aria-pressed="true" aria-label="Retirer la courbe de '+mlEsc(mlStatLabel(k))+'">✕</button></div>'+(mlH.rows ? mlCurveSvg(pts, isB) : "")+'</div>'; }).join("")+'</div></section>';
      var cell = el('<div class="ml-hb" data-k="curves" style="--span:12"></div>'); cell.innerHTML = Hc;
      var next = null; for(var j = ci + 1; j < bl.length && !next; j++) next = grid.querySelector('.ml-hb[data-k="'+bl[j].k+'"]');
      grid.insertBefore(cell, next);
    }
    // Disposer
    var acts = mlSitePg.querySelector(".ml-shead2-a"); if(acts && !acts.contains(mlSiteDispBtn)) acts.insertBefore(mlSiteDispBtn, acts.firstChild);
    mlFreeSite.apply();
    return res;
  });
  mlSitePg.addEventListener("click", function(e){
    var t = e.target.closest("button[data-curve]"); if(!t || !mlSitePg.contains(t)) return; e.stopImmediatePropagation();
    var name = mlSitePg.getAttribute("data-name"), k = t.getAttribute("data-curve");
    mlSheetPut(name, function(o){ var c = (o.curves || []).slice(), i = c.indexOf(k); if(i >= 0) c.splice(i, 1); else c.push(k); o.curves = c; });
    mlSiteRender();
  }, true);
  var mlSiteDispBtn = mlDispBtn(); mlSiteDispBtn.id = "ml-disposer-site"; mlSiteDispBtn.classList.remove("ml-dispbtn"); mlSiteDispBtn.classList.add("ml-sitedisp");
  var mlFreeSite = MLFree({title:"page du site", packKey:function(){ return "site:"+mlSitePg.getAttribute("data-name"); }, grid:function(){ return mlSitePg.querySelector(".ml-grid"); }, btn:mlSiteDispBtn,
    label:function(k){ var d = ML_SBLOCKS.filter(function(x){ return x[0]===k; })[0]; return d ? d[1] : (k==="linked" ? "Torrents liés" : k); },
    saved:function(){ var n = mlSitePg.getAttribute("data-name"); return n ? (mlSheet(n).places || {}) : {}; },
    defW:function(k, e){ var w = parseInt((e && e.style.getPropertyValue("--span")) || "", 10); return w || 12; },
    save:function(list){ var n = mlSitePg.getAttribute("data-name"); if(!n) return; var pl = {}; list.forEach(function(b){ pl[b.k] = {x:b.x, y:b.y, w:b.w}; if(b.hand) pl[b.k].h = b.h; });
      if(!mlUi.sheets || typeof mlUi.sheets!=="object") mlUi.sheets = {}; var s = mlSheet(n); mlUi.sheets[n] = {metric:s.metric, style:s.style, blocks:s.blocks, tiles:s.tiles, curves:s.curves, xtiles:s.xtiles, places:pl}; },
    reset:function(){ var n = mlSitePg.getAttribute("data-name"); if(n && mlUi.sheets && mlUi.sheets[n]) mlUi.sheets[n].places = {}; },
    rerender:function(){ mlSiteRender(); }});
  mlSiteDispBtn.addEventListener("click", function(){ mlFreeSite.start(); });
  mlRouteHooks.push(function(p){ if(mlFreeAct===mlFreeSite && p!=="site"){ mlFreeSite.ed = null; mlFreeAct = null; mlEdBar(); } });
  // fiche du site : chiffres ajoutés et courbes
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0], sh = r && mlSheet(r.name), card = body.querySelector('[data-sm]'); card = card && card.closest(".ml-card"); if(!r || !card) return;
    var oth = (r.oth || []).map(function(s){ return s.slice(0, s.indexOf(":")).trim(); }).filter(Boolean);
    var all = ["upload","download","ratio","bonus","seeding","bufferbytes"].concat(oth);
    card.insertAdjacentHTML("beforeend", (oth.length ? '<h3 class="ml-h3" style="margin-top:8px">Statistiques ajoutées</h3><div class="ml-chips" role="group" aria-label="Statistiques ajoutées">'+oth.map(function(k){ return '<button class="ml-chip" type="button" data-xt="'+mlEsc(k)+'" aria-pressed="'+(sh.xtiles[k]!==false)+'">'+mlEsc(mlStatLabel(k))+'</button>'; }).join("")+'</div>' : "")
      + '<h3 class="ml-h3" style="margin-top:8px">Courbes</h3><span class="ml-lab">Chaque statistique choisie est tracée dans le bloc « Courbes » (aussi par l\'icône sur sa tuile).</span><div class="ml-chips" role="group" aria-label="Courbes">'+all.map(function(k){ return '<button class="ml-chip" type="button" data-cv="'+mlEsc(k)+'" aria-pressed="'+(sh.curves.indexOf(k) >= 0)+'">'+mlEsc(mlStatLabel(k))+'</button>'; }).join("")+'</div>');
  });
  sov.addEventListener("click", function(e){
    var t = e.target.closest("button[data-xt],button[data-cv]"); if(!t || !sov.contains(t) || !mlCfgSite) return; e.stopImmediatePropagation();
    var k = t.getAttribute("data-xt") || t.getAttribute("data-cv");
    if(t.hasAttribute("data-xt")) mlSheetPut(mlCfgSite, function(o){ o.xtiles = Object.assign({}, o.xtiles); o.xtiles[k] = o.xtiles[k]===false; });
    else mlSheetPut(mlCfgSite, function(o){ var c = (o.curves || []).slice(), i = c.indexOf(k); if(i >= 0) c.splice(i, 1); else c.push(k); o.curves = c; });
  }, true);


  /* ================= v191 : LIEN VERS LE VRAI SITE =================
     « Aller sur le site ↗ » (nouvel onglet, sans transmettre l'adresse de Malinois) dans l'en-tête de la fiche, ses actions
     et l'en-tête de la page du site. Textes mis à jour : le freeleech et les invitations peuvent être repérés par la collecte. */
  function mlSiteOrigin(r){ try{ var u = new URL(r && r.site && r.site.url ? r.site.url : ""); return /^https?:$/.test(u.protocol) ? u.origin+"/" : ""; }catch(e){ return ""; } }
  var ML_EXTI = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  function mlRealLink(r, cls){ var o = mlSiteOrigin(r); if(!o) return ""; var host = o.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return '<a class="ml-chip '+(cls || "")+'" href="'+mlEsc(o)+'" target="_blank" rel="noopener noreferrer" data-real="1" title="Ouvrir '+mlEsc(host)+' dans un nouvel onglet">'+ML_EXTI+'Aller sur '+mlEsc(host)+'</a>'; }
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0]; if(!r) return;
    var head = body.querySelector(".ml-fhead"), pg = head && head.querySelector(':scope > button[data-y="page"]'); if(pg) pg.insertAdjacentHTML("afterend", mlRealLink(r));
    var acts = body.querySelector('.ml-fiche [data-y="page"]:not(.ml-fhead *)'); acts = Array.prototype.slice.call(body.querySelectorAll('.ml-fiche button[data-y="page"]')).filter(function(b){ return !b.closest(".ml-fhead"); })[0];
    if(acts) acts.insertAdjacentHTML("afterend", mlRealLink(r));
    body.querySelectorAll(".ml-trow .ml-lab").forEach(function(e){ if(e.textContent==="Réglé à la main pour l'instant") e.textContent = "Repéré par la collecte s'il est choisi comme signal sur la page, sinon à la main"; });
  });
  (function(){ var i = sov.querySelector('section[data-sec="ml-sites"] .ml-intro'); if(i) i.textContent = "Les réglages principaux de chaque site sur un seul tableau. Clique sur une ligne pour ouvrir ses réglages complets : alertes, notes, actions et page du site. Le freeleech et les invitations sont repérés par la collecte quand tu les as choisis comme signaux sur la page du site ; sinon, ils se règlent à la main."; })();
  
  mlSiteRender_suite.push(function(res){ var name = mlSitePg.getAttribute("data-name"), a = mlSitePg.querySelector(".ml-shead2-a"); if(!name || !a || a.querySelector("[data-real]")) return res;
    var r = mlAllRows().filter(function(x){ return x.name===name; })[0], cfg = a.querySelector('[data-act="cfg"]'); if(r && cfg) cfg.insertAdjacentHTML("beforebegin", mlRealLink(r));
    return res;
  });

  /* ================= v192 : SITES À API JSON : CHOISIR LES DONNÉES, ET LES AJOUTER PAR L'ASSISTANT =================
     Sélecteur : pour un site lu par API, la réponse JSON (relevée par /inspect, secrets masqués) est listée
     champ par champ ; chacun peut devenir une statistique, un signal ou rester ignoré (stats_json = chemins).
     Assistant : un site inconnu peut se connecter par API JSON (plateforme « apijson » du moteur). */
  var ML_APIROLE = [["","— ignorer —"],["upload","Upload"],["download","Download"],["ratio","Ratio"],["bonus","Bonus / points"],["seeding","En seed"],["class","Rang"],["bufferbytes","Buffer"],["sig_fl","Signal : freeleech"],["sig_invit","Signal : invitations"],["_autre","Autre (nom libre)"]];
  function mlJsonLeaves(o, pre, out, depth){
    out = out || []; depth = depth || 0; if(out.length > 300 || depth > 6) return out;
    if(Array.isArray(o)){ o.slice(0, 3).forEach(function(v, i){ mlJsonLeaves(v, pre ? pre+"."+i : String(i), out, depth+1); }); return out; }
    if(o && typeof o==="object"){ Object.keys(o).forEach(function(k){ mlJsonLeaves(o[k], pre ? pre+"."+k : k, out, depth+1); }); return out; }
    if(o!==null && o!==undefined && String(o).length <= 80 && !/\*\*\*masque\*\*\*/.test(String(o))) out.push({p:pre, v:o});
    return out;
  }
  function mlApiRender(){
    if(!P || !P.json) return;
    var roleOf = {}; Object.keys(P.rules).forEach(function(k){ roleOf[P.rules[k]] = k; });
    var leaves = mlJsonLeaves(P.json), q = (P.apiq || "").toLowerCase();
    var rows = leaves.filter(function(l){ return !q || l.p.toLowerCase().indexOf(q) >= 0 || String(l.v).toLowerCase().indexOf(q) >= 0; });
    mlpEmpty.hidden = false;
    mlpEmpty.innerHTML = '<div class="ml-apiw"><div class="ml-apih"><b>Données de l\'API ('+leaves.length+' champs)</b><input class="ml-inp" id="mlp-apiq" placeholder="Filtrer : upload, ratio, invite…" value="'+mlEsc(P.apiq || "")+'"></div>'
      + '<div class="ml-apit" role="table" aria-label="Champs de l\'API">'+rows.map(function(l){ var r = roleOf[l.p] || "", std = ML_APIROLE.some(function(x){ return x[0]===r; });
          return '<div class="ml-apir'+(r ? " on" : "")+'" role="row"><code title="'+mlEsc(l.p)+'">'+mlEsc(l.p)+'</code><span class="ml-apiv">'+mlEsc(String(l.v))+'</span>'
            + '<select class="ml-inp" data-apip="'+mlEsc(l.p)+'" aria-label="Rôle de '+mlEsc(l.p)+'">'+ML_APIROLE.map(function(x){ return '<option value="'+x[0]+'"'+((std ? r===x[0] : (x[0]==="_autre" && r)) ? " selected" : "")+'>'+(x[0]==="_autre" && r && !std ? "Autre : "+mlEsc(r) : x[1])+'</option>'; }).join("")+'</select></div>'; }).join("")
      + (rows.length ? "" : '<span class="ml-lab">Aucun champ ne correspond.</span>')+'</div></div>';
  }
  var _mlpRender70 = mlpRender;
  mlpRender = function(){
    if(P && P.api && P.json){
      var keep = P.html; P.html = "x"; _mlpRender70(); P.html = keep;   // le volet de droite (liste, enregistrement)
      mlpSide.querySelectorAll(".ml-pkr").forEach(function(e){ var k = e.parentNode.querySelector("[data-rm]"); k = k && k.getAttribute("data-rm"); if(k && P.rules[k]){ e.textContent = P.rules[k]; e.className = "ml-pkr ok"; } });
      var fb = mlpSide.querySelector('[data-p="fetch"]'); if(fb) fb.disabled = !!P.busy;
      mlpSide.querySelectorAll('#mlp-url, label[for="mlp-url"]').forEach(function(x){ x.hidden = true; });
      var sv = mlpSide.querySelector('[data-p="save"]'); if(sv) sv.disabled = !P.dirty || !!P.busy;
      return mlApiRender();
    }
    _mlpRender70();
    if(P && P.api && !P.json){ var fb2 = mlpSide.querySelector('[data-p="fetch"]'); if(fb2) fb2.disabled = !!P.busy; mlpSide.querySelectorAll('#mlp-url, label[for="mlp-url"]').forEach(function(x){ x.hidden = true; }); if(!P.busy && !P.err) mlpEmpty.innerHTML = '<p><b>Ce site lit ses statistiques par l\'API du site (JSON).</b> « Relever la page » lit la réponse de l\'API (une visite) et liste ses champs : tu choisis lesquels afficher.</p>'; }
  };
  var _mlpFetch70 = mlpFetch;
  mlpFetch = function(){
    if(!P || !P.api) return _mlpFetch70();
    P.busy = true; P.err = ""; P.msg = null; mlpRender(); var my = P;
    post("/inspect", {slug:P.slug}, 200000).then(function(j){
      if(P!==my) return; P.busy = false;
      if(!j || !j.ok || !j.content){ P.err = (j && j.error) || "Rien relevé."; return mlpRender(); }
      try{ P.json = JSON.parse(j.content); }catch(e){ P.err = "La réponse n'est pas du JSON lisible."; P.json = null; }
      mlpRender();
    }).catch(function(){ if(P!==my) return; P.busy = false; P.err = "Service injoignable."; mlpRender(); });
  };
  var _mlpOpen70 = mlpOpen;
  mlpOpen = function(slug, name, opt){
    _mlpOpen70(slug, name, opt); if(!P) return; var my = P;
    mlSiteGet(slug).then(function(j){
      if(P!==my) return; var s = (j && j.ok && j.site) || {};
      if((s.stats_json && Object.keys(s.stats_json).length && !(s.stats && Object.keys(s.stats).length)) || (s.api_json && !(s.stats && Object.keys(s.stats).length))){
        P.api = true; P.rules = JSON.parse(JSON.stringify(s.stats_json || {})); mlpRender(); }
    }).catch(function(){});
  };
  mlPick.addEventListener("change", function(e){
    var sel = e.target; if(!P || !sel.hasAttribute || !sel.hasAttribute("data-apip")) return;
    var path = sel.getAttribute("data-apip"), role = sel.value;
    Object.keys(P.rules).forEach(function(k){ if(P.rules[k]===path) delete P.rules[k]; });
    if(role==="_autre"){ var nm = mlpKey(window.prompt("Nom de cette statistique (ex. invitations, jetons) :", path.split(".").pop()) || ""); if(nm) P.rules[nm] = path; }
    else if(role){ P.rules[role] = path; }
    P.dirty = true; mlpRender();
  });
  mlPick.addEventListener("input", function(e){ if(e.target.id==="mlp-apiq" && P){ P.apiq = e.target.value; var pos = e.target.selectionStart; mlApiRender(); var i = mlPick.querySelector("#mlp-apiq"); if(i){ i.focus(); try{ i.setSelectionRange(pos, pos); }catch(_){} } } });
  var _mlpSave70 = mlpSave;
  mlpSave = function(){
    if(!P || !P.api) return _mlpSave70();
    var obj = {}, my = P, cb = P.wiz; Object.keys(P.rules).forEach(function(k){ obj[k] = P.rules[k]; });
    P.busy = true; mlpRender();
    post("/sitestats", {slug:P.slug, extra_url:"", stats_json:obj}, 15000).then(function(j){
      if(P!==my) return; P.busy = false;
      if(!j || !j.ok){ P.msg = {ok:false, t:"Échec : "+((j && j.error) || "réponse inattendue")}; return mlpRender(); }
      P.dirty = false; var rules = JSON.parse(JSON.stringify(obj)); mlpClose();
      if(cb) return cb(rules);
      mlToast("Données de l'API de « "+my.name+" » enregistrées · nouvelle visite lancée");
      post("/revisit", {slug:my.slug}, 15000).then(function(r){ if(r && r.ok){ mlRevisit[my.slug] = true; setTimeout(function(){ mlVisitPoll(my.slug, 0); }, 3000); } }).catch(function(){});
      refresh(true);
    }).catch(function(){ if(P!==my) return; P.busy = false; P.msg = {ok:false, t:"Service injoignable."}; mlpRender(); });
  };

  // ---------- signaux : une valeur « false » / « 0 » / « non » compte comme absente ----------
  function mlSigOf(name){
    var st = ((mlD.status && mlD.status.sites) || []).filter(function(s){ return (s.name || "").toLowerCase()===String(name).toLowerCase(); })[0];
    if(!st || !st.ok) return {}; var o = _parseStats20(st.stats), on = function(v){ return v!=null && !/^\s*(n\/?a|false|0|non|no|none|null)?\s*$/i.test(String(v)); };
    return {fl:on(o.sig_fl), invit:on(o.sig_invit), hasFl:"sig_fl" in o, hasInvit:"sig_invit" in o};
  }

  // ---------- assistant : connexion par API JSON pour un site inconnu ----------
  var _mlWizRender70 = mlWizRender;
  mlWizRender = function(){
    _mlWizRender70(); if(!W || W.tracker || W.method!=="user" || (W.screen!=="conn")) return;
    var anchor = mlWiz.querySelector("#mlw-pass"); anchor = anchor && anchor.closest(".ml-wgrid2"); if(!anchor || mlWiz.querySelector("[data-wapi]")) return;
    anchor.insertAdjacentHTML("afterend", '<div class="ml-trow"><span><b>Le site se connecte par une API JSON</b><span class="ml-lab">Comme C411 : la connexion et le profil répondent en JSON (souvent /api/…). Les statistiques se choisiront parmi les champs de l\'API.</span></span>'+mlSw(!!W.api, 'data-wapi="1"', "Connexion par API JSON")+'</div>'
      + (W.api ? '<div class="ml-wgrid2"><div class="ml-wf"><label class="ml-lab" for="mlw-apil">Chemin de connexion de l\'API</label><input class="ml-inp" id="mlw-apil" spellcheck="false" value="'+mlEsc(W.apiLogin || "/api/auth/login")+'"></div>'
        + '<div class="ml-wf"><label class="ml-lab" for="mlw-apim">Chemin du profil (réponse JSON avec tes statistiques)</label><input class="ml-inp" id="mlw-apim" spellcheck="false" value="'+mlEsc(W.apiMe || "/api/auth/me")+'"></div></div>' : ""));
  };
  mlWiz.addEventListener("click", function(e){ var t = e.target.closest("button[data-wapi]"); if(!t || !W) return; mlWizRead(); W.api = !W.api; mlWizRender(); });
  var _mlWizRead70 = mlWizRead;
  mlWizRead = function(){ _mlWizRead70(); if(!W) return; var l = mlWiz.querySelector("#mlw-apil"), m = mlWiz.querySelector("#mlw-apim"); if(l) W.apiLogin = l.value.trim(); if(m) W.apiMe = m.value.trim(); };
  var _mlWizPrepare70 = mlWizPrepare;
  mlWizPrepare = function(){ _mlWizPrepare70(); if(W && W.api && !W.tracker && W.method==="user"){ var pf = Q("#av-platform"); if(pf){ pf.value = "apijson"; } Q("#av-path").value = W.apiLogin || "/api/auth/login"; } };
  var _buildSite70 = buildSite;
  buildSite = function(){
    var s = _buildSite70.apply(this, arguments);
    if(s && W && W.api && !W.tracker && W.method==="user"){
      var me = W.apiMe || "/api/auth/me";
      s.api_json = true; s.verify_url = /^https?:/i.test(me) ? me : "https://"+W.domain+(me.charAt(0)==="/" ? me : "/"+me);
      if(!s.success_json_field) s.success_json_field = "success";
      delete s.csrf_field; delete s.extract_hidden_fields;
    }
    return s;
  };


  /* ================= v193 : MES SITES EN UN SEUL TABLEAU (démo validée le 23/11) =================
     Remplace « Sites et affichage », « Relevés à relancer » et « Icônes » : recherche, filtres (à relancer, sans icône,
     collecte désactivée, masqués), cases à cocher et « tout sélectionner », barre d'actions groupées (relancer le relevé
     un site à la fois, chercher les icônes, collecte, affichage), actions rapides par ligne. */
  (function(){ ML_GROUPS.forEach(function(g){ if(g.id==="sites"){ g.subs = [["ml-sites","Mes sites"]]; g.desc = "Tous tes sites sur un tableau : affichage, collecte, relevés à relancer et icônes."; } }); })();
  var _mlSetTab80 = setTab;
  setTab = function(t){ if(t==="stats" || t==="icones") t = "ml-sites"; return _mlSetTab80(t); };
  var mlMS = {q:"", f:"tous", sel:{}, job:{}, icon:{}, busy:false};
  function mlMSIcon(r){   // présence de l'icône : chargement de l'image, mémorisé
    var k = r.name.toLowerCase(); if(k in mlMS.icon) return mlMS.icon[k];
    mlMS.icon[k] = null; var im = new Image();
    var redo = function(){ clearTimeout(mlMS.iconT); mlMS.iconT = setTimeout(function(){ if(mlCfgTab()==="ml-sites" && !mlCfgSite) mlCfgSites(); }, 120); };   // v203 : un rendu pour toutes les icônes
    im.onload = function(){ mlMS.icon[k] = true; redo(); };
    im.onerror = function(){ mlMS.icon[k] = false; redo(); };
    im.src = "icones/"+encodeURIComponent(k)+".png?v="+(iconBust || Date.now()); return null;
  }
  function mlMSState(r){
    if(r.off) return "off"; if(!r.st) return "wait"; if(r.down) return "down"; if(r.fail) return "fail";
    var st = parseStats(r.st.stats), flds = (alertsCfg && alertsCfg.stats_na_fields) || ["upload"];
    return flds.some(function(f){ var v = st[f]; return v!==undefined && (String(v).trim()==="" || /^n\/?a$/i.test(String(v).trim())); }) ? "na" : "ok";
  }
  var ML_MSF = [["tous","Tous"],["relancer","À relancer"],["noicon","Sans icône"],["off","Collecte désactivée"],["hidden","Masqués"]];
  function mlMSMatch(r, f){ f = f || mlMS.f; var s = mlMSState(r);
    if(mlMS.q && r.name.toLowerCase().indexOf(mlMS.q) < 0) return false;
    return f==="tous" || (f==="relancer" && /fail|down|na/.test(s)) || (f==="noicon" && mlMSIcon(r)===false) || (f==="off" && r.off) || (f==="hidden" && mlTr(r.name).visible===false); }
  var ML_RLD = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>';
  var ML_IMG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>';
  var ML_GEAR = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 14.3H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 3H10a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>';
  var _mlCfgSites80 = mlCfgSites;
  mlCfgSites = function(){
    if(mlCfgSite && mlAllRows().some(function(r){ return r.name===mlCfgSite; })) return _mlCfgSites80();
    var body = mlBody("ml-sites"); if(!body) return;
    var all = mlAllRows().sort(function(a, b){ return a.name.localeCompare(b.name, "fr"); }), rows = all.filter(function(r){ return mlMSMatch(r); });
    var cols = "40px minmax(200px,1.6fr) 74px 74px 132px 76px 86px minmax(150px,1fr) 96px 120px";
    var pill = function(cls, t){ return '<span class="ml-pill" style="'+(cls==="ok" ? "background:var(--m-ok-bg);color:var(--m-ok)" : cls==="bad" ? ML_PILL.bad : cls==="acc" ? ML_PILL.acc : ML_PILL.neu)+'">'+t+'</span>'; };
    var keepQ = body.querySelector("#ml-msq"), hadFocus = keepQ && document.activeElement===keepQ, pos = keepQ ? keepQ.selectionStart : 0;
    var H = '<section class="ml-card ml-msbar"><button class="ml-chip on" type="button" data-x="add">'+ML_SVG.plus+'Ajouter un site</button>'
      + '<input class="ml-inp" id="ml-msq" type="search" placeholder="Rechercher un site…" aria-label="Rechercher un site" value="'+mlEsc(mlMS.q)+'">'
      + '<span class="ml-chips" role="group" aria-label="Filtrer">'+ML_MSF.map(function(f){ var n = all.filter(function(r){ return mlMSMatch(r, f[0]); }).length;
          return '<button class="ml-chip ml-sm" type="button" data-msf="'+f[0]+'" aria-pressed="'+(mlMS.f===f[0])+'">'+f[1]+' <span class="ml-num" style="opacity:.75">'+n+'</span></button>'; }).join("")+'</span></section>'
      + '<section class="ml-card ml-slist"><div class="ml-sscroll"><div role="table" aria-label="Mes sites" style="min-width:1180px">'
      + '<div role="row" class="ml-shead" style="grid-template-columns:'+cols+'"><span><input type="checkbox" class="ml-mscb" id="ml-msall" aria-label="Tout sélectionner"></span><span>Site</span><span>Collecte</span><span>Afficher</span><span>Ratio min.</span><span>Alerte ratio</span><span>Alerte injoign.</span><span>Dernier relevé</span><span>Icône</span><span style="text-align:right">Actions</span></div>'
      + (rows.length ? rows.map(function(r){ var t = mlTr(r.name), n = mlEsc(r.name), s = mlMSState(r), j = mlMS.job[r.slug], ic = mlMSIcon(r);
          var last = j==="relance" ? '<span class="ml-pill" style="'+ML_PILL.acc+'"><span class="av-spin"></span>relevé en cours</span>' : j==="attente" ? pill("neu", "en attente…") : j==="ko" ? pill("bad", "✕ échec du relevé")
            : ({ok:pill("ok", "✓ réussi"), fail:pill("bad", "✕ échec"), down:pill("bad", "✕ injoignable"), na:pill("acc", "! stats non lues"), off:pill("neu", "collecte désactivée"), wait:pill("neu", "en attente de collecte")})[s];
          var icon = j==="icone" ? '<span class="ml-pill" style="'+ML_PILL.acc+'"><span class="av-spin"></span>recherche</span>' : ic===true ? pill("ok", "présente") : ic===false ? pill("acc", "absente") : '<span class="ml-lab">…</span>';
          return '<div role="row" class="ml-srow ml-crow'+(mlMS.sel[r.slug] ? " ml-mssel" : "")+'" tabindex="0" data-fiche="'+n+'" aria-label="Régler '+n+'" style="grid-template-columns:'+cols+'">'
            + '<span><input type="checkbox" class="ml-mscb" data-msel="'+mlEsc(r.slug)+'"'+(mlMS.sel[r.slug] ? " checked" : "")+' aria-label="Sélectionner '+n+'"></span>'
            + '<span class="ml-scell">'+mlAvatar(r.name)+'<span class="ml-sname"><span class="ml-sn">'+n+'</span><span class="ml-sline">'+(t.visible===false ? "masqué" : "affiché")+'</span></span></span>'
            + '<span>'+mlSw(!r.off, 'data-x="col" data-slug="'+mlEsc(r.slug)+'" data-n="'+n+'"', "Collecte de "+r.name)+'</span>'
            + '<span>'+mlSw(t.visible, 'data-k="visible" data-n="'+n+'"', "Afficher "+r.name)+'</span>'
            + '<span>'+mlStepper(r.name, t.min)+'</span>'
            + '<span>'+mlSw(t.ratioAlert, 'data-k="ratioAlert" data-n="'+n+'"', "Alerte ratio "+r.name)+'</span>'
            + '<span>'+mlSw(t.downAlert, 'data-k="downAlert" data-n="'+n+'"', "Alerte site injoignable "+r.name)+'</span>'
            + '<span class="ml-mslast">'+last+'<span class="ml-lab ml-small">'+(r.st && r.st.last_ok ? "réussi le "+mlEsc(fmtDate(r.st.last_ok)) : "")+'</span></span>'
            + '<span>'+icon+'</span>'
            + '<span class="ml-msacts"><button class="ml-ico ml-xs" type="button" data-msone="relancer" data-slug="'+mlEsc(r.slug)+'" title="Relancer le relevé" aria-label="Relancer le relevé de '+n+'"'+(r.off || mlMS.busy ? " disabled" : "")+'>'+ML_RLD+'</button>'
            + '<button class="ml-ico ml-xs" type="button" data-msone="icone" data-slug="'+mlEsc(r.slug)+'" title="Chercher l\'icône" aria-label="Chercher l\'icône de '+n+'"'+(mlMS.busy ? " disabled" : "")+'>'+ML_IMG+'</button>'
            + '<button class="ml-ico ml-xs" type="button" data-fiche="'+n+'" title="Réglages" aria-label="Réglages de '+n+'">'+ML_GEAR+'</button></span></div>'; }).join("")
        : '<div class="ml-lab" style="padding:18px">Aucun site pour ce filtre.</div>')
      + '</div></div></section><p class="av-hint">Les relevés se relancent un site à la fois, pour ne pas solliciter les trackers. Les réglages détaillés d\'un site (statistiques, courbes, page, connexion) sont dans sa fiche : clique son nom.</p>';
    body.innerHTML = H;
    var vis = rows.map(function(r){ return r.slug; }), nsel = vis.filter(function(s){ return mlMS.sel[s]; }).length, ab = body.querySelector("#ml-msall");
    if(ab){ ab.checked = vis.length && nsel===vis.length; ab.indeterminate = nsel > 0 && nsel < vis.length; }
    if(hadFocus){ var q = body.querySelector("#ml-msq"); q.focus(); try{ q.setSelectionRange(pos, pos); }catch(_){} }
    mlMSBar();
  };
  var mlMSBulk = el('<div class="ml-msbulk" hidden role="toolbar" aria-label="Actions sur la sélection"><b id="ml-mscount"></b>'
    + '<button class="ml-chip ml-sm on" type="button" data-msb="relancer">'+ML_RLD+'Relancer le relevé</button><button class="ml-chip ml-sm" type="button" data-msb="icones">'+ML_IMG+'Chercher les icônes</button>'
    + '<label class="ml-lab" style="display:inline-flex;align-items:center;gap:6px"><input type="checkbox" id="ml-msforce" class="ml-mscb"> forcer (remplacer celles déjà présentes)</label><span class="ml-vsep" aria-hidden="true"></span>'
    + '<button class="ml-chip ml-sm" type="button" data-msb="on">Activer la collecte</button><button class="ml-chip ml-sm" type="button" data-msb="off">Désactiver</button>'
    + '<button class="ml-chip ml-sm" type="button" data-msb="show">Afficher</button><button class="ml-chip ml-sm" type="button" data-msb="hide">Masquer</button><span style="flex-grow:1"></span><button class="ml-chip ml-sm" type="button" data-msb="clear">Désélectionner</button></div>');
  document.body.appendChild(mlMSBulk);
  function mlMSSel(){ var all = mlAllRows(); return all.filter(function(r){ return mlMS.sel[r.slug]; }); }
  function mlMSBar(){ var n = mlMSSel().length, on = n > 0 && mlPage()==="configuration" && mlCfgTab()==="ml-sites" && !mlCfgSite;
    mlMSBulk.hidden = !on; document.body.classList.toggle("ml-msmode", on);
    mlMSBulk.querySelector("#ml-mscount").textContent = n+" site"+(n>1?"s":"")+" sélectionné"+(n>1?"s":"");
    mlMSBulk.querySelectorAll("[data-msb]").forEach(function(b){ if(b.getAttribute("data-msb")!=="clear") b.disabled = mlMS.busy; }); }
  mlRouteHooks.push(function(){ mlMSBar(); });
  function mlMSQueue(list, kind){   // un site à la fois
    if(!list.length || mlMS.busy) return; mlMS.busy = true; list.forEach(function(r){ mlMS.job[r.slug] = kind==="relancer" ? "attente" : ""; }); mlCfgSites();
    var force = !!(mlMSBulk.querySelector("#ml-msforce") || {}).checked, ok = 0;
    (function next(k){
      if(k >= list.length){ mlMS.busy = false; if(kind==="icone"){ iconBust = Date.now(); mlMS.icon = {}; } refresh(true); mlHistLoad(true);
        mlToast(kind==="relancer" ? ok+" relevé"+(ok>1?"s":"")+" relancé"+(ok>1?"s":"")+" sur "+list.length : ok+" icône"+(ok>1?"s":"")+" récupérée"+(ok>1?"s":"")+" sur "+list.length); return mlCfgSites(); }
      var r = list[k]; mlMS.job[r.slug] = kind==="relancer" ? "relance" : "icone"; mlCfgSites();
      var done = function(good){ mlMS.job[r.slug] = good ? "" : (kind==="relancer" ? "ko" : ""); if(good) ok++; next(k+1); };
      if(kind==="relancer"){
        post("/revisit", {slug:r.slug}, 15000).then(function(j){
          if(!j || !j.ok) return done(false);
          (function poll(n){ fetch("/revisitstate?slug="+encodeURIComponent(r.slug), {credentials:"same-origin"}).then(function(x){ return x.json(); }).then(function(s){
            if(s && s.running && n < 80) return setTimeout(function(){ poll(n+1); }, 3000); refresh(true); done(true); }).catch(function(){ done(true); }); })(0);
        }).catch(function(){ done(false); });
      } else {
        var dom = siteDomain(r.site || {}); if(!dom) return done(false);
        post("/favsync", {targets:[{slug:r.name.toLowerCase(), domain:dom}], force:force}, 60000).then(function(j){ var x = j && j.ok && j.results && j.results[0]; done(!!(x && x.ok)); }).catch(function(){ done(false); });
      }
    })(0);
  }
  sov.addEventListener("click", function(e){
    var t = e.target;
    if(t.matches && t.matches("input.ml-mscb")){ e.stopImmediatePropagation(); return; }   // une case ne doit pas ouvrir la fiche
    var b = t.closest && t.closest("[data-msf],[data-msone]"); if(!b || !sov.contains(b) || b.disabled) return; e.stopImmediatePropagation();
    if(b.hasAttribute("data-msf")){ mlMS.f = b.getAttribute("data-msf"); return mlCfgSites(); }
    var r = mlAllRows().filter(function(x){ return x.slug===b.getAttribute("data-slug"); })[0]; if(r) mlMSQueue([r], b.getAttribute("data-msone")==="relancer" ? "relancer" : "icone");
  }, true);
  sov.addEventListener("change", function(e){
    var t = e.target; if(!t.classList || !t.classList.contains("ml-mscb") || t.id==="ml-msforce") return;
    if(t.id==="ml-msall"){ mlAllRows().filter(function(r){ return mlMSMatch(r); }).forEach(function(r){ if(t.checked) mlMS.sel[r.slug] = true; else delete mlMS.sel[r.slug]; }); }
    else { var s = t.getAttribute("data-msel"); if(t.checked) mlMS.sel[s] = true; else delete mlMS.sel[s]; }
    mlCfgSites();
  });
  sov.addEventListener("input", function(e){ if(e.target.id==="ml-msq"){ mlMS.q = e.target.value.trim().toLowerCase(); mlCfgSites(); } });
  mlMSBulk.addEventListener("click", function(e){
    var b = e.target.closest("[data-msb]"); if(!b || b.disabled) return; var a = b.getAttribute("data-msb"), sel = mlMSSel();
    if(a==="clear"){ mlMS.sel = {}; return mlCfgSites(); }
    if(a==="relancer") return mlMSQueue(sel.filter(function(r){ return !r.off; }), "relancer");
    if(a==="icones") return mlMSQueue(sel, "icone");
    if(a==="show" || a==="hide"){ if(!mlUi.trackers || typeof mlUi.trackers!=="object") mlUi.trackers = {}; sel.forEach(function(r){ var x = mlUi.trackers[r.name] || {}; x.visible = a==="show"; mlUi.trackers[r.name] = x; }); mlSave(); mlApply(); mlCfgSites(); mlToast(sel.length+" site"+(sel.length>1?"s":"")+(a==="show" ? " affichés" : " masqués")); return; }
    var want = a==="on", todo = sel.filter(function(r){ return want ? r.off : !r.off; });
    (function next(k){ if(k >= todo.length){ refresh(true); mlToast(todo.length+" site"+(todo.length>1?"s":"")+" : collecte "+(want ? "activée" : "désactivée")); return; }
      post("/toggle", {slug:todo[k].slug}, 15000).then(function(){ next(k+1); }).catch(function(){ next(k+1); }); })(0);
  });
  mlDataHooks.push(function(){ if(mlPage()==="configuration" && mlCfgTab()==="ml-sites" && !mlCfgSite && !mlMS.busy) mlCfgSites(); });


  /* ================= v193 : RELEVÉ RATÉ : LE DIRE CLAIREMENT =================
     Le journal de la visite (fin, caviardé) s'affiche sous l'erreur, avec les causes courantes : 2FA (un code ne sert
     qu'une fois : attendre ~1 min après une collecte), session expirée, Cloudflare ; « Relever la page habituelle »
     quand une page de statistiques séparée est indiquée. */
  var _mlpFetch90 = mlpFetch;
  mlpFetch = function(){
    if(!P || P.api) return _mlpFetch90();
    var u = (mlPick.querySelector("#mlp-url") || {}).value; P.url = (u || "").trim(); P.busy = true; P.err = ""; P.log = ""; P.sel = null; P.msg = null; mlpRender();
    var body = {slug:P.slug}; if(P.url) body.extra_url = P.url; var my = P;
    post("/inspect", body, 200000).then(function(j){
      if(P!==my) return; P.busy = false;
      if(!j || !j.ok || !j.content){ P.err = (j && j.error) || "Rien relevé."; P.log = (j && j.log) || ""; P.html = ""; return mlpRender(); }
      var c = String(j.content);
      if(/^\s*[\[{]/.test(c)){ P.err = "La page relevée est du JSON (API du site) : la sélection à la souris ne s'applique pas, utilise l'inspecteur."; P.html = ""; return mlpRender(); }
      P.html = c; mlpRender(); mlpFrame.srcdoc = mlpSanitize(c); if(j.truncated) P.msg = {ok:false, t:"Page très longue : seul le début a été relevé."}; mlpRender();
    }).catch(function(){ if(P!==my) return; P.busy = false; P.err = "Service injoignable."; mlpRender(); });
  };
  var _mlpRender90 = mlpRender;
  mlpRender = function(){
    _mlpRender90(); if(!P || P.api || P.html || !P.err || P.busy) return;
    mlpEmpty.innerHTML = '<div class="ml-pkerr"><p class="bad"><b>La visite n\'a pas atteint la page.</b> Malinois ne s\'est pas connecté au site cette fois-ci.</p>'
      + '<ul><li><b>Code 2FA</b> : un code ne sert qu\'une fois. Si une collecte ou un relevé vient d\'avoir lieu, attends une minute puis relève de nouveau.</li>'
      + '<li><b>Session expirée</b> (site à cookies) : réimporte les cookies dans « Connexion et identifiants ».</li>'
      + '<li><b>Cloudflare ou captcha</b> : la connexion par cookies est souvent la seule qui passe.</li></ul>'
      + '<div class="ml-chips" style="justify-content:center">'+(P.url ? '<button class="ml-chip" type="button" data-p2="home">Relever la page habituelle (sans adresse)</button>' : "")+'<button class="ml-chip on" type="button" data-p="fetch">Relever de nouveau</button></div>'
      + (P.log ? '<details class="ml-wlog" open><summary>Journal de la visite</summary><pre>'+mlEsc(P.log)+'</pre></details>' : "")+'</div>';
  };
  mlPick.addEventListener("click", function(e){ var t = e.target.closest('[data-p2="home"]'); if(!t || !P) return; var i = mlPick.querySelector("#mlp-url"); if(i) i.value = ""; P.url = ""; mlpFetch(); });

  /* ================= v194 : COULEURS DE LA CLOCHE DANS LE TABLEAU « ÉVÉNEMENTS ET CANAUX » =================
     Une colonne « Couleur » juste après « Cloche » : le trait de chaque information dans la cloche se règle sur la
     ligne de son événement. Plus de carte séparée. */
  var _mlEvRender100 = mlEvRender;
  mlEvRender = function(){
    _mlEvRender100();
    var head = mlNBox.querySelector(".ml-nrowh"); if(!head) return;
    head.children[1].insertAdjacentHTML("afterend", '<span>Couleur</span>');
    var types = ML_BTYPES.map(function(t){ return t[0]; });
    mlNBox.querySelectorAll(".ml-nrow:not(.ml-nrowh)").forEach(function(row, i){
      var r = ML_NROWS[i], k = r && r[0], cell = row.children[1];
      if(!cell) return;
      cell.insertAdjacentHTML("afterend", k && types.indexOf(k) >= 0
        ? '<span role="cell"><label class="ml-ncol2" title="Couleur dans la cloche"><input type="color" data-bcol="'+k+'" value="'+mlBCol(k)+'" aria-label="Couleur dans la cloche : '+mlEsc(r[1])+'"></label></span>'
        : '<span role="cell" class="ml-lab">—</span>');
    });
    var foot = mlNBox.querySelector(":scope > span.ml-lab:last-child");
    if(foot && !mlNBox.querySelector("[data-bcreset]")) foot.insertAdjacentHTML("afterend", '<div style="padding:0 22px 18px"><button class="ml-chip ml-sm" type="button" data-bcreset="1">Couleurs par défaut</button></div>');
  };
  sov.addEventListener("click", function(e){ if(e.target.closest && e.target.closest("[data-bcreset]")) setTimeout(function(){ mlEvRender(); }, 0); });
  if(mlCfgTab()==="alertes") mlEvRender();

  /* ================= v195 : MODE AVANCÉ (RÉGLAGE) ET PAGE « ALERTES ET NOTIFICATIONS » PLUS LISIBLE =================
     Mode avancé, désactivé par défaut (Mon dashboard → Apparence) : les outils techniques que le sélecteur et
     l'assistant remplacent n'apparaissent que s'il est activé (inspecteur d'expressions, réglages avancés de l'ajout,
     modèle des messages, champs surveillés, CSS personnalisé, réglage précis de la collecte).
     Notifications : section « Canaux » avec « Tester tous les canaux actifs », un état par canal, champs repliés une
     fois le canal configuré (« Modifier » les rouvre). */
  function mlAdv(){ return !!(mlUi && mlUi.advanced); }
  function mlAdvApply(){ document.documentElement.classList.toggle("ml-simple", !mlAdv()); }
  
  mlApply_suite.push(function(r){  mlAdvApply(); return r; });
  mlAdvApply();
  // l'interrupteur, dans Mon dashboard → Apparence
  
  mlCfgRender_suite.push(function(_r){  if(mlCfgTab()!=="apparence") return;
    var sec = sov.querySelector('section[data-sec="apparence"]'); if(!sec || sec.querySelector("[data-advsw]")) return;
    var host = sec.querySelector(".ml-appcard") || sec;
    host.insertAdjacentHTML("beforeend", '<div class="ml-trow ml-advrow"><span><b>Mode avancé</b><span class="ml-lab">Affiche les outils techniques : inspecteur d\'expressions, réglages avancés de l\'ajout d\'un site, modèle des messages, champs surveillés, CSS personnalisé, réglage précis de la collecte. Le sélecteur sur la page et l\'assistant suffisent en temps normal.</span></span>'+mlSw(mlAdv(), 'data-advsw="1"', "Mode avancé")+'</div>'); });
  sov.addEventListener("click", function(e){ var t = e.target.closest("[data-advsw]"); if(!t) return; e.stopImmediatePropagation();
    mlUi.advanced = !mlAdv(); mlSave(); mlAdvApply(); t.setAttribute("aria-checked", String(mlAdv())); mlToast(mlAdv() ? "Mode avancé activé" : "Mode avancé désactivé"); }, true);

  // ---------- Alertes et notifications ----------
  function mlChanState(ch){
    var c = (alertsCfg && alertsCfg[ch]) || {};
    var conf = ch==="email" ? !!(c.host && c.to) : ch==="telegram" ? !!(c.token_set && c.chat_id) : ch==="webhook" ? !!c.url : true;
    return {on:!!c.enabled, conf:conf};
  }
  var mlChanOpen = {};
  function mlChanDecor(){
    var sec = sov.querySelector('section[data-sec="alertes"]'); if(!sec) return;
    var first = sec.querySelector(".ml-chan");
    if(first && !sec.querySelector(".ml-chtitle")){
      var all = SQ("#al-test"), wrap = all && all.parentNode;
      var head = el('<div class="ml-chtitle"><div><h3 class="ml-h3" style="font-size:20px">Canaux</h3><span class="ml-lab">Où partent les notifications. Les champs se replient une fois le canal configuré.</span></div></div>');
      if(all) head.appendChild(all);
      first.parentNode.insertBefore(head, first);
      if(wrap && !wrap.children.length) wrap.remove();
      var msg = SQ("#al-msg"); if(msg) head.insertAdjacentElement("afterend", msg);
    }
    [["email","#al-em-on"],["telegram","#al-tg-on"],["webhook","#al-wh-on"],["browser","#al-br-on"]].forEach(function(x){
      var i = sec.querySelector(x[1]), card = i && i.closest(".ml-chan"); if(!card) return;
      var st = x[0]==="browser" ? {on:!!(alertsCfg && alertsCfg.browser && alertsCfg.browser.enabled), conf:true} : mlChanState(x[0]);
      var head = card.querySelector(".ml-chanh"), title = head && head.querySelector(".ml-h3"); if(!title) return;
      var pill = card.querySelector(".ml-chpill"); if(!pill){ pill = el('<span class="ml-pill ml-chpill"></span>'); title.insertAdjacentElement("beforebegin", pill); }
      var lab = !st.conf ? ["à configurer", ML_PILL.acc] : st.on ? ["actif", "background:var(--m-ok-bg);color:var(--m-ok)"] : ["inactif", ML_PILL.neu];
      pill.textContent = lab[0]; pill.setAttribute("style", lab[1]);
      var fold = x[0]!=="browser" && st.conf && !mlChanOpen[x[0]];
      card.classList.toggle("ml-chfold", fold);
      var c0 = (alertsCfg && alertsCfg[x[0]]) || {}, sum = card.querySelector(".ml-chsum");
      var stext = x[0]==="email" ? (c0.host || "")+(c0.to ? " → "+c0.to : "") : x[0]==="telegram" ? (c0.chat_id ? "discussion "+c0.chat_id : "") : x[0]==="webhook" ? String(c0.url || "").replace(/^https?:\/\//, "").split("/")[0] : "";
      if(fold && stext){ if(!sum){ sum = el('<span class="ml-lab ml-chsum"></span>'); head.insertAdjacentElement("afterend", sum); } sum.textContent = stext; } else if(sum) sum.remove();
      var btn = card.querySelector(".ml-chedit");
      if(x[0]!=="browser" && st.conf){ if(!btn){ btn = el('<button class="ml-chip ml-sm ml-chedit" type="button"></button>'); btn.setAttribute("data-chedit", x[0]); card.appendChild(btn); } btn.textContent = fold ? "Modifier" : "Replier"; }
      else if(btn) btn.remove();
    });
  }
  sov.addEventListener("click", function(e){ var t = e.target.closest("[data-chedit]"); if(!t) return; var k = t.getAttribute("data-chedit"); mlChanOpen[k] = !mlChanOpen[k]; mlChanDecor(); });
  var _fillAlerts110 = fillAlerts;
  fillAlerts = function(){ var r = _fillAlerts110.apply(this, arguments); try{ mlChanDecor(); }catch(e){} return r; };
  
  mlCfgRender_suite.push(function(_r){  if(mlCfgTab()==="alertes") mlChanDecor(); });
  mlChanDecor();


  /* ================= v195 : PAGE D'UN SITE : CHOISIR SUR PLACE LES STATISTIQUES ET LES COURBES =================
     « Personnaliser » (en-tête de la page) ouvre deux rangées de choix : les statistiques affichées en tuiles
     (y compris celles ajoutées) et les courbes tracées. Réglage propre à chaque site, comme dans la fiche. */
  var mlPersOpen = false;
  
  mlSiteRender_suite.push(function(res){ var name = mlSitePg.getAttribute("data-name"), grid = mlSitePg.querySelector(".ml-grid"); if(!name || !grid) return res;
    var r = mlAllRows().filter(function(x){ return x.name===name; })[0], sh = mlSheet(name); if(!r) return res;
    var oth = (r.oth || []).map(function(s){ return s.slice(0, s.indexOf(":")).trim(); }).filter(Boolean);
    var tiles = ML_TILES.filter(function(t){ return t[0]!=="autres"; }).map(function(t){ return '<button class="ml-chip ml-sm" type="button" data-ptile="'+t[0]+'" aria-pressed="'+!!sh.tiles[t[0]]+'">'+t[1]+'</button>'; }).join("")
      + oth.map(function(k){ return '<button class="ml-chip ml-sm" type="button" data-pxtile="'+mlEsc(k)+'" aria-pressed="'+(sh.xtiles[k]!==false)+'">'+mlEsc(mlStatLabel(k))+'</button>'; }).join("");
    var curves = ["upload","download","ratio","bonus","seeding","bufferbytes"].concat(oth).map(function(k){ return '<button class="ml-chip ml-sm" type="button" data-pcurve="'+mlEsc(k)+'" aria-pressed="'+(sh.curves.indexOf(k) >= 0)+'">'+mlEsc(mlStatLabel(k))+'</button>'; }).join("");
    var box = el('<details class="ml-card ml-spers"'+(mlPersOpen ? " open" : "")+'><summary><b>Personnaliser</b><span class="ml-lab">statistiques affichées et courbes de ce site</span></summary>'
      + '<span class="ml-lab">Statistiques affichées</span><div class="ml-chips" role="group" aria-label="Statistiques affichées">'+tiles+'</div>'
      + '<span class="ml-lab">Courbes tracées</span><div class="ml-chips" role="group" aria-label="Courbes tracées">'+curves+'</div>'
      + '<span class="ml-lab">L\'ordre et la place des blocs se règlent avec « Disposer ».</span></details>');
    grid.parentNode.insertBefore(box, grid);
    return res;
  });
  mlSitePg.addEventListener("toggle", function(e){ if(e.target.classList && e.target.classList.contains("ml-spers")) mlPersOpen = e.target.open; }, true);
  mlSitePg.addEventListener("click", function(e){
    var t = e.target.closest("button[data-ptile],button[data-pxtile],button[data-pcurve]"); if(!t || !mlSitePg.contains(t)) return; e.stopImmediatePropagation();
    var name = mlSitePg.getAttribute("data-name"), k;
    if((k = t.getAttribute("data-ptile"))) mlSheetPut(name, function(o){ o.tiles = Object.assign({}, o.tiles); o.tiles[k] = !o.tiles[k]; });
    else if((k = t.getAttribute("data-pxtile"))) mlSheetPut(name, function(o){ o.xtiles = Object.assign({}, o.xtiles); o.xtiles[k] = o.xtiles[k]===false; });
    else { k = t.getAttribute("data-pcurve"); mlSheetPut(name, function(o){ var c = (o.curves || []).slice(), i = c.indexOf(k); if(i >= 0) c.splice(i, 1); else c.push(k); o.curves = c; }); }
    mlPersOpen = true; mlSiteRender();
  }, true);

  /* ================= v196 : ÉCRAN D'ENREGISTREMENT (enregistrer, récupérer, valider, revenir) =================
     Commun aux statistiques enregistrées (sélecteur, page et API) et aux modifications validées dans la fenêtre
     « Connexion et identifiants » (ou un ajout par cette fenêtre) : 1. enregistrement, 2. une visite du site pour
     récupérer les infos (suivie jusqu'au bout), 3. validation (le relevé est-il bon ?), 4. retour à la page d'avant. */
  var mlSF = el('<div class="ml-sflow" hidden role="dialog" aria-modal="true" aria-labelledby="ml-sft"><div class="ml-sfcard"><img class="ml-sffil" src="malinois-filigrane.webp" alt="" aria-hidden="true">'
    + '<h2 class="ml-h3" id="ml-sft"></h2><ol class="ml-sfsteps"></ol><div class="ml-sfbar"><span></span></div><p class="ml-lab ml-sfmsg" aria-live="polite"></p><div class="ml-sfact"></div></div></div>');
  document.body.appendChild(mlSF);
  var ML_SFS = ["Enregistrement en cours", "Récupération des infos sur le site", "Validation", "Retour à la page précédente"];
  function mlSFDraw(st){
    mlSF.querySelector(".ml-sfsteps").innerHTML = ML_SFS.map(function(l, i){ var s = st.s[i] || "wait";
      return '<li class="'+s+'"><span class="ml-sfi" aria-hidden="true">'+(s==="ok" ? "✓" : s==="ko" ? "✕" : s==="warn" ? "!" : s==="run" ? '<span class="av-spin"></span>' : (i+1))+'</span><span>'+l+(st.d[i] ? '<small>'+mlEsc(st.d[i])+'</small>' : "")+'</span></li>'; }).join("");
    var done = st.s.filter(function(x){ return x==="ok" || x==="warn"; }).length; mlSF.querySelector(".ml-sfbar span").style.width = Math.round(done / 4 * 100)+"%";
  }
  /* o = {title, slug, name, save: () => Promise<{ok, error, slug}>, back: fonction (retour), revisit: true par défaut} ; renvoie la promesse de save */
  function mlSaveFlow(o){
    var st = {s:["run"], d:[]}, fin = function(msg, bad){ mlSF.querySelector(".ml-sfmsg").textContent = msg || ""; mlSF.querySelector(".ml-sfact").innerHTML = bad ? '<button class="ml-chip on" type="button" data-sfclose="1">Fermer</button>' : ""; if(bad){ var b = mlSF.querySelector("[data-sfclose]"); if(b) b.focus(); } };
    mlSF.querySelector("#ml-sft").textContent = o.title; mlSF.hidden = false; document.body.classList.add("ml-sfon"); fin(""); mlSFDraw(st);
    var p = o.save();
    p.then(function(j){
      if(!j || !j.ok){ st.s[0] = "ko"; st.d[0] = (j && j.error) || "refusé par le serveur"; mlSFDraw(st); return fin("Rien n'a été modifié. Corrige puis réessaie.", true); }
      st.s[0] = "ok"; st.d[0] = "réglages enregistrés"; var slug = j.slug || o.slug;
      if(o.revisit===false || !slug){ st.s[1] = "ok"; st.d[1] = o.noVisit || "pas de visite nécessaire"; return valider(slug); }
      st.s[1] = "run"; mlSFDraw(st);
      var wait = o.totp ? (31 - Math.floor(Date.now() / 1000) % 30) : 0;   // 2FA : un code ne sert qu'une fois, on attend le suivant
      (function tick(w){ if(w > 0){ st.d[1] = "attente du prochain code 2FA : "+w+" s"; mlSFDraw(st); return setTimeout(function(){ tick(w-1); }, 1000); } st.d[1] = "une visite, avec la session du site"; mlSFDraw(st); go(); })(wait);
      function go(){ post("/revisit", {slug:slug}, 15000).then(function(r){
        if(!r || !r.ok){ st.s[1] = "warn"; st.d[1] = "visite non lancée : elle se fera à la prochaine collecte"; return valider(slug); }
        (function poll(n){ fetch("/revisitstate?slug="+encodeURIComponent(slug), {credentials:"same-origin"}).then(function(x){ return x.json(); }).then(function(s){
          if(s && s.running && n < 80){ st.d[1] = "visite en cours… "+(n*3)+" s"; mlSFDraw(st); return setTimeout(function(){ poll(n+1); }, 3000); }
          st.s[1] = n >= 80 ? "warn" : "ok"; st.d[1] = n >= 80 ? "toujours en cours : les valeurs arriveront ensuite" : "visite terminée"; valider(slug); }).catch(function(){ st.s[1] = "warn"; st.d[1] = "suivi impossible"; valider(slug); }); })(0);
      }).catch(function(){ st.s[1] = "warn"; st.d[1] = "visite non lancée"; valider(slug); }); }
    }).catch(function(){ st.s[0] = "ko"; st.d[0] = "service injoignable"; mlSFDraw(st); fin("Rien n'a été modifié.", true); });
    function valider(slug){
      st.s[2] = "run"; mlSFDraw(st);
      Promise.all([fetch("/sites", {credentials:"same-origin"}).then(function(r){ return r.json(); }).catch(function(){ return null; }), fetch("status.json?_="+Date.now()).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })]).then(function(res){
        if(res[0] && res[1]){ try{ mlData((res[0] && res[0].sites) || [], res[1] || {}); }catch(e){} }
        var r = mlAllRows().filter(function(x){ return x.slug===slug || x.name===o.name; })[0];
        if(!r || !r.st){ st.s[2] = "warn"; st.d[2] = "pas encore de relevé pour ce site"; }
        else if(r.ok){ var vals = Object.keys(parseStats(r.st.stats)).filter(function(k){ var v = parseStats(r.st.stats)[k]; return v && !/^n\/?a$/i.test(String(v).trim()); }).length;
          st.s[2] = vals ? "ok" : "warn"; st.d[2] = vals ? "connecté, "+vals+" valeur"+(vals>1?"s":"")+" lue"+(vals>1?"s":"") : "connecté, mais aucune valeur lue"; }
        else { st.s[2] = "ko"; st.d[2] = "le site a refusé la visite : "+((r.st && r.st.msg) || "échec"); }
        mlSFDraw(st);
        if(st.s[2]==="ko") return fin("Les réglages sont enregistrés, mais la visite a échoué : vérifie la connexion du site.", true);
        st.s[3] = "run"; mlSFDraw(st);
        setTimeout(function(){ st.s[3] = "ok"; mlSFDraw(st); setTimeout(function(){ mlSFClose(); if(o.back) o.back(); refresh(true); mlHistLoad(true); }, 500); }, 700);
      });
    }
    return p;
  }
  function mlSFClose(){ mlSF.hidden = true; document.body.classList.remove("ml-sfon"); }
  mlSF.addEventListener("click", function(e){ if(e.target.closest("[data-sfclose]")){ mlSFClose(); refresh(true); } });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && !mlSF.hidden && mlSF.querySelector("[data-sfclose]")){ e.stopImmediatePropagation(); mlSFClose(); } }, true);

  // ---------- sélecteur : enregistrer passe par l'écran ----------
  var _mlpOpen130 = mlpOpen;
  mlpOpen = function(slug, name, opt){ _mlpOpen130(slug, name, opt); if(!P) return; var my = P;
    mlSiteGet(slug).then(function(j){ if(P===my) P.totp = !!(j && (j.totp_set || (j.site && j.site.totp_set))); }).catch(function(){}); };
  var _mlpSave130 = mlpSave;
  mlpSave = function(){
    if(!P || P.wiz) return _mlpSave130();
    var obj = {}, my = P; Object.keys(P.rules).forEach(function(k){ obj[k] = P.rules[k]; });
    var payload = P.api ? {slug:P.slug, extra_url:"", stats_json:obj} : (P.url ? {slug:P.slug, extra_url:P.url, extra_stats:obj} : {slug:P.slug, extra_url:"", stats:obj});
    P.dirty = false; mlpClose();
    mlSaveFlow({title:"Statistiques de « "+my.name+" »", slug:my.slug, name:my.name, totp:!!my.totp, save:function(){ return post("/sitestats", payload, 15000); }, back:function(){ mlCfgRender(); if(mlPage()==="site") mlSiteRender(); }});
  };
  // ---------- fenêtre « Connexion et identifiants » (ou ajout par cette fenêtre) ----------
  var _post130 = post;
  post = function(url, obj, t){
    if(url==="/confirm" && !(W && W.screen==="create") && ov.classList.contains("open")){
      var nm = (Q("#av-name") || {}).value || (obj && obj.slug) || "site";
      return mlSaveFlow({title:(obj && obj.original_slug ? "Modification de « " : "Ajout de « ")+nm+" »", slug:obj && obj.slug, name:nm, revisit:false, noVisit:"relevé du test de connexion (pas de seconde connexion)", save:function(){ return _post130(url, obj, t); },
        back:function(){ if(mlPage()==="configuration") mlCfgRender(); if(mlPage()==="site") mlSiteRender(); }});
    }
    return _post130(url, obj, t);
  };


  /* ================= v197 : ÉDITER UN SITE NE DÉCLENCHE PAS D'ALERTE (SAUF UN ÉCHEC FINAL) =================
     Le serveur note chaque édition (test de connexion, statistiques, capture de la page, validation) dans
     data/edits.json et la renvoie avec /history. Dans la cloche (et donc les notifications du navigateur), un
     changement d'état d'un site entre une minute avant et dix minutes après une édition n'est pas signalé :
     ni « échec de visite » intermédiaire, ni « de retour à la normale ». Seul un échec qui reste le dernier
     état du site l'est. Côté serveur, le « retour à la normale » n'est pas envoyé (e-mail, Telegram, webhook). */
  function mlEditQuiet(name, d){
    var t = d.getTime();
    return (mlEdits[name] || []).some(function(s){ var m = mlDate(s); if(!m) return false; var x = m.getTime(); return t >= x - 60e3 && t <= x + 10*60e3; });
  }
  var _mlFeed197 = mlFeed;
  mlFeed = function(){
    var out = _mlFeed197.apply(this, arguments), last = {};
    var ETAT = {echec:1, down:1, recovery:1};
    out.forEach(function(e){ if(ETAT[e.type] && !(e.name in last)) last[e.name] = e; });   // trié du plus récent au plus ancien
    return out.filter(function(e){
      if(!ETAT[e.type] || !e.d || !mlEditQuiet(e.name, e.d)) return true;
      return e.type!=="recovery" && last[e.name]===e;   // l'échec final reste signalé
    });
  };

  /* ================= v197 : FICHE EN ICÔNES, SÉLECTEUR PRÉ-REMPLI, PAGE DU SITE EN BLOCS SÉPARÉS =================
     - fiche d'un site : « page du site » et « vrai site » deviennent des icônes dans l'en-tête ; les actions sont des
       tuiles à icône (libellé court, intitulé complet en infobulle) ; plus de doublons ;
     - sélecteur : l'adresse de la page lue par la collecte est inscrite d'office et la page se charge à l'ouverture
       (une seule visite, comme un clic sur « Relever ») ;
     - page du site : chaque statistique et chaque courbe est un bloc à part, que « Disposer » déplace et
       redimensionne un par un (plus de bandeau « Chiffres clés » ni « Courbes »). */
  var ML_FI = {
    chart:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    ext:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };
  var ML_FSHORT = {visit:"Visiter", pick:"Statistiques", edit:"Connexion", inspect:"Inspecter", toggle:null, "delete":"Supprimer"};
  function mlIcoize(b, ico, lab){ b.classList.add("ml-icob"); b.setAttribute("title", lab); b.setAttribute("aria-label", lab); b.innerHTML = ico+'<span class="ml-vh">'+mlEsc(lab)+'</span>'; }
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var head = body.querySelector(".ml-fhead"); if(!head) return;
    var pg = head.querySelector('button[data-y="page"]'), real = head.querySelector("a[data-real]");
    var box = head.querySelector(".ml-fhicons"); if(!box){ box = el('<div class="ml-fhicons" role="group" aria-label="Accès rapides"></div>'); (pg || real) && (pg || real).parentNode.insertBefore(box, pg || real); }
    if(pg){ mlIcoize(pg, ML_FI.chart, "Ouvrir la page du site dans Malinois"); box.appendChild(pg); }
    if(real){ var host = (real.textContent || "").replace(/^Aller sur\s*/, "").trim(); mlIcoize(real, ML_FI.ext, "Aller sur "+host+" (nouvel onglet)"); box.appendChild(real); }
    // actions : tuiles à icône, sans les doublons de l'en-tête
    var card = Array.prototype.slice.call(body.querySelectorAll(".ml-fiche .ml-card")).filter(function(c){ var h = c.querySelector(":scope > .ml-h3"); return h && h.textContent==="Actions"; })[0];
    var chips = card && card.querySelector(":scope > .ml-chips"); if(!chips) return;
    chips.querySelectorAll('[data-y="page"],a[data-real]').forEach(function(x){ x.remove(); });
    chips.classList.add("ml-atiles");
    chips.querySelectorAll("button[data-y]").forEach(function(b){
      var y = b.getAttribute("data-y"), full = (b.textContent || "").trim(), svg = b.querySelector("svg");
      var short = y==="toggle" ? (/Réactiver/.test(full) ? "Réactiver" : "Désactiver") : (ML_FSHORT[y] || full);
      b.classList.add("ml-atile"); b.setAttribute("title", full); b.setAttribute("aria-label", full);
      b.innerHTML = (svg ? svg.outerHTML : "")+'<span>'+mlEsc(short)+'</span>';
      var s2 = b.querySelector("svg"); if(s2){ s2.setAttribute("width", "22"); s2.setAttribute("height", "22"); }
    });
  });

  // ---------- sélecteur : l'adresse de la page relevée est inscrite et la page se charge ----------
  var _mlpOpen197 = mlpOpen;
  mlpOpen = function(slug, name, opt){
    _mlpOpen197(slug, name, opt); if(!P || P.wiz) return; var my = P;
    mlSiteGet(slug).then(function(j){
      if(P!==my) return; var s = (j && j.ok && j.site) || {};
      my.url0 = String(s.verify_url || s.url || "").trim(); mlpRender();
      if(!my.busy && !my.html) mlpFetch();
    }).catch(function(){});
  };
  var _mlpRender197 = mlpRender;
  mlpRender = function(){ var r = _mlpRender197.apply(this, arguments);
    var u = mlPick.querySelector("#mlp-url"); if(u && P && !P.url && P.url0 && !u.value) u.value = P.url0;
    var l = mlPick.querySelector('label[for="mlp-url"]'); if(l && P && P.url0) l.textContent = "Adresse de la page des statistiques";
    return r; };
  var _mlpFetch197 = mlpFetch;
  mlpFetch = function(){ var u = mlPick.querySelector("#mlp-url"); if(u && P && P.url0 && u.value.trim()===P.url0) u.value = "";   // la page habituelle : pas une page à part
    return _mlpFetch197.apply(this, arguments); };

  // ---------- page du site : une statistique ou une courbe par bloc ----------
  mlFreeSite.o.minW = 2;
  var _mlFreeLabel197 = mlFreeSite.o.label;
  mlFreeSite.o.label = function(k){ var e = mlSitePg.querySelector('.ml-hb[data-k="'+k.replace(/"/g, '\\"')+'"]'); return (e && e.getAttribute("data-lab")) || _mlFreeLabel197(k); };
  function mlSlugK(s){ return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  
  mlSiteRender_suite.push(function(res){ var grid = mlSitePg.querySelector(".ml-grid"); if(!grid) return res;
    var tb = grid.querySelector(':scope > .ml-hb[data-k="tiles"]');
    if(tb){ tb.querySelectorAll(".ml-kpi").forEach(function(c){
        var lab = ((c.querySelector(".ml-lab") || {}).textContent || "").trim(), k = c.getAttribute("data-stat") || ML_CURVE_STD[lab] || mlSlugK(lab) || "x";
        var cell = el('<div class="ml-hb ml-hbt" style="--span:2"></div>'); cell.setAttribute("data-k", "t:"+k); cell.setAttribute("data-lab", lab || k);
        cell.appendChild(c); grid.insertBefore(cell, tb); });
      tb.remove(); }
    var cb = grid.querySelector(':scope > .ml-hb[data-k="curves"]');
    if(cb){ cb.querySelectorAll(".ml-curvec").forEach(function(c){
        var b = c.querySelector("[data-curve]"), k = b ? b.getAttribute("data-curve") : "x", lab = ((c.querySelector(".ml-cap b") || {}).textContent || k).trim();
        var cell = el('<div class="ml-hb ml-hbc" style="--span:6"><section class="ml-card ml-curvecard"></section></div>'); cell.setAttribute("data-k", "c:"+k); cell.setAttribute("data-lab", "Courbe : "+lab);
        cell.firstChild.setAttribute("aria-label", "Courbe : "+lab); while(c.firstChild) cell.firstChild.appendChild(c.firstChild); grid.insertBefore(cell, cb); });
      cb.remove(); }
    mlFreeSite.apply();
    return res;
  });


  /* ================= v198 : PROXYS PAR SITE =================
     Configuration → Connexions → Proxys : une bibliothèque de proxys (HTTP, HTTPS, SOCKS5 ; mot de passe gardé sur
     le serveur), un essai qui montre l'IP de sortie et le temps de réponse, et les sites qui passent par chacun.
     Fiche d'un site : « Connexion réseau » (directe ou un proxy). Un site rattaché à un proxy n'est jamais visité en
     direct : si le proxy ne répond pas, la visite est annulée et le relevé le dit. */
  var mlPx = null, mlPxMsg = {}, mlPxEdit = null, mlPxBusy = {};
  ML_GROUPS.forEach(function(g){ if(g.id==="connect"){ g.subs.push(["ml-proxys","Proxys et VPN"]); g.desc = "Radarr, Sonarr et les autres outils, clients torrent, proxys et VPN par lesquels passent tes sites."; } });
  (function(){
    var main = sov.querySelector(".cfg-main"), sec = el('<section class="cfg-sec" data-sec="ml-proxys"><h2>Proxys</h2><div class="ml-cfgbody"></div></section>');
    main.insertBefore(sec, main.querySelector('section[data-sec="alertes"]'));
  })();
  var mlPxWait = null, mlPxReq = false, mlPxOk = true;
  function mlPxLoad(then){   // v201 : une seule lecture en cours ; les rappels attendent la même réponse
    if(mlPxWait){ if(then) mlPxWait.push(then); return; }
    mlPxWait = then ? [then] : [];
    fetch("/proxies", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
      var w = mlPxWait; mlPxWait = null;
      if(j && j.ok){ mlPx = j.proxies || []; mlPxReq = !!j.require; mlPxOk = j.supported!==false; w.forEach(function(f){ try{ f(); }catch(e){} }); }
    }).catch(function(){ mlPxWait = null; });
  }
  function mlPxName(id){ var x = (mlPx || []).filter(function(p){ return p.id===id; })[0]; return x ? x.name : ""; }
  var ML_PXT = [["http","HTTP"],["https","HTTPS"],["socks5","SOCKS5"]];
  function mlPxWhen(iso){ var d = mlDate(iso); return d ? d.toLocaleDateString("fr-FR", {day:"numeric", month:"short"})+" à "+("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2) : ""; }
  // v231 : libellé d'un proxy ou d'un VPN dans les listes de choix (fiche, assistant, Mes sites)
  function mlPxLabel(p){ return (p.vpn ? "VPN" : "Proxy")+" « "+mlEsc(p.name)+" »"+(p.off ? " (désactivé : visites annulées)" : ""); }
  function mlCfgProxys(){
    var body = mlBody("ml-proxys"); if(!body) return;
    if(!mlPx){ body.innerHTML = '<span class="ml-lab">Lecture des proxys…</span>'; return mlPxLoad(mlCfgProxys); }
    var e = mlPxEdit, cur = e && e.id ? mlPx.filter(function(p){ return p.id===e.id; })[0] : null;
    var list = mlPx.map(function(p){
      var t = p.test, m = mlPxMsg[p.id];
      var st = !t ? ["pas encore essayé", ML_PILL.neu] : t.ok ? ["répond", "background:var(--m-ok-bg);color:var(--m-ok)"] : ["en échec", "background:var(--m-bad-bg);color:var(--m-bad)"];
      var res = !t ? "Essaie-le avant d'y rattacher un site." : t.ok ? "IP de sortie <b>"+mlEsc(t.ip)+"</b> · "+(t.ms!=null ? t.ms+" ms" : "")+" · essayé le "+mlPxWhen(t.at) : '<span style="color:var(--m-bad)">'+mlEsc(t.error || "échec")+'</span> · le '+mlPxWhen(t.at);
      return '<section class="ml-card ml-pxcard" data-px="'+mlEsc(p.id)+'"><div class="ml-cap" style="align-items:center"><h3 class="ml-h3">'+mlEsc(p.name)+' <span class="ml-lab" style="font-weight:400">· '+(ML_PXT.filter(function(x){ return x[0]===p.type; })[0] || ["","?"])[1]+'</span></h3><span class="ml-pill" style="'+st[1]+'">'+st[0]+'</span></div>'
        + '<span class="ml-lab ml-num">'+mlEsc(p.host)+':'+p.port+(p.user ? " · identifiant "+mlEsc(p.user)+(p.pass_set ? " · mot de passe enregistré" : "") : " · sans identifiant")+'</span>'
        + '<span class="ml-lab">'+(mlPxBusy[p.id] ? '<span class="av-spin"></span> essai en cours…' : res)+'</span>'
        + '<span class="ml-lab">'+(p.sites.length ? "Sites qui passent par lui : <b>"+p.sites.map(mlEsc).join(", ")+"</b>" : "Aucun site ne passe par lui.")+'</span>'
        + (m ? '<span class="ml-lab" role="status" style="color:'+(m.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(m.t)+'</span>' : "")
        + '<div class="ml-chips"><button class="ml-chip ml-sm" type="button" data-pxa="test"'+(mlPxBusy[p.id] ? " disabled" : "")+'>Essayer</button><button class="ml-chip ml-sm" type="button" data-pxa="edit">Modifier</button><button class="ml-chip ml-sm" type="button" data-pxa="del" style="color:var(--m-bad)">Supprimer</button></div></section>'; }).join("");
    var f = function(k, def){ return e && e[k]!==undefined ? e[k] : def; };
    var form = '<section class="ml-card ml-pxform"><h3 class="ml-h3">'+(cur ? "Modifier « "+mlEsc(cur.name)+" »" : "Ajouter un proxy")+'</h3><div class="ml-tcgrid">'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-px-name">Nom</label><input class="ml-inp" id="ml-px-name" data-pf="name" maxlength="60" autocomplete="off" placeholder="ex. Proxy maison" value="'+mlEsc(f("name", cur ? cur.name : ""))+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-px-type">Type</label><select class="ml-inp" id="ml-px-type" data-pf="type">'+ML_PXT.map(function(x){ return '<option value="'+x[0]+'"'+(f("type", cur ? cur.type : "http")===x[0] ? " selected" : "")+'>'+x[1]+'</option>'; }).join("")+'</select></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-px-host">Adresse (nom d\'hôte ou IP, sans http://)</label><input class="ml-inp" id="ml-px-host" data-pf="host" spellcheck="false" autocomplete="off" value="'+mlEsc(f("host", cur ? cur.host : ""))+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-px-port">Port</label><input class="ml-inp" id="ml-px-port" data-pf="port" inputmode="numeric" autocomplete="off" placeholder="ex. 1080" value="'+mlEsc(String(f("port", cur ? cur.port : "")))+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-px-user">Identifiant (facultatif)</label><input class="ml-inp" id="ml-px-user" data-pf="user" spellcheck="false" autocomplete="off" value="'+mlEsc(f("user", cur ? cur.user : ""))+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-px-pass">Mot de passe'+(cur && cur.pass_set ? ' <span style="color:var(--m-ok)">· enregistré</span>' : "")+'</label><input class="ml-inp" id="ml-px-pass" data-pf="pass" type="password" autocomplete="new-password" placeholder="'+(cur && cur.pass_set ? "laisser vide pour le garder" : "")+'" value="'+mlEsc(f("pass", ""))+'"></div></div>'
      + (mlPxMsg._form ? '<span class="ml-lab" role="status" style="color:'+(mlPxMsg._form.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(mlPxMsg._form.t)+'</span>' : "")
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-pxa="save">'+(cur ? "Enregistrer" : "Ajouter")+'</button>'+(cur ? '<button class="ml-chip" type="button" data-pxa="cancel">Annuler</button>' : "")+'</div></section>';
    body.innerHTML = '<p class="av-hint" style="margin:0 0 14px">Chaque site peut passer par un proxy (fiche du site → « Connexion réseau »). Un site rattaché à un proxy n\'est <b>jamais visité en direct</b> : si le proxy ne répond pas, la visite est annulée. L\'essai demande l\'IP de sortie à un service d\'écho public (api.ipify.org), à travers le proxy. Les mots de passe restent sur le serveur.</p>'
      + '<div class="ml-igrid">'+list+form+'</div>';
  }
  function mlPxForm(){ var o = {}; sov.querySelectorAll('section[data-sec="ml-proxys"] [data-pf]').forEach(function(i){ o[i.getAttribute("data-pf")] = i.value; }); return o; }
  sov.addEventListener("click", function(ev){
    var t = ev.target.closest("[data-pxa]"); if(!t || !sov.contains(t)) return;
    var a = t.getAttribute("data-pxa"), card = t.closest("[data-px]"), id = card && card.getAttribute("data-px");
    if(a==="edit"){ mlPxEdit = {id:id}; mlPxMsg._form = null; mlCfgProxys(); var n = SQ("#ml-px-name"); if(n){ n.focus(); n.scrollIntoView({block:"center"}); } return; }
    if(a==="cancel"){ mlPxEdit = null; mlPxMsg._form = null; return mlCfgProxys(); }
    if(a==="save"){
      var o = mlPxForm(); o.id = (mlPxEdit && mlPxEdit.id) || ""; mlPxEdit = Object.assign({}, o); t.disabled = true;
      return post("/proxies", {proxy:o}, 15000).then(function(j){
        if(j && j.ok){ mlPx = j.proxies; mlPxMsg._form = null; var nid = j.id; mlPxEdit = null; mlPxMsg[nid] = {ok:true, t:o.id ? "Modifié." : "Ajouté. Essaie-le avant d'y rattacher un site."}; }
        else mlPxMsg._form = {ok:false, t:(j && j.error) || "refusé"};
        mlCfgProxys(); }).catch(function(){ mlPxMsg._form = {ok:false, t:"Serveur injoignable"}; mlCfgProxys(); });
    }
    if(a==="del"){
      var p = mlPx.filter(function(x){ return x.id===id; })[0]; if(!p) return;
      if(p.sites.length){ mlPxMsg[id] = {ok:false, t:"Utilisé par "+p.sites.join(", ")+" : choisis d'abord une autre connexion pour ces sites (dans leur fiche)."}; return mlCfgProxys(); }
      return askConfirm("Supprimer le proxy « "+p.name+" » ?", true, function(){
        post("/proxies", {"delete":id}, 15000).then(function(j){ if(j && j.ok){ mlPx = j.proxies; mlToast("Proxy supprimé"); } else mlPxMsg[id] = {ok:false, t:(j && j.error) || "refusé"}; mlCfgProxys(); }); });
    }
    if(a==="test"){
      mlPxBusy[id] = true; mlPxMsg[id] = null; mlCfgProxys();
      post("/proxies/test", {id:id}, 40000).then(function(j){ mlPxBusy[id] = false; if(j && j.proxies) mlPx = j.proxies;
        mlPxMsg[id] = j && j.ok ? {ok:true, t:"Le proxy répond : IP de sortie "+j.ip+"."} : {ok:false, t:(j && j.error) || "échec"}; mlCfgProxys(); })
        .catch(function(){ mlPxBusy[id] = false; mlPxMsg[id] = {ok:false, t:"Serveur injoignable"}; mlCfgProxys(); });
    }
  });
  
  mlCfgRender_suite.push(function(_r){  if(sov.classList.contains("open") && mlCfgTab()==="ml-proxys") mlCfgProxys(); });

  // ---------- fiche d'un site : « Connexion réseau » ----------
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0], note = body.querySelector('label[for="ml-note"]'); if(!r || !note) return;
    if(!mlPx){ mlPxLoad(function(){ if(mlCfgSite===r.name) mlCfgRender(); }); }
    var pid = (r.site && r.site.proxy_id) || "", opts = '<option value="">Directe (sans proxy)</option>' + (mlPx || []).map(function(p){ return '<option value="'+mlEsc(p.id)+'"'+(p.id===pid ? " selected" : "")+'>'+mlPxLabel(p)+''+(p.test && !p.test.ok ? " (en échec au dernier essai)" : "")+'</option>'; }).join("");
    if(pid && mlPx && !mlPxName(pid)) opts += '<option value="'+mlEsc(pid)+'" selected>Proxy supprimé : visites annulées</option>';
    note.insertAdjacentHTML("beforebegin", '<div class="ml-trow ml-pxrow"><span><b>Connexion réseau</b><span class="ml-lab">'+(pid ? "Jamais en direct : si le proxy ne répond pas, la visite est annulée." : "Les visites partent directement de Malinois.")+' Les proxys se règlent dans Connexions → Proxys.</span></span>'
      + '<select class="ml-inp ml-pxsel" aria-label="Connexion réseau de '+mlEsc(r.name)+'" data-slug="'+mlEsc(r.slug)+'" data-n="'+mlEsc(r.name)+'"'+(mlPx ? "" : " disabled")+'>'+opts+'</select></div>');
  });
  sov.addEventListener("change", function(ev){
    var s = ev.target.closest && ev.target.closest(".ml-pxsel"); if(!s) return;
    var v = s.value, nm = s.getAttribute("data-n"); s.disabled = true;
    post("/siteproxy", {slug:s.getAttribute("data-slug"), proxy_id:v}, 15000).then(function(j){
      if(j && j.ok){ mlToast(v ? nm+" passera par le proxy « "+mlPxName(v)+" »" : nm+" : connexion directe"); mlPx = null; mlPxLoad(); refresh(true); }
      else { mlToast((j && j.error) || "Refusé"); s.disabled = false; }
    }).catch(function(){ mlToast("Serveur injoignable"); s.disabled = false; });
  });


  /* ================= v199 : LE PROXY DÈS L'AJOUT D'UN SITE =================
     Assistant, étape « Le site » : « Connexion réseau » (directe ou un proxy). La vérification du site, le test de
     connexion et la première visite passent alors par ce proxy ; s'il ne répond pas, rien n'est envoyé au site.
     Page d'un site : l'en-tête dit par quel proxy il passe. */
  var _post199 = post;
  post = function(url, obj, t){
    if(W && W.proxy && obj && typeof obj==="object"){
      if(url==="/probe") obj = Object.assign({}, obj, {proxy_id:W.proxy});
      if(url==="/test" && obj.site && !obj.original_slug) obj = Object.assign({}, obj, {site:Object.assign({}, obj.site, {proxy_id:W.proxy})});
    }
    return _post199(url, obj, t);
  };
  var _mlWizRender199 = mlWizRender;
  mlWizRender = function(){
    _mlWizRender199.apply(this, arguments);
    if(!W || W.screen!=="site") return;
    if(!mlPx){ if(!W.pxLoading){ W.pxLoading = true; mlPxLoad(function(){ if(W && W.screen==="site") mlWizRender(); }); } return; }
    if(!mlPx.length && !W.proxy) return;
    var pr = mlWiz.querySelector(".ml-wzprobe"); if(!pr || mlWiz.querySelector(".ml-wpx")) return;
    var busy = W.probe && W.probe.busy;
    pr.insertAdjacentHTML("beforebegin", '<div class="ml-wf ml-wpx"><label class="ml-lab" for="mlw-px">Connexion réseau</label><select class="ml-inp" id="mlw-px"'+(busy ? " disabled" : "")+'><option value="">Directe (sans proxy)</option>'
      + mlPx.map(function(p){ return '<option value="'+mlEsc(p.id)+'"'+(p.id===W.proxy ? " selected" : "")+'>'+mlPxLabel(p)+''+(p.test && !p.test.ok ? " (en échec au dernier essai)" : "")+'</option>'; }).join("")+'</select>'
      + '<span class="ml-lab">'+(W.proxy ? "La vérification, le test de connexion et toutes les visites passeront par ce proxy ; s'il ne répond pas, rien n'est envoyé au site." : "Pour passer par un proxy dès le premier contact, choisis-le ici (ils se règlent dans Connexions → Proxys).")+'</span></div>');
  };
  mlWiz.addEventListener("change", function(e){
    if(!e.target || e.target.id!=="mlw-px" || !W) return;
    W.proxy = e.target.value; W.probe = null; mlWizRender();
    var s = mlWiz.querySelector("#mlw-px"); if(s) s.focus();
  });

  
  mlSiteRender_suite.push(function(res){ var name = mlSitePg.getAttribute("data-name"); if(!name) return res;
    var r = mlAllRows().filter(function(x){ return x.name===name; })[0], pid = r && r.site && r.site.proxy_id; if(!pid) return res;
    if(!mlPx){ mlPxLoad(function(){ if(mlPage()==="site") mlSiteRender(); }); return res; }
    var lab = Array.prototype.slice.call(mlSitePg.querySelectorAll(".ml-lab")).filter(function(e){ return /authentification : /.test(e.textContent); })[0];
    if(lab && !lab.querySelector(".ml-pxtag")) lab.insertAdjacentHTML("beforeend", '<span class="ml-pxtag"> · '+(mlPxName(pid) ? "par le proxy « "+mlEsc(mlPxName(pid))+" »" : "proxy supprimé : visites annulées")+'</span>');
    return res;
  });

  /* ================= v200 : « BLOQUER LES CONNEXIONS SANS PROXY » =================
     Réglage global (Connexions → Proxys) : aucun site n'est visité en direct. La collecte annule la visite d'un site
     sans proxy, et l'assistant refuse de vérifier ou de tester un site en direct. */
  var _mlCfgProxys200 = mlCfgProxys;
  mlCfgProxys = function(){
    _mlCfgProxys200();
    var body = mlBody("ml-proxys"); if(!body || !mlPx) return;
    var direct = mlAllRows().filter(function(r){ return !(r.site && r.site.proxy_id) && !r.off; }).map(function(r){ return r.name; });
    var warn = direct.length ? (mlPxReq ? "Sans proxy, donc plus visités : " : "Sans proxy aujourd'hui (ils ne seraient plus visités) : ")+direct.map(mlEsc).join(", ")+"." : "Tous les sites actifs passent par un proxy.";
    var hint = body.querySelector(".av-hint");
    var row = el('<section class="ml-card ml-pxreq"><div class="ml-trow" style="border:0;padding:0"><span><b>Bloquer les connexions sans proxy</b><span class="ml-lab">Aucun site n\'est visité en direct : la collecte annule la visite d\'un site sans proxy, et l\'assistant refuse de vérifier ou de tester un site sans en choisir un.</span></span>'+mlSw(mlPxReq, 'data-pxreq="1"', "Bloquer les connexions sans proxy")+'</div>'
      + '<span class="ml-lab" style="color:'+(mlPxReq && direct.length ? "var(--m-bad)" : "var(--m-muted)")+'">'+warn+'</span></section>');
    if(hint) hint.insertAdjacentElement("afterend", row);
  };
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-pxreq]"); if(!t) return; e.stopImmediatePropagation();
    var want = !mlPxReq;
    var go = function(){ post("/proxies", {require:want}, 15000).then(function(j){ if(j && j.ok){ mlPxReq = !!j.require; mlPx = j.proxies; mlToast(mlPxReq ? "Connexions directes bloquées" : "Connexions directes autorisées"); } else mlToast((j && j.error) || "Refusé"); mlCfgProxys(); }); };
    var direct = mlAllRows().filter(function(r){ return !(r.site && r.site.proxy_id) && !r.off; });
    if(want && direct.length) return askConfirm(direct.length+" site"+(direct.length>1 ? "s n'ont" : " n'a")+" pas de proxy : "+(direct.length>1 ? "ils ne seront plus visités" : "il ne sera plus visité")+" tant que tu ne leur en choisis pas un. Bloquer quand même ?", true, go);
    go();
  }, true);
  // fiche et assistant : « Directe » n'est plus possible
  
  mlCfgFiche_suite.push(function(_r, rows, body){  if(!mlPxReq) return;
    var o = body.querySelector('.ml-pxsel option[value=""]'); if(o){ o.textContent = "Directe : bloquée, le site n'est plus visité"; }
    var lab = body.querySelector(".ml-pxrow .ml-lab"); var s = body.querySelector(".ml-pxsel"); if(lab && s && !s.value) lab.innerHTML = '<span style="color:var(--m-bad)">Les connexions directes sont bloquées : choisis un proxy, sinon ce site n\'est plus visité.</span>'; });
  var _mlWizRender200 = mlWizRender;
  mlWizRender = function(){ _mlWizRender200.apply(this, arguments); if(!mlPxReq || !W || W.screen!=="site") return;
    var o = mlWiz.querySelector('#mlw-px option[value=""]'); if(o) o.textContent = "Directe : bloquée (Connexions → Proxys)"; };

  /* ================= v200 : LA CONNEXION DANS « MES SITES » =================
     Le tableau dit sous le nom de chaque site par quel proxy il passe ; la barre de sélection rattache plusieurs
     sites d'un coup à un proxy (ou les remet en connexion directe), un envoi par site. */
  var _mlCfgSites200 = mlCfgSites;
  mlCfgSites = function(){
    var r0 = _mlCfgSites200.apply(this, arguments);
    if(mlCfgSite) return r0;
    if(!mlPx){ mlPxLoad(function(){ if(mlCfgTab()==="ml-sites" && !mlCfgSite) mlCfgSites(); }); return r0; }
    var by = {}; mlAllRows().forEach(function(r){ by[r.name] = r; });
    sov.querySelectorAll('section[data-sec="ml-sites"] .ml-crow[data-fiche]').forEach(function(row){
      var r = by[row.getAttribute("data-fiche")], pid = r && r.site && r.site.proxy_id, sl = row.querySelector(".ml-sline"); if(!pid || !sl || sl.querySelector(".ml-pxtag")) return;
      sl.insertAdjacentHTML("beforeend", '<span class="ml-pxtag"> · '+(mlPxName(pid) ? "proxy « "+mlEsc(mlPxName(pid))+" »" : "proxy supprimé")+'</span>'); });
    mlMSPxBar();
    return r0;
  };
  function mlMSPxBar(){
    var box = mlMSBulk.querySelector(".ml-mspx");
    if(!mlPx || !mlPx.length){ if(box) box.remove(); return; }
    var cur = box ? box.querySelector("select").value : "";
    var html = '<select class="ml-inp" aria-label="Connexion réseau des sites sélectionnés"><option value="">Connexion directe</option>'+mlPx.map(function(p){ return '<option value="'+mlEsc(p.id)+'"'+(p.id===cur ? " selected" : "")+'>'+mlPxLabel(p)+'</option>'; }).join("")+'</select><button class="ml-chip ml-sm" type="button" data-msb="proxy">Appliquer la connexion</button>';
    if(!box){ box = el('<span class="ml-mspx"></span>'); var sp = mlMSBulk.querySelector('span[style*="flex-grow"]'); mlMSBulk.insertBefore(box, sp); }
    box.innerHTML = html; box.querySelector("button").disabled = mlMS.busy;
  }
  mlMSBulk.addEventListener("click", function(e){
    var b = e.target.closest('[data-msb="proxy"]'); if(!b || b.disabled) return; e.stopImmediatePropagation();
    var pid = mlMSBulk.querySelector(".ml-mspx select").value, todo = mlMSSel().filter(function(r){ return ((r.site && r.site.proxy_id) || "")!==pid; });
    if(!todo.length) return mlToast("Ces sites ont déjà cette connexion");
    b.disabled = true; var ko = 0;
    (function next(k){ if(k >= todo.length){ mlPx = null; refresh(true); mlPxLoad(function(){ mlCfgSites(); });
        return mlToast(todo.length - ko+" site"+(todo.length - ko>1?"s":"")+(pid ? " passent par le proxy « "+mlPxName(pid)+" »" : " en connexion directe")+(ko ? " · "+ko+" refusé"+(ko>1?"s":"") : "")); }
      post("/siteproxy", {slug:todo[k].slug, proxy_id:pid}, 15000).then(function(j){ if(!j || !j.ok) ko++; next(k+1); }).catch(function(){ ko++; next(k+1); }); })(0);
  }, true);

  /* ================= v201 : RÉORGANISATION — CHAQUE RÉGLAGE À UN SEUL ENDROIT =================
     - Fiche d'un site (Configuration → Mes sites) : les réglages (affichage, alertes, étiquettes, note, connexion,
       actions). La mise en page de sa page n'y est plus : elle se règle sur la page du site.
     - Page d'un site : « Personnaliser » (statistiques, courbes, blocs affichés, appliquer à tous, réinitialiser)
       et « Disposer » (place des blocs). « Suivi et notes » y montre l'état, sans interrupteurs en double.
     - Mon dashboard → Disposition : avec la disposition libre, seulement ce qui est affiché (et le nombre de lignes) ;
       la place et la largeur se règlent avec « Disposer » sur la page. Sans elle, l'ordre et la largeur restent ici.
     - Les statistiques gardent le même nom partout (tuile, courbe, personnalisation). */
  var ML_STATLAB = {upload:"Upload", download:"Download", ratio:"Ratio", bonus:"Bonus / points", seeding:"En seed", bufferbytes:"Buffer", "class":"Rang", rang:"Rang", invitations:"Invitations"};
  function mlStatLabel(k){ var l = ML_STATLAB[String(k).toLowerCase()]; if(l) return l; var t = String(k).replace(/[_-]+/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); }

  // ---------- fiche : la mise en page part sur la page du site ----------
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var ph = Array.prototype.slice.call(body.querySelectorAll(".ml-fiche > .ml-ph")).filter(function(e){ return /^Page de /.test(((e.querySelector(".ml-h3") || {}).textContent || "")); })[0];
    if(!ph) return;
    var grid = ph.nextElementSibling; if(grid && grid.classList.contains("ml-fgrid")) grid.remove();
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0];
    ph.outerHTML = '<section class="ml-card ml-fpage"><div><h3 class="ml-h3">Page de '+mlEsc(mlCfgSite || "")+'</h3><span class="ml-lab">Ce qu\'elle affiche se règle sur la page elle-même : « Personnaliser » (statistiques, courbes, blocs) et « Disposer » (place et taille des blocs).</span></div>'
      + '<button class="ml-chip on" type="button" data-y="page">'+ML_FI.chart+'Ouvrir la page et la personnaliser</button></section>';
  });

  // ---------- page du site : Personnaliser complet, « Suivi et notes » sans doublon ----------
  function mlNotesUpg(){
    var sec = mlSitePg.querySelector('section[aria-label="Suivi et notes"]'), name = mlSitePg.getAttribute("data-name"); if(!sec || !name) return;
    var t = mlTr(name), tags = [];
    if(t.incident) tags.push(['Incident connu', "background:var(--m-bad-bg);color:var(--m-bad)"]);
    if(t.fl) tags.push(["Freeleech actif", ML_PILL.acc]);
    if(t.invit) tags.push(["Invitations ouvertes", ML_PILL.acc]);
    var al = [t.ratioAlert ? "alerte si le ratio passe sous "+mlFr(t.min, 1) : "pas d'alerte ratio", t.downAlert!==false ? "alerte si le site ne répond pas" : "pas d'alerte si le site ne répond pas"];
    sec.innerHTML = '<div class="ml-cap"><h2 class="ml-h3">Suivi et notes</h2><button class="ml-chip ml-sm" type="button" data-act="cfg">Régler</button></div>'
      + '<div class="ml-chips">'+(tags.length ? tags.map(function(x){ return '<span class="ml-pill" style="'+x[1]+'">'+x[0]+'</span>'; }).join("") : '<span class="ml-lab">Aucune étiquette.</span>')+'</div>'
      + (t.note ? '<p class="ml-snote">'+mlEsc(t.note)+'</p>' : '<span class="ml-lab">Pas de note.</span>')
      + '<span class="ml-lab" style="line-height:1.5">'+al.join(" · ")+'. Étiquettes, note et alertes se règlent dans la fiche du site (« Régler »).</span>';
  }
  
  mlSiteRender_suite.push(function(res){ var name = mlSitePg.getAttribute("data-name"), box = mlSitePg.querySelector(".ml-spers"); if(!name || !box || box.querySelector("[data-pblk]")) return res;
    var sh = mlSheet(name);
    var hint = Array.prototype.slice.call(box.querySelectorAll(":scope > .ml-lab")).filter(function(e){ return /Disposer/.test(e.textContent); })[0];
    var html = '<span class="ml-lab">Blocs affichés</span><div class="ml-chips" role="group" aria-label="Blocs affichés">'
      + sh.blocks.map(function(b, j){ var d = ML_SBLOCKS.filter(function(x){ return x[0]===b.k; })[0]; return d ? '<button class="ml-chip ml-sm" type="button" data-pblk="'+j+'" aria-pressed="'+!!b.on+'">'+d[1]+'</button>' : ""; }).join("")+'</div>'
      + '<div class="ml-chips"><button class="ml-chip ml-sm" type="button" data-pz="all">Appliquer cette mise en page à tous les sites</button><button class="ml-chip ml-sm" type="button" data-pz="reset">Réinitialiser</button></div>';
    if(hint) hint.insertAdjacentHTML("beforebegin", html); else box.insertAdjacentHTML("beforeend", html);
    return res;
  });
  mlSitePg.addEventListener("click", function(e){
    var t = e.target.closest("[data-pblk],[data-pz]"); if(!t || !mlSitePg.contains(t)) return;
    var name = mlSitePg.getAttribute("data-name"); if(!name) return;
    if(t.hasAttribute("data-pblk")){ var j = +t.getAttribute("data-pblk"); mlSheetPut(name, function(o){ o.blocks = o.blocks.map(function(b){ return {k:b.k, on:b.on}; }); o.blocks[j].on = !o.blocks[j].on; }); return mlSiteRender(); }
    var z = t.getAttribute("data-pz");
    if(z==="reset") return askConfirm("Remettre la page de « "+name+" » comme au départ (statistiques, courbes, blocs et places) ?", false, function(){ if(mlUi.sheets) delete mlUi.sheets[name]; mlSave(); mlApply(); mlSiteRender(); mlToast("Page réinitialisée"); });
    if(z==="all") return askConfirm("Donner à tous les sites la mise en page de « "+name+" » ? Leurs réglages de page actuels seront remplacés.", false, function(){
      var cur = mlSheet(name); if(!mlUi.sheets || typeof mlUi.sheets!=="object") mlUi.sheets = {};
      mlAllRows().forEach(function(q){ var c = JSON.parse(JSON.stringify(cur)); if(q.name!==name){ c.xtiles = (mlUi.sheets[q.name] && mlUi.sheets[q.name].xtiles) || {}; } mlUi.sheets[q.name] = c; });
      mlSave(); mlToast("Mise en page appliquée à tous les sites"); });
  });

  // ---------- Disposition : un seul moyen de placer les blocs ----------
  function mlFreeCls(){ document.documentElement.classList.toggle("ml-freeon", mlFreeOn()); }
   mlApply_suite.push(function(r){  mlFreeCls(); return r; });
  
  mlFreeCls();


  /* ================= v207 : RADARR / SONARR (DERNIERS AJOUTS, MANQUANTS), UN BLOC PAR CLIENT TORRENT, GRADES,
     EN-TÊTE DE LA PAGE D'UN SITE, « AFFICHAGE », CHARGEURS, STATISTIQUES EN TUILES =================
     - Accueil : « Derniers ajouts » et « Manquants » de Radarr et de Sonarr (lecture seule, 2 min de cache côté
       serveur) ; « Derniers téléchargements » de rTorrent et de qBittorrent, chacun son bloc.
     - « Grades et compteurs » : un site par ligne, son grade (et depuis quand, d'après l'historique), ses compteurs.
     - Page d'un site : Lancer une visite, Aller sur le site (avec son icône), Affichage, Réglages. « Affichage »
       ouvre la disposition de la page et « Personnaliser » (qui n'apparaît plus qu'à ce moment).
     - Chargeurs : la page relevée par « Choisir les statistiques », la page Statistiques pendant la lecture de
       l'historique. Statistiques : chaque indicateur est un bloc à part, déplaçable. */
  var ML_ICO = {
    visit:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
    ext:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    lay:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/></svg>',
    gear:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'
  };
  function mlAgoIso(s){ var d = s ? new Date(s) : null; if(!d || isNaN(d)) return ""; var x = (Date.now() - d.getTime()) / 1000;
    if(x < 0){ x = -x; return x < 86400 ? "dans "+Math.max(1, Math.round(x/3600))+" h" : "le "+d.toLocaleDateString("fr-FR", {day:"numeric", month:"short"}); }
    return x < 3600 ? "il y a "+Math.max(1, Math.round(x/60))+" min" : x < 86400 ? "il y a "+Math.round(x/3600)+" h" : x < 30*86400 ? "il y a "+Math.round(x/86400)+" j" : d.toLocaleDateString("fr-FR", {day:"numeric", month:"short", year:"numeric"}); }

  // ---------- Radarr / Sonarr : derniers ajouts et manquants ----------
  var mlArr = {data:null, err:"", loading:false, at:0};
  mlDataHooks.push(function(){ mlArrLoad(false); });
  function mlArrCard(kind, what, c){
    c = c || {}; if(!mlIgOn(kind)) return null; mlArrLoad(false);
    var nm = kind==="radarr" ? "Radarr" : "Sonarr", n = c.lines || 5, f = mlArr.data ? (mlArr.data[kind] || {recent:[], missing:[], errors:{}}) : null;
    var list = f ? f[what] : null, err = f && f.errors && f.errors[what];
    var title = what==="recent" ? "Derniers ajouts · "+nm : (kind==="radarr" ? "Films manquants · Radarr" : "Épisodes manquants · Sonarr");
    var side = what==="missing" && f && f.missingTotal!=null ? '<span class="ml-lab">'+mlFr(f.missingTotal, 0)+' au total</span>' : '<span class="ml-lab">'+(what==="recent" ? "importés" : "surveillés")+'</span>';
    var body = !f ? '<span class="ml-lab">'+(mlArr.err ? "Lecture impossible : "+mlEsc(mlArr.err) : '<span class="av-spin"></span> Lecture de '+nm+'…')+'</span>'
      : err ? '<span class="ml-lab" style="color:var(--m-bad)">'+mlEsc(nm+" : "+err)+'</span>'
      : !list.length ? '<span class="ml-lab">'+(what==="recent" ? "Rien d'importé récemment." : "Rien ne manque.")+'</span>'
      : list.slice(0, n).map(function(x){ return '<div class="ml-tcrow"><span class="ml-tcn" title="'+mlEsc(x.title)+'">'+mlEsc(x.title)+(x.sub ? '<span class="ml-lab ml-arrsub">'+mlEsc(x.sub)+'</span>' : "")+'</span>'
          + '<span class="ml-lab">'+mlEsc(x.quality || "")+'</span><span class="ml-lab">'+mlEsc(mlAgoIso(x.date))+'</span></div>'; }).join("")
        + (list.length > n ? '<span class="ml-lab ml-note">… et '+((what==="missing" && f.missingTotal) ? f.missingTotal - n : list.length - n)+' autre(s).</span>' : "");
    return mlCard(title, title, side, body);
  }
  ML_BLOCK.rRecent = function(c){ return mlArrCard("radarr", "recent", c); };
  ML_BLOCK.sRecent = function(c){ return mlArrCard("sonarr", "recent", c); };
  ML_BLOCK.rMissing = function(c){ return mlArrCard("radarr", "missing", c); };
  ML_BLOCK.sMissing = function(c){ return mlArrCard("sonarr", "missing", c); };
  // ---------- un bloc « Derniers téléchargements » par client torrent ----------
  function mlTcRecentOf(cl, c){
    c = c || {}; if(!mlTcOn(cl)) return null; mlTLoad(false);
    var nm = cl==="rtorrent" ? "rTorrent" : "qBittorrent", list = mlT.data ? (mlT.data.recent || []).filter(function(t){ return t.c===cl; }) : [];
    return mlCard("Derniers téléchargements · "+nm, "Derniers téléchargements · "+nm, '<span class="ml-lab">terminés</span>',
      mlTcBody(list, c.lines || 5, function(t){ return '<div class="ml-tcrow"><span class="ml-tcn" title="'+mlEsc(t.n)+'">'+mlEsc(t.n)+'</span><span class="ml-lab ml-num">'+mlVol(t.sz)+'</span><span class="ml-lab">'+mlEsc(mlAgo(t.fin))+(t.tr ? " · "+mlEsc(t.tr) : "")+'</span></div>'; },
        "Aucun téléchargement terminé chez "+nm+"."));
  }
  ML_BLOCK.recentRt = function(c){ return mlTcRecentOf("rtorrent", c); };
  ML_BLOCK.recentQb = function(c){ return mlTcRecentOf("qbittorrent", c); };
  var ML_NEWB = {rRecent:["Derniers ajouts Radarr (si Radarr est lié)", "Films importés récemment", "radarr"], sRecent:["Derniers ajouts Sonarr (si Sonarr est lié)", "Épisodes importés récemment", "sonarr"],
    rMissing:["Films manquants · Radarr (si Radarr est lié)", "Films surveillés, sortis, sans fichier", "radarr"], sMissing:["Épisodes manquants · Sonarr (si Sonarr est lié)", "Épisodes surveillés, diffusés, sans fichier", "sonarr"],
    recentRt:["Derniers téléchargements · rTorrent (si lié)", "Les derniers torrents terminés dans rTorrent", "rtorrent"], recentQb:["Derniers téléchargements · qBittorrent (si lié)", "Les derniers torrents terminés dans qBittorrent", "qbittorrent"]};
  Object.keys(ML_NEWB).forEach(function(k){ ML_BLABEL[k] = ML_NEWB[k][0]; ML_BDESC[k] = ML_NEWB[k][1]; ML_LINES[k] = 5; if(!ML_LAYOUT_DEF.some(function(d){ return d.k===k; })) ML_LAYOUT_DEF.push({k:k, span:6, on:true}); });
  function mlNewAvail(k){ var x = ML_NEWB[k]; return x ? (x[2]==="radarr" || x[2]==="sonarr" ? mlIgOn(x[2]) : mlTcOn(x[2])) : null; }
  var _mlAvail207 = mlAvail; mlAvail = function(k){ var a = mlNewAvail(k); return a===null ? _mlAvail207(k) : a; };
  var _mlLinesOf207 = mlLinesOf; mlLinesOf = function(k, v){ if(ML_NEWB[k]){ v = +v; return (v >= 3 && v <= 20) ? v : 5; } return _mlLinesOf207(k, v); };
  setInterval(function(){ if(mlPage()==="accueil" && !document.hidden) mlArrLoad(false); }, 60000);

  // ---------- Grades et compteurs ----------
  function mlGradeSince(name){
    var rows = (mlH.rows || []).filter(function(r){ return r.s===name && r.ok && r.f; }), cur = null, since = null, prev = null;
    rows.forEach(function(r){ var g = String(r.f.rang || r.f["class"] || "").trim(); if(!g || /^n\/?a$/i.test(g)) return; if(g!==cur){ prev = cur; cur = g; since = mlDate(r.t); } });
    return {grade:cur, since:since, prev:prev, first:rows.length ? mlDate(rows[0].t) : null};
  }

  // ---------- Page d'un site : en-tête et « Affichage » ----------
  var mlAffBtn = el('<button class="ml-hact" type="button" data-aff="1" aria-pressed="false">'+ML_ICO.lay+'<span>Affichage</span></button>');
  function mlAffOn(){ return mlSitePg.classList.contains("ml-aff"); }
  function mlAffSet(on){ mlSitePg.classList.toggle("ml-aff", on); mlAffBtn.setAttribute("aria-pressed", String(on)); var d = mlSitePg.querySelector(".ml-spers"); if(d && on) d.open = true; }
  mlAffBtn.addEventListener("click", function(){
    if(mlFreeSite.ed) return;
    if(mlFreeOn()){ mlAffSet(true); mlFreeSite.start(); var d = mlSitePg.querySelector(".ml-spers"); if(d) d.scrollIntoView({block:"nearest"}); }
    else mlAffSet(!mlAffOn());
  });
  var _mlFsStop207 = mlFreeSite.stop; mlFreeSite.stop = function(save){ mlAffSet(false); return _mlFsStop207.apply(this, arguments); };
  mlRouteHooks.push(function(p){ if(p!=="site") mlAffSet(false); });
   mlEdBar_suite.push(function(_r){  if(mlFreeAct===mlFreeSite && mlFreeSite.ed){ var t = mlEdTools.querySelector("#ml-edt"); if(t) t.textContent = "Affichage : page du site"; } });
  
  mlSiteRender_suite.push(function(res){ var a = mlSitePg.querySelector(".ml-shead2-a"), name = mlSitePg.getAttribute("data-name"); if(!a || !name) return res;
    var r = mlAllRows().filter(function(x){ return x.name===name; })[0];
    a.classList.add("ml-hacts");
    var v = a.querySelector('[data-act="visit"]'); if(v && !v.classList.contains("ml-hact")){ var busy = /Visite en cours/.test(v.textContent); v.className = "ml-hact"; v.innerHTML = (busy ? '<span class="av-spin"></span>' : ML_ICO.visit)+'<span>'+(busy ? "Visite en cours…" : "Lancer une visite")+'</span>'; }
    var real = a.querySelector("a[data-real]"); if(real && !real.classList.contains("ml-hact")){ var host = (real.textContent || "").replace(/^\s*Aller sur\s*/, "").trim();
      real.className = "ml-hact"; real.setAttribute("title", "Ouvrir "+host+" dans un nouvel onglet");
      real.innerHTML = '<span class="ml-hico">'+(r ? mlAvatar(r.name) : "")+'<span class="ml-hext">'+ML_ICO.ext+'</span></span><span>Aller sur le site</span>'; }
    var cfg = a.querySelector('[data-act="cfg"]'); if(cfg && !cfg.classList.contains("ml-hact")){ cfg.className = "ml-hact on"; cfg.innerHTML = ML_ICO.gear+'<span>Réglages</span>'; }
    var ins = a.querySelector('[data-act="inspect"]'); if(ins) ins.classList.add("ml-hact");
    if(!a.contains(mlAffBtn)) a.insertBefore(mlAffBtn, cfg || null);
    mlAffBtn.setAttribute("aria-pressed", String(mlAffOn()));
    var d = mlSitePg.querySelector(".ml-spers"); if(d && mlAffOn()) d.open = true;
    return res;
  });

  // ---------- chargeurs ----------
  var _mlpRender207 = mlpRender;
  mlpRender = function(){ var r = _mlpRender207.apply(this, arguments);
    if(P && P.busy && !P.api){ mlpEmpty.hidden = false; mlpEmpty.innerHTML = '<div class="ml-ldr"><span class="ml-ldrs" aria-hidden="true"></span><b>Visite du site en cours…</b><span class="ml-lab">Une seule visite, avec ta session'+(P.url0 ? " : "+mlEsc(P.url0.replace(/^https?:\/\//, "").slice(0, 60)) : "")+'. Cela peut prendre jusqu\'à une minute.</span></div>'; }
    return r; };
  
  mlStatRender_suite.push(function(r){ var g = mlStatPg.querySelector(".ml-grid");
    mlStatPg.classList.toggle("ml-loading", !mlH.rows && !mlH.err);
    if(!mlH.rows && !mlH.err && !mlStatPg.querySelector(".ml-ldrbar")) mlStatPg.insertAdjacentHTML("afterbegin", '<div class="ml-ldrbar" role="status"><span class="ml-ldrs" aria-hidden="true"></span>Chargement des statistiques : lecture de l\'historique des collectes…</div>');
    // chaque indicateur est un bloc à part
    var kb = g && g.querySelector(':scope > .ml-hb[data-k="kpis"]');
    if(kb){ kb.querySelectorAll(".ml-kpi").forEach(function(c, i){ var lab = ((c.querySelector(".ml-lab") || {}).textContent || "").trim(), k = "k:"+(mlSlugK(lab) || i);
        var cell = el('<div class="ml-hb ml-hbt" style="--span:2"></div>'); cell.setAttribute("data-k", k); cell.setAttribute("data-lab", lab); cell.appendChild(c); g.insertBefore(cell, kb); });
      kb.remove(); mlFreeStats.apply(); }
    return r;
  });
  mlFreeStats.o.minW = 2;
  var _mlFsLabel207 = mlFreeStats.o.label; mlFreeStats.o.label = function(k){ var e = mlStatPg.querySelector('.ml-hb[data-k="'+k+'"]'); return (e && e.getAttribute("data-lab")) || _mlFsLabel207(k); };
  var _mlFsDefW207 = mlFreeStats.o.defW; mlFreeStats.o.defW = function(k, e){ return /^k:/.test(k) ? 2 : _mlFsDefW207(k, e); };


  /* ================= v209 : DISPOSITION EN PLEINE PAGE, EN LISTE OU EN CARTES ; BLOCS DES STATISTIQUES ; NOUVEAUX BLOCS =================
     Mon dashboard → Disposition : toute la largeur ; vue « Liste » ou « Cartes » ; « Accueil » ou « Statistiques » : les
     mêmes réglages de blocs (affiché, lignes) pour les deux pages. Nouveaux blocs, sur les deux pages : gain d'upload par
     site (30 j), disponibilité par site (30 j), upload gagné par mois, download par site, bonus par site. */
  function mlGain30(name){ var s = mlSeries(name, "upload", Date.now() - 30*864e5); return s.length >= 2 ? s[s.length-1].v - s[0].v : null; }
  var ML_XB = {
    gainBars:["Gain d'upload par site (30 j)", "Upload gagné par chaque site sur 30 jours", 6, function(c){
      if(!mlH.rows) return null; var l = c.rows.map(function(r){ return {name:r.name, g:mlGain30(r.name)}; }).filter(function(x){ return x.g!=null; }).sort(function(a, b){ return b.g - a.g; });
      if(!l.length) return null; var mx = Math.max.apply(null, l.map(function(x){ return Math.abs(x.g); })) || 1; l = l.slice(0, c.lines || 10);
      return mlCard("Gain d'upload par site", "Gain d'upload par site", '<span class="ml-lab">30 derniers jours</span>', l.map(function(x){ return mlBar(x.name, Math.abs(x.g)/mx*100, (x.g >= 0 ? "+" : "−")+mlVol(Math.abs(x.g)), x.g >= 0 ? "var(--m-ok)" : "var(--m-bad)"); }).join("")); }],
    uptime:["Disponibilité par site (30 j)", "Part des visites réussies de chaque site", 6, function(c){
      if(!mlH.rows) return null; var since = Date.now() - 30*864e5;
      var l = c.rows.map(function(r){ var v = mlSeries(r.name, "visites", since); return v.length ? {name:r.name, p:v.filter(function(x){ return x.ok; }).length / v.length * 100, n:v.length} : null; }).filter(Boolean).sort(function(a, b){ return a.p - b.p || a.name.localeCompare(b.name, "fr"); }).slice(0, c.lines || 10);
      if(!l.length) return null;
      return mlCard("Disponibilité par site", "Disponibilité par site", '<span class="ml-lab">30 jours, les moins fiables d\'abord</span>', l.map(function(x){ return mlBar(x.name, x.p, mlFr(x.p, 0)+" %", x.p >= 95 ? "var(--m-ok)" : x.p >= 80 ? "var(--m-accent)" : "var(--m-bad)", ' <span class="ml-lab">· '+x.n+' visites</span>'); }).join("")); }],
    monthly:["Upload gagné par mois", "Somme des gains d'upload de tous les sites, mois par mois", 6, function(c){
      if(!mlH.rows) return null; var m = {};
      c.rows.forEach(function(r){ var s = mlSeries(r.name, "upload"); var by = {}; s.forEach(function(p){ var k = p.d.getFullYear()+"-"+("0"+(p.d.getMonth()+1)).slice(-2); (by[k] = by[k] || []).push(p.v); });
        var ks = Object.keys(by).sort(), last = null; ks.forEach(function(k){ var a = by[k], end = a[a.length-1], start = last!=null ? last : a[0]; m[k] = (m[k] || 0) + Math.max(0, end - start); last = end; }); });
      var ks = Object.keys(m).sort().slice(-(c.lines || 6)); if(!ks.length) return null; var mx = Math.max.apply(null, ks.map(function(k){ return m[k]; })) || 1;
      return mlCard("Upload gagné par mois", "Upload gagné par mois", '<span class="ml-lab">tous les sites</span>', '<div class="ml-mbars">'+ks.map(function(k){ var d = new Date(+k.slice(0, 4), +k.slice(5) - 1, 1);
          return '<div class="ml-mbar" title="'+mlEsc(mlVol(m[k]))+'"><span class="ml-num ml-lab">'+mlVol(m[k])+'</span><div class="ml-mbart"><div style="height:'+Math.max(2, m[k]/mx*100).toFixed(1)+'%"></div></div><span class="ml-lab">'+d.toLocaleDateString("fr-FR", {month:"short"})+'</span></div>'; }).join("")+'</div>'); }],
    dlBars:["Download par site", "Téléchargé au total, site par site", 6, function(c){
      var l = c.rows.filter(function(r){ return r.dn!=null; }).sort(function(a, b){ return b.dn - a.dn; }); if(!l.length) return null; var mx = l[0].dn || 1; l = l.slice(0, c.lines || 10);
      return mlCard("Download par site", "Download par site", '<span class="ml-lab">total téléchargé</span>', l.map(function(r){ return mlBar(r.name, r.dn/mx*100, mlVol(r.dn), "#2f5f8a"); }).join("")); }],
    bonusBars:["Bonus par site", "Points de bonus relevés sur chaque site", 6, function(c){
      var all = {}; mlAllRows().forEach(function(x){ all[x.name] = x; });
      var l = c.rows.map(function(r){ var bo = r.bo!==undefined ? r.bo : (all[r.name] || {}).bo, v = toNum(bo); return v==null || !isFinite(v) ? null : {name:r.name, v:v, t:bo}; }).filter(Boolean).sort(function(a, b){ return b.v - a.v; }); if(!l.length) return null;
      var mx = l[0].v || 1; l = l.slice(0, c.lines || 10);
      return mlCard("Bonus par site", "Bonus par site", '<span class="ml-lab">dernier relevé</span>', l.map(function(x){ return mlBar(x.name, x.v/mx*100, mlEsc(String(x.t)), "var(--m-accent)"); }).join("")); }]
  };
  Object.keys(ML_XB).forEach(function(k){ var x = ML_XB[k]; ML_BLOCK[k] = x[3]; ML_BLABEL[k] = x[0]; ML_BDESC[k] = x[1]; ML_LINES[k] = k==="monthly" ? 6 : 10;
    if(!ML_LAYOUT_DEF.some(function(d){ return d.k===k; })) ML_LAYOUT_DEF.push({k:k, span:6, on:false}); ML_STW[k] = 6; ML_STLAB[k] = x[0]; });
  var _mlLinesOf209 = mlLinesOf; mlLinesOf = function(k, v){ if(ML_XB[k]){ v = +v; return (v >= 3 && v <= 20) ? v : ML_LINES[k]; } return _mlLinesOf209(k, v); };
  var _mlAvail209 = mlAvail; mlAvail = function(k){ return ML_XB[k] ? true : _mlAvail209(k); };

  // ---------- les blocs de la page Statistiques ----------
  var ML_SDEF = [["kpis","Indicateurs"],["evo","Évolution"],["upBars","Upload par site"],["ratioBars","Ratio par site"],["donut","Répartition de l'upload"],["gain","Progression"],["seed","Torrents en seed"],
    ["gainBars","Gain d'upload par site (30 j)"],["uptime","Disponibilité par site (30 j)"],["monthly","Upload gagné par mois"],["dlBars","Download par site"],["bonusBars","Bonus par site"],["ranks","Grades et compteurs"]];
  function mlSB(){ var o = (mlUi && mlUi.statsBlocks && typeof mlUi.statsBlocks==="object") ? mlUi.statsBlocks : {}; return o; }
  function mlSBLines(k){ var o = mlSB()[k]; return o && o.lines ? o.lines : ML_LINES[k] || 10; }

  // ---------- Disposition : pleine page, liste ou cartes, Accueil ou Statistiques ----------
  function mlDView(){ return (mlUi && mlUi.dispoView==="cartes") ? "cartes" : "liste"; }
  function mlDPage(){ return (mlUi && mlUi.dispoPage==="stats") ? "stats" : "accueil"; }
  function mlDispoStats(body){
    body.innerHTML = '<p class="av-hint" style="margin:0 0 14px">Choisis les blocs de la page Statistiques et le nombre de lignes de leurs listes. Leur place et leur taille se règlent avec « Disposer » sur la page.</p>'
      + '<div class="ml-lay2"><section class="ml-card" style="padding:8px 20px;gap:0">'
      + ML_SDEF.map(function(d){ var k = d[0], on = mlSBOn(k), ln = !/^(kpis|evo|donut|ranks)$/.test(k);
          return '<div class="ml-lrow2" data-sk="'+k+'" style="opacity:'+(on ? 1 : .6)+'"><span class="ml-lcol"><span style="font-size:15px;font-weight:600">'+mlEsc(d[1])+'</span><span class="ml-lab" style="font-size:12px">'+mlEsc(ML_BDESC[k] || (k==="kpis" ? "Upload, download, ratio, seed, visites" : k==="evo" ? "Courbe par site, période au choix" : ""))+'</span>'
            + '<span class="ml-pill" style="align-self:flex-start;'+(on ? "background:var(--m-ok-bg);color:var(--m-ok)" : ML_PILL.neu)+'">'+(on ? "affiché" : "masqué")+'</span></span>'
            + (ln ? '<span class="ml-lines"><span class="ml-lab" style="font-size:12px">Lignes</span><button class="ml-step2" type="button" data-sln="-1" aria-label="Moins de lignes pour '+mlEsc(d[1])+'">–</button><span class="ml-num" style="min-width:26px;text-align:center">'+mlSBLines(k)+'</span><button class="ml-step2" type="button" data-sln="1" aria-label="Plus de lignes pour '+mlEsc(d[1])+'">+</button></span>' : "")
            + mlSw(on, 'data-son="1"', "Afficher "+d[1])+'</div>'; }).join("")
      + '</section></div><div class="ml-chips" style="margin-top:14px"><button class="ml-chip" type="button" data-sgo="1">Ouvrir les statistiques et disposer</button></div>';
  }
  function mlSBPut(k, fn){ if(!mlUi.statsBlocks || typeof mlUi.statsBlocks!=="object") mlUi.statsBlocks = {}; var o = Object.assign({on:mlSBOn(k), lines:mlSBLines(k)}, mlUi.statsBlocks[k] || {}); fn(o); mlUi.statsBlocks[k] = o; mlSave(); mlCfgRender(); }
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-dpg],[data-dvw],[data-son],[data-sln],[data-sgo]"); if(!t || !sov.contains(t)) return;
    if(t.hasAttribute("data-dpg")){ mlUi.dispoPage = t.getAttribute("data-dpg"); mlSave(); return mlCfgRender(); }
    if(t.hasAttribute("data-dvw")){ mlUi.dispoView = t.getAttribute("data-dvw"); mlSave(); return mlCfgRender(); }
    if(t.hasAttribute("data-sgo")){ closeSettings(); mlGo("statistiques"); return setTimeout(function(){ if(mlFreeOn()) mlFreeStats.start(); }, 400); }
    var row = t.closest("[data-sk]"), k = row && row.getAttribute("data-sk"); if(!k) return; e.stopImmediatePropagation();
    if(t.hasAttribute("data-son")) return mlSBPut(k, function(o){ o.on = !o.on; });
    if(t.hasAttribute("data-sln")) return mlSBPut(k, function(o){ o.lines = Math.max(3, Math.min(20, o.lines + (+t.getAttribute("data-sln")))); });
  }, true);


  /* ================= v210 : UN PROXY PROPRE À UN SITE, CRÉÉ DEPUIS SA FICHE =================
     « Connexion réseau » propose « Nouveau proxy pour ce site… » : type, adresse, port, identifiant, mot de passe ;
     le proxy est créé (nommé d'après le site), essayé, puis rattaché au site. */
  var mlPxNew = null;   // {slug, name, err, busy, msg}
  
  mlCfgFiche_suite.push(function(_r, rows, body){ 
    var r = rows.filter(function(x){ return x.name===mlCfgSite; })[0], sel = body.querySelector(".ml-pxsel"); if(!r || !sel) return;
    if(!sel.querySelector('option[value="__new"]')) sel.insertAdjacentHTML("beforeend", '<option value="__new">＋ Nouveau proxy pour ce site…</option>');
    sel.setAttribute("data-cur", (r.site && r.site.proxy_id) || "");
    if(!mlPxNew || mlPxNew.slug!==r.slug) return;
    sel.value = "__new";
    var row = sel.closest(".ml-pxrow"), f = mlPxNew;
    row.insertAdjacentHTML("afterend", '<div class="ml-pxnew"><div class="ml-tcgrid">'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-pn-type">Type</label><select class="ml-inp" id="ml-pn-type">'+ML_PXT.map(function(x){ return '<option value="'+x[0]+'"'+((f.type || "socks5")===x[0] ? " selected" : "")+'>'+x[1]+'</option>'; }).join("")+'</select></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-pn-host">Adresse (nom d\'hôte ou IP)</label><input class="ml-inp" id="ml-pn-host" spellcheck="false" autocomplete="off" value="'+mlEsc(f.host || "")+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-pn-port">Port</label><input class="ml-inp" id="ml-pn-port" inputmode="numeric" autocomplete="off" value="'+mlEsc(f.port || "")+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-pn-user">Identifiant (facultatif)</label><input class="ml-inp" id="ml-pn-user" spellcheck="false" autocomplete="off" value="'+mlEsc(f.user || "")+'"></div>'
      + '<div class="ml-wf"><label class="ml-lab" for="ml-pn-pass">Mot de passe</label><input class="ml-inp" id="ml-pn-pass" type="password" autocomplete="new-password"></div></div>'
      + (f.err ? '<span class="ml-lab" role="status" style="color:var(--m-bad)">'+mlEsc(f.err)+'</span>' : "")
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-pn="go"'+(f.busy ? " disabled" : "")+'>'+(f.busy ? '<span class="av-spin"></span>Essai du proxy…' : "Créer, essayer et rattacher")+'</button><button class="ml-chip" type="button" data-pn="cancel">Annuler</button></div>'
      + '<span class="ml-lab">Le proxy porte le nom du site. Il est essayé avant d\'être rattaché ; s\'il ne répond pas, rien n\'est rattaché.</span></div>');
  });
  sov.addEventListener("change", function(e){
    var s = e.target.closest && e.target.closest(".ml-pxsel"); if(!s) return;
    if(s.value!=="__new"){ if(mlPxNew){ mlPxNew = null; var fm = sov.querySelector(".ml-pxnew"); if(fm) fm.remove(); } if(s.value===s.getAttribute("data-cur")){ e.stopImmediatePropagation(); } return; }   // v213 : revenir en arrière referme le formulaire
    e.stopImmediatePropagation(); mlPxNew = {slug:s.getAttribute("data-slug"), name:s.getAttribute("data-n")}; mlCfgRender();
    var h = SQ("#ml-pn-host"); if(h) h.focus();
  }, true);
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-pn]"); if(!t || !mlPxNew) return;
    if(t.getAttribute("data-pn")==="cancel"){ mlPxNew = null; return mlCfgRender(); }
    var f = mlPxNew, v = function(id){ var x = SQ("#"+id); return x ? x.value.trim() : ""; };
    Object.assign(f, {type:v("ml-pn-type"), host:v("ml-pn-host"), port:v("ml-pn-port"), user:v("ml-pn-user"), err:"", busy:true}); var pass = (SQ("#ml-pn-pass") || {}).value || "";
    mlCfgRender();
    var base = f.name, nm = base, n = 2, names = (mlPx || []).map(function(p){ return p.name.toLowerCase(); });
    while(names.indexOf(nm.toLowerCase()) >= 0) nm = base+" ("+(n++)+")";
    var ko = function(m, id){ f.busy = false; f.err = m; if(id) post("/proxies", {"delete":id}, 15000).catch(function(){}); mlCfgRender(); };
    post("/proxies", {proxy:{name:nm, type:f.type, host:f.host, port:f.port, user:f.user, pass:pass}}, 15000).then(function(j){
      if(!j || !j.ok) return ko((j && j.error) || "proxy refusé");
      var id = j.id;
      post("/proxies/test", {id:id}, 40000).then(function(t2){
        if(!t2 || !t2.ok) return ko("Le proxy ne répond pas : "+((t2 && t2.error) || "échec")+". Rien n'a été rattaché.", id);
        post("/siteproxy", {slug:f.slug, proxy_id:id}, 15000).then(function(s2){
          if(!s2 || !s2.ok) return ko((s2 && s2.error) || "rattachement refusé", id);
          mlPxNew = null; mlPx = null; mlToast(f.name+" passe par son proxy (IP de sortie "+t2.ip+")"); mlPxLoad(function(){ refresh(true); mlCfgRender(); });
        }).catch(function(){ ko("Serveur injoignable", id); });
      }).catch(function(){ ko("Serveur injoignable", id); });
    }).catch(function(){ ko("Serveur injoignable"); });
  });
  mlRouteHooks.push(function(){ mlPxNew = null; });

  /* ================= v211 : VPN PAR UN CONTENEUR (GLUETUN), GUIDE DANS CONNEXIONS → PROXYS =================
     Malinois n'embarque aucun client VPN : un conteneur gluetun, relié au VPN (WireGuard ou OpenVPN), expose un proxy
     HTTP ; on le déclare ici comme proxy. La règle reste la même : un site rattaché n'est jamais visité en direct. */
  var ML_GLUETUN = 'services:\n  vpn-malinois:\n    image: qmcgaw/gluetun\n    container_name: vpn-malinois\n    cap_add: [NET_ADMIN]\n    devices: ["/dev/net/tun:/dev/net/tun"]\n    ports: ["8888:8888"]          # proxy HTTP pour Malinois\n    environment:\n      - VPN_SERVICE_PROVIDER=custom   # ou le nom de ton fournisseur (mullvad, protonvpn…)\n      - VPN_TYPE=wireguard\n      - WIREGUARD_PRIVATE_KEY=…       # depuis la configuration WireGuard du fournisseur\n      - WIREGUARD_ADDRESSES=…\n      - WIREGUARD_PUBLIC_KEY=…\n      - VPN_ENDPOINT_IP=…\n      - VPN_ENDPOINT_PORT=51820\n      - HTTPPROXY=on\n      - HTTPPROXY_USER=malinois\n      - HTTPPROXY_PASSWORD=…          # un mot de passe à toi\n    restart: unless-stopped';
  var _mlCfgProxys211 = mlCfgProxys;
  mlCfgProxys = function(){
    _mlCfgProxys211.apply(this, arguments);
    var body = mlBody("ml-proxys"); if(!body || !mlPx || body.querySelector(".ml-vpnhelp")) return;
    var h = sov.querySelector('section[data-sec="ml-proxys"] > h2'); if(h) h.textContent = "Proxys et VPN";
    body.insertAdjacentHTML("beforeend", '<details class="ml-card ml-vpnhelp"><summary><b>Passer un site par un VPN</b><span class="ml-lab">avec un conteneur gluetun, en quatre étapes</span></summary>'
      + '<ol class="ml-wlist" style="line-height:1.7"><li>Sur une machine qui a Docker (pas forcément celle de Malinois), crée ce conteneur avec la configuration WireGuard (ou OpenVPN) de ton fournisseur :</li></ol>'
      + '<pre class="ml-pre">'+mlEsc(ML_GLUETUN)+'</pre>'
      + '<ol class="ml-wlist" start="2" style="line-height:1.7"><li>Lance-le (<code>docker compose up -d</code>) et vérifie dans ses journaux que le VPN est connecté.</li>'
      + '<li>Ici, « Ajouter un proxy » : type <b>HTTP</b>, l\'adresse de cette machine, port <b>8888</b>, identifiant <code>malinois</code> et le mot de passe choisi. « Essayer » doit montrer l\'IP de sortie du VPN.</li>'
      + '<li>Dans la fiche de chaque site concerné, « Connexion réseau » : choisis ce proxy. Si le conteneur s\'arrête, ces sites ne sont plus visités : jamais en direct.</li></ol>'
      + '<span class="ml-lab">Un VPN par fournisseur ou par pays : un conteneur par VPN (ports 8888, 8889…). Le mot de passe du proxy reste sur le serveur de Malinois.</span></details>');
  };
  // feuilles de style réunies (21), dans leur ordre d'origine : la cascade ne change pas
  var mlCss4 = document.createElement("style"); mlCss4.id = "ml-css-4";
  mlCss4.textContent = [
    /* mlFreeStyle */ `
  .ml-grid.ml-freegrid{grid-auto-rows:${ML_ROW}px;grid-auto-flow:row;align-items:stretch}
  .ml-freegrid > .ml-free{min-height:0;position:relative}
  .ml-freegrid > .ml-free > *:not(.ml-edh):not(.ml-edsz){height:100%;box-sizing:border-box;overflow:auto;margin:0}
  .ml-freegrid > .ml-free > .ml-kpis{overflow:visible;padding-top:3px}   /* v208 : liseré des cartes des indicateurs plus coupé */
  .ml-freegrid > .ml-hole{border:1px dashed var(--m-bad);border-radius:8px;background:repeating-linear-gradient(45deg,transparent 0 8px,var(--m-bad-bg) 8px 16px);opacity:.7}
  .ml-editing > .ml-free{cursor:grab;outline:2px dashed var(--m-line);outline-offset:2px;border-radius:10px;touch-action:none}
  .ml-editing > .ml-free:hover,.ml-editing > .ml-free.sel,.ml-editing > .ml-free:focus{outline:2px solid var(--m-accent)}
  .ml-editing > .ml-free > *:not(.ml-edh):not(.ml-edsz){pointer-events:none;user-select:none}
  .ml-edh{position:absolute;top:8px;right:10px;font-size:12px;font-weight:600;padding:2px 8px;border-radius:6px;background:var(--m-accent);color:var(--m-onaccent);z-index:2}
  .ml-edsz{position:absolute;right:4px;bottom:4px;width:22px;height:22px;cursor:nwse-resize;border-right:4px solid var(--m-accent);border-bottom:4px solid var(--m-accent);border-radius:0 0 8px 0;z-index:2}
  .ml-edbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;border:1px solid var(--m-accent);border-radius:10px;background:var(--m-accent-bg);position:fixed;left:50%;transform:translateX(-50%);bottom:16px;width:min(1180px,calc(100vw - 32px));box-sizing:border-box;z-index:9000;box-shadow:0 8px 24px rgba(0,0,0,.18)}
  .ml-edbar[hidden]{display:none}
  body.ml-edmode{padding-bottom:110px}
  .ml-dispbtn{margin-left:auto}
  .ml-dispbtn[hidden]{display:none}
  .ml-freecard{margin-bottom:16px}
  @media (max-width:900px){.ml-grid.ml-freegrid{grid-auto-rows:auto}.ml-freegrid > .ml-free{grid-column:1/-1!important;grid-row:auto!important}.ml-freegrid > .ml-free > *{height:auto!important}.ml-freegrid > .ml-hole{display:none}.ml-dispbtn{display:none}}`,
    /* mlWz2Style */ `
  .ml-wzlay{display:grid;grid-template-columns:250px minmax(0,1fr);gap:20px;align-items:start}
  .ml-wzmain{display:flex;flex-direction:column;gap:16px;min-width:0}
  .ml-wzrail{position:sticky;top:16px;display:flex;flex-direction:column;gap:6px}
  .ml-wzst{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border-radius:10px;border:1px solid transparent}
  .ml-wzst b{display:block;font-size:15px} .ml-wzst small{color:var(--m-muted);font-size:13px}
  .ml-wzn{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-weight:700;background:var(--m-track);flex-shrink:0}
  .ml-wzst.cur{background:var(--m-panel);border-color:var(--m-accent)} .ml-wzst.cur .ml-wzn{background:var(--m-accent);color:var(--m-onaccent)}
  .ml-wzst.done .ml-wzn{background:var(--m-ok-bg);color:var(--m-ok)} .ml-wzst.done small{color:var(--m-ok)}
  .ml-wzsave{margin-top:8px;font-size:13px;color:var(--m-muted);padding:10px 12px;border:1px dashed var(--m-line);border-radius:8px;line-height:1.5}
  .ml-wzchk{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
  .ml-wzchk li{display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:8px;background:var(--m-bg)}
  .ml-wzchk li small{margin-left:auto;color:var(--m-muted);text-align:right}
  .ml-wzi{width:20px;text-align:center;font-weight:700}
  .ml-wzchk li.wait{color:var(--m-muted)} .ml-wzchk li.ok .ml-wzi{color:var(--m-ok)} .ml-wzchk li.ko .ml-wzi,.ml-wzchk li.ko small{color:var(--m-bad)} .ml-wzchk li.run .ml-wzi{color:var(--m-accent)} .ml-wzchk li.warn .ml-wzi{color:var(--m-accent)}
  .ml-wzprobe{display:flex;flex-direction:column;gap:8px}
  .ml-wzk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
  .ml-wzk > div{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--m-line);border-radius:8px} .ml-wzk b{font:700 20px 'Space Grotesk',sans-serif}
  @media (max-width:900px){.ml-wzlay{grid-template-columns:1fr}.ml-wzrail{position:static;flex-direction:row;overflow:auto}.ml-wzst small,.ml-wzsave{display:none}.ml-wzk{grid-template-columns:1fr 1fr}}`,
    /* mlCl2Style */ `
  .ml-blist{display:flex;flex-direction:column;gap:2px}
  .ml-bi{display:flex;align-items:stretch;gap:10px;border-radius:8px;padding:2px 4px 2px 0}
  .ml-bi:hover{background:var(--m-track)}
  .ml-bi .ml-bc{width:4px;border-radius:2px;flex-shrink:0}
  .ml-bit{flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:2px;background:none;border:0;padding:8px 0;color:var(--m-fg);font:14px/1.4 Inter,system-ui,sans-serif;text-align:left;cursor:pointer;min-width:0}
  .ml-bit small{color:var(--m-muted);font-size:12px}
  .ml-bi.rd .ml-bit{color:var(--m-muted)} .ml-bi.rd b{font-weight:500}
  .ml-bx{align-self:center;width:32px;height:32px;min-width:32px}
  .ml-bread summary{cursor:pointer;font-size:13px;color:var(--m-muted);padding:6px 0}
  .ml-bread[open]{display:flex;flex-direction:column;gap:6px}
  .ml-bcgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px 16px}
  .ml-bcl{display:flex;align-items:center;gap:10px;font-size:14px;cursor:pointer}
  .ml-bcl input{width:36px;height:28px;padding:0;border:1px solid var(--m-line);border-radius:6px;background:none;cursor:pointer}
  .ml-bcl .ml-bc{width:4px;height:22px;border-radius:2px}`,
    /* mlSsStyle */ `
  .ml-tcurve{position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:6px;border:1px solid var(--m-line);background:var(--m-panel);color:var(--m-muted);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.55}
  .ml-kpi:hover .ml-tcurve,.ml-tcurve:focus,.ml-tcurve[aria-pressed="true"]{opacity:1}
  .ml-tcurve[aria-pressed="true"]{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  .ml-curves{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:16px}
  .ml-curvec{display:flex;flex-direction:column;gap:6px;border:1px solid var(--m-line);border-radius:8px;padding:10px 12px}
  .ml-curve{width:100%;height:150px;display:block}
  .ml-curvel{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--m-muted)} .ml-curvel b{color:var(--m-fg);font-size:14px}
  .ml-sitedisp[hidden]{display:none}
  @media (max-width:900px){.ml-sitedisp{display:none}}`,
    /* mlApiStyle */ `
  .ml-apiw{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;padding:14px;text-align:left;background:var(--m-panel)}
  .ml-apih{display:flex;align-items:center;gap:12px;flex-wrap:wrap} .ml-apih .ml-inp{flex:1;min-width:220px;min-height:38px}
  .ml-apit{flex:1;overflow:auto;display:flex;flex-direction:column}
  .ml-apir{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) 210px;gap:10px;align-items:center;padding:6px 4px;border-top:1px solid var(--m-line)}
  .ml-apir.on{background:var(--m-ok-bg)}
  .ml-apir code{font:12.5px ui-monospace,monospace;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--m-fg)}
  .ml-apiv{font-size:13px;color:var(--m-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ml-apir select{min-height:34px;font-size:13px}
  @media (max-width:900px){.ml-apir{grid-template-columns:1fr 1fr}.ml-apir select{grid-column:1/-1}}`,
    /* mlMSStyle */ `
  .ml-msbar{flex-direction:row;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
  .ml-msbar #ml-msq{min-height:38px;min-width:240px;flex:0 1 300px}
  .ml-mscb{width:18px;height:18px;accent-color:var(--m-accent);cursor:pointer}
  .ml-crow.ml-mssel{background:var(--m-accent-bg)}
  .ml-mslast{display:flex;flex-direction:column;gap:2px;align-items:flex-start}
  .ml-msacts{display:flex;gap:6px;justify-content:flex-end}
  .ml-msacts .ml-ico{width:32px;height:32px}
  .ml-msbulk{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;width:min(1180px,calc(100vw - 32px));box-sizing:border-box;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 16px;border-radius:12px;border:1px solid var(--m-accent);background:var(--m-accent-bg);box-shadow:0 10px 28px rgba(0,0,0,.2);z-index:9000}
  .ml-msbulk[hidden]{display:none}
  .ml-msbulk .ml-chip svg{width:16px;height:16px}
  body.ml-msmode{padding-bottom:120px}`,
    /* mlPkErrStyle */ `.ml-pkerr{max-width:760px;text-align:left;display:flex;flex-direction:column;gap:12px}.ml-pkerr ul{margin:0;padding-left:20px;line-height:1.7;color:var(--m-fg)}.ml-pkerr pre{text-align:left}`,
    /* mlNcolStyle */ `.ml-nrow{grid-template-columns:minmax(240px,1fr) 90px 76px 90px 90px 90px 100px}
  .ml-ncol2 input{width:38px;height:28px;padding:0;border:1px solid var(--m-line);border-radius:6px;background:none;cursor:pointer}`,
    /* mlAdvStyle */ `
  html.ml-simple [data-act="inspect"],html.ml-simple .ml-fiche [data-y="inspect"],html.ml-simple .ml-wiz [data-w="adv"],
  html.ml-simple section[data-sec="alertes"] .ml-tplb,html.ml-simple section[data-sec="alertes"] .ml-nafields,
  html.ml-simple section[data-sec="ml-collecte"] details.ml-adv,html.ml-simple section[data-sec="apparence"] .av-field:has(#se-css){display:none!important}
  .ml-advrow{border-top:1px solid var(--m-line);margin-top:8px;padding-top:12px}
  .ml-chtitle{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;grid-column:1/-1;margin:8px 0 0}
  .ml-chtitle > div{display:flex;flex-direction:column;gap:4px}
  .ml-chan .ml-chanh{flex-wrap:wrap}
  .ml-chan .ml-chpill{margin-right:auto;margin-left:10px}
  .ml-chan.ml-chfold .ml-chanb{display:none!important}
  .ml-chan .ml-chedit{margin-top:10px;align-self:flex-start}
  html.ml section[data-sec="alertes"] > .ml-chan.ml-chfold{align-self:start!important}
  .ml-chsum{margin-top:6px}
  html.ml section[data-sec="alertes"] #al-msg{grid-column:1/-1;margin:0}`,
    /* mlPersStyle */ `.ml-spers{gap:10px;margin-bottom:16px}.ml-spers summary{cursor:pointer;display:flex;gap:10px;align-items:baseline;list-style:none}.ml-spers summary::before{content:"▸";color:var(--m-muted)}.ml-spers[open] summary::before{content:"▾"}`,
    /* mlSFStyle */ `
  .ml-sflow{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--m-bg) 82%,transparent);backdrop-filter:blur(3px)}
  .ml-sflow[hidden]{display:none}
  .ml-sfcard{position:relative;overflow:hidden;width:min(560px,calc(100vw - 32px));background:var(--m-panel);border:1px solid var(--m-line);border-radius:14px;padding:26px 28px;display:flex;flex-direction:column;gap:14px;box-shadow:0 18px 48px rgba(0,0,0,.22)}
  .ml-sffil{position:absolute;right:-40px;bottom:-60px;width:260px;opacity:.07;pointer-events:none}
  .ml-sfsteps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;position:relative}
  .ml-sfsteps li{display:flex;gap:12px;align-items:flex-start;color:var(--m-muted)}
  .ml-sfsteps li small{display:block;font-size:12.5px;color:var(--m-muted)}
  .ml-sfi{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;background:var(--m-track);font-weight:700;flex-shrink:0}
  .ml-sfsteps li.run,.ml-sfsteps li.ok,.ml-sfsteps li.ko,.ml-sfsteps li.warn{color:var(--m-fg)}
  .ml-sfsteps li.run .ml-sfi{background:var(--m-accent-bg);color:var(--m-accent)} .ml-sfsteps li.ok .ml-sfi{background:var(--m-ok-bg);color:var(--m-ok)}
  .ml-sfsteps li.ko .ml-sfi{background:var(--m-bad-bg);color:var(--m-bad)} .ml-sfsteps li.warn .ml-sfi{background:var(--m-accent-bg);color:var(--m-accent-ink)}
  .ml-sfbar{height:6px;border-radius:3px;background:var(--m-track);overflow:hidden} .ml-sfbar span{display:block;height:100%;background:var(--m-accent);transition:width .4s}
  .ml-sfmsg:empty{display:none}
  body.ml-sfon{overflow:hidden}`,
    /* mlFi2Style */ `
  .ml-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .ml-fhicons{display:flex;gap:8px;align-items:center}
  .ml-fhead .ml-icob{width:44px;height:44px;padding:0;justify-content:center;border-radius:10px}
  .ml-atiles{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}
  .ml-atile{flex-direction:column;justify-content:center;gap:6px;height:auto!important;min-height:78px;padding:10px 6px!important;font-size:13px;text-align:center;line-height:1.2}
  .ml-atile svg{flex-shrink:0}
  .ml-hbt .ml-kpi{height:100%;box-sizing:border-box}
  .ml-curvecard{gap:6px}
  @media (max-width:900px){.ml-hb.ml-hbt{grid-column:span 6}}`,
    /* mlPxStyle */ `
  .ml-pxcard,.ml-pxform{gap:8px}
  .ml-pxsel{width:auto;min-width:220px;max-width:100%}
  .ml-pxrow{grid-column:1/-1}`,
    /* mlPx2Style */ `.ml-wpx{margin:4px 0 12px;max-width:520px}`,
    /* mlPx3Style */ `.ml-pxreq{gap:8px;margin-bottom:16px}`,
    /* mlPx4Style */ `.ml-mspx{display:inline-flex;gap:8px;align-items:center}.ml-mspx select{min-height:36px;width:auto;padding:0 10px}`,
    /* mlReoStyle */ `
  .ml-fpage{flex-direction:row!important;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:8px}
  .ml-fpage > div{display:flex;flex-direction:column;gap:4px;max-width:720px}
  .ml-snote{margin:0;font-size:15px;line-height:1.5}
  html.ml-freeon .ml-lrow2 .ml-steps,html.ml-freeon .ml-lrow2 .ml-seg,html.ml-freeon section[data-sec="ml-dispo"] .ml-lay2 > .ml-sticky{display:none!important}
  html.ml-freeon section[data-sec="ml-dispo"] .ml-lay2{grid-template-columns:1fr!important;max-width:900px}`,
    /* mlV207Style */ `
  .ml-arrsub{display:block;font-weight:400;font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .ml-grk{display:flex;flex-direction:column}
  .ml-grkr{display:grid;grid-template-columns:auto minmax(160px,1fr) minmax(0,2fr);gap:14px;align-items:center;padding:10px 0;border:0;border-top:1px solid var(--m-line);background:transparent;color:var(--m-fg);text-align:left;cursor:pointer;font:inherit}
  .ml-grkr:first-child{border-top:0} .ml-grkr:hover{background:var(--m-accent-bg)}
  .ml-grkn{display:flex;flex-direction:column;gap:4px;min-width:0} .ml-grkg{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .ml-grkcs{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
  .ml-grkc{display:inline-flex;flex-direction:column;align-items:flex-end;padding:4px 10px;border:1px solid var(--m-line);border-radius:8px;min-width:70px}
  .ml-grkc .ml-lab{font-size:11px}
  .ml-hacts{gap:10px}
  .ml-hact{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:96px;min-height:72px;padding:8px 12px;border:1px solid var(--m-line);border-radius:10px;background:var(--m-panel);color:var(--m-fg);font:inherit;font-size:13px;font-weight:500;cursor:pointer;text-decoration:none}
  .ml-hact:hover{border-color:var(--m-accent)} .ml-hact:disabled{opacity:.6;cursor:default}
  .ml-hact.on,.ml-hact[aria-pressed="true"]{background:var(--m-accent);border-color:var(--m-accent);color:var(--m-onaccent)}
  .ml-hico{position:relative;display:inline-flex} .ml-hico .ml-av{width:28px;height:28px;font-size:11px}
  .ml-hext{position:absolute;right:-8px;bottom:-6px;width:18px;height:18px;border-radius:50%;background:var(--m-panel);border:1px solid var(--m-line);display:flex;align-items:center;justify-content:center;color:var(--m-fg)}
  section[data-page="site"] .ml-sitedisp{display:none!important}
  section[data-page="site"]:not(.ml-aff) .ml-spers{display:none!important}
  section[data-page="site"].ml-aff .ml-spers{border-color:var(--m-accent)}
  .ml-ldr{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;max-width:420px}
  .ml-ldrs{width:34px;height:34px;border-radius:50%;border:3px solid var(--m-track);border-top-color:var(--m-accent);animation:av-spin .9s linear infinite;display:inline-block;flex-shrink:0}
  .ml-ldrbar{display:flex;align-items:center;gap:12px;padding:12px 16px;margin-bottom:16px;border:1px solid var(--m-line);border-radius:10px;background:var(--m-panel);font-weight:500}
  .ml-ldrbar .ml-ldrs{width:20px;height:20px;border-width:2px}
  section.ml-loading .ml-grid{opacity:.45;pointer-events:none;transition:opacity .2s}
  @media (max-width:900px){.ml-grkr{grid-template-columns:auto 1fr}.ml-grkcs{grid-column:1/-1;justify-content:flex-start}.ml-hact{min-width:0;flex:1}}`,
    /* mlV209Style */ `
  html.ml-freeon section[data-sec="ml-dispo"] .ml-lay2{max-width:none!important}
  .ml-dtop{display:flex;gap:12px;flex-wrap:wrap;margin:0 0 16px}
  .ml-dtop .ml-seg button{padding:0 16px;min-height:40px;font-size:14px;white-space:nowrap}
  .ml-dcards .ml-lay2 > section.ml-card:first-child{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;padding:12px!important;background:transparent;border:0}
  .ml-dcards .ml-lrow2{flex-direction:column;align-items:flex-start;gap:10px;padding:14px 16px;border:1px solid var(--m-line);border-radius:12px;background:var(--m-panel);position:relative}
  .ml-dcards .ml-lrow2 > .ml-sw{position:absolute;top:14px;right:14px}
  .ml-dcards .ml-lrow2 .ml-lcol{padding-right:56px}
  .ml-mbars{display:flex;gap:10px;align-items:flex-end;height:180px;padding-top:6px}
  .ml-mbar{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;min-width:0}
  .ml-mbar .ml-lab{font-size:11px;white-space:nowrap}
  .ml-mbart{flex:1;width:100%;max-width:56px;display:flex;align-items:flex-end;background:var(--m-track);border-radius:6px;overflow:hidden}
  .ml-mbart > div{width:100%;background:var(--m-accent);border-radius:6px 6px 0 0}`,
    /* mlV210Style */ `.ml-pxnew{grid-column:1/-1;display:flex;flex-direction:column;gap:10px;padding:14px;border:1px dashed var(--m-accent);border-radius:10px;margin:4px 0 8px}`,
    /* mlVpnStyle */ `.ml-vpnhelp{gap:10px;margin-top:16px}.ml-vpnhelp summary{cursor:pointer;display:flex;gap:10px;align-items:baseline;list-style:none}.ml-vpnhelp summary::before{content:"▸";color:var(--m-muted)}.ml-vpnhelp[open] summary::before{content:"▾"}
  .ml-pre{margin:0;padding:12px 14px;border-radius:8px;background:var(--m-track);font-size:12.5px;line-height:1.5;overflow-x:auto;white-space:pre}`
  ].join("\n");
  document.head.appendChild(mlCss4);

  /* ================= v211 : TOUS LES OUTILS *ARR =================
     Connexions → Intégrations : Lidarr, Readarr, Whisparr, Prowlarr, Bazarr (adresse, clé API, essai). Leurs blocs
     apparaissent seuls sur l'accueil dès que l'outil est lié : file, derniers ajouts et manquants (Lidarr, Readarr,
     Whisparr), indexeurs en échec (Prowlarr), sous-titres manquants (Bazarr). La recherche de l'en-tête reste à Radarr et Sonarr. */
  var ML_IK2 = [["lidarr","Lidarr","musique",8686,"Albums manquants"],["readarr","Readarr","livres",8787,"Livres manquants"],["whisparr","Whisparr","vidéos",6969,"Manquants"],
    ["prowlarr","Prowlarr","indexeurs",9696,""],["bazarr","Bazarr","sous-titres",6767,""]];
  var ML_NMALL = {radarr:"Radarr", sonarr:"Sonarr", lidarr:"Lidarr", readarr:"Readarr", whisparr:"Whisparr", prowlarr:"Prowlarr", bazarr:"Bazarr"};
  function mlArrAny(){ return Object.keys(ML_NMALL).some(function(k){ return mlIgOn(k); }); }
  // la file d'attente et les flux couvrent tous les outils liés
  function mlQueueLoad(){
    if(!["radarr","sonarr","lidarr","readarr","whisparr"].some(function(k){ return mlIgOn(k); })){ mlQ = {items:null, errors:{}}; return; }
    fetch("/integ/queue", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
      if(j && j.ok){ mlQ = {items:j.queue || [], errors:j.errors || {}}; mlFeedRedraw(); } }).catch(function(){});
  }
  function mlArrLoad(force){ if(!mlArrAny()) return; if(mlArr.loading || (!force && Date.now() - mlArr.at < 120000)) return;
    mlArr.loading = true;
    fetch("/integ/feed", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){
      mlArr.loading = false; mlArr.at = Date.now(); if(j && j.ok){ mlArr.data = j.feed || {}; mlArr.err = ""; } else mlArr.err = (j && j.error) || "lecture impossible";
      mlFeedRedraw(); }).catch(function(){ mlArr.loading = false; mlArr.at = Date.now(); mlArr.err = "service injoignable"; }); }

  // ---------- cartes des nouveaux outils ----------
  var mlIg2Msg = {};
  
  mlCfgInteg_suite.push(function(_r){ 
    var body = mlBody("ml-integ"); if(!body || !mlIg) return;
    var keep = {}; body.querySelectorAll("input[data-f2]").forEach(function(i){ keep[i.getAttribute("data-k2")+"."+i.getAttribute("data-f2")] = i.value; });
    var old = body.querySelector(".ml-ig2"); if(old) old.remove();
    var H = '<div class="ml-ig2"><h3 class="ml-h3" style="font-size:20px;margin:24px 0 4px">Autres outils *arr</h3><p class="av-hint" style="margin:0 0 14px">Affichage seul : leurs blocs apparaissent sur l\'accueil dès que l\'outil est lié. La clé API reste sur le serveur.</p><div class="ml-igrid">'
      + ML_IK2.map(function(k){ var c = mlIg[k[0]] || {}, m = mlIg2Msg[k[0]], on = mlIgOn(k[0]);
        var st = on ? ["lié", "background:var(--m-ok-bg);color:var(--m-ok)"] : (c.url ? ["désactivé", ML_PILL.neu] : ["non lié", ML_PILL.neu]);
        return '<section class="ml-card" data-ik2="'+k[0]+'"><div class="ml-cap" style="align-items:center"><h3 class="ml-h3">'+k[1]+' <span class="ml-lab" style="font-weight:400">· '+k[2]+'</span></h3><span class="ml-pill" style="'+st[1]+'">'+st[0]+'</span></div>'
          + '<div class="ml-trow"><span><b>Lier '+k[1]+'</b><span class="ml-lab">Blocs de l\'accueil</span></span>'+mlSw(c.enabled, 'data-ig2="enabled" data-k2="'+k[0]+'"', "Activer "+k[1])+'</div>'
          + '<div class="ml-tcgrid"><div class="ml-wf"><label class="ml-lab" for="ml-'+k[0]+'-url2">Adresse</label><input class="ml-inp" id="ml-'+k[0]+'-url2" data-k2="'+k[0]+'" data-f2="url" type="url" spellcheck="false" placeholder="http://192.168.0.x:'+k[3]+'" value="'+mlEsc(keep[k[0]+".url"]!==undefined ? keep[k[0]+".url"] : (c.url || ""))+'"></div>'
          + '<div class="ml-wf"><label class="ml-lab" for="ml-'+k[0]+'-key2">Clé API '+(c.key_set ? '<span style="color:var(--m-ok)">· enregistrée</span>' : "")+'</label><input class="ml-inp" id="ml-'+k[0]+'-key2" data-k2="'+k[0]+'" data-f2="key" type="password" autocomplete="off" spellcheck="false" placeholder="'+(c.key_set ? "laisser vide pour la garder" : "")+'"></div></div>'
          + '<div class="ml-chips"><button class="ml-chip ml-sm" type="button" data-ia2="test" data-k2="'+k[0]+'">Tester et enregistrer</button>'+(c.url || c.key_set ? '<button class="ml-chip ml-sm ml-danger" type="button" data-ia2="forget" data-k2="'+k[0]+'">Oublier</button>' : "")+'</div>'
          + (m ? '<span class="ml-lab" role="status" style="color:'+(m.ok ? "var(--m-ok)" : "var(--m-bad)")+'">'+mlEsc(m.t)+'</span>' : (c.version ? '<span class="ml-lab">Dernier test réussi : '+k[1]+' '+mlEsc(c.version)+'</span>' : ""))
          + '</section>'; }).join("")+'</div></div>';
    var tc = body.querySelector(".ml-tcwrap"); if(tc) tc.insertAdjacentHTML("beforebegin", H); else body.insertAdjacentHTML("beforeend", H);
  });
  function mlIg2Post(url, payload, k, okText){
    mlIg2Msg[k] = {ok:true, t:"…"}; mlCfgInteg();
    return post(url, payload, 30000).then(function(j){
      if(j && j.ok){ if(j.integ) mlIg = j.integ; else return mlIgLoad().then(function(){ mlIg2Msg[k] = {ok:true, t:okText(j)}; mlArr.at = 0; mlArrLoad(true); mlQueueLoad(); mlCfgInteg(); }); mlIg2Msg[k] = {ok:true, t:okText(j)}; mlArr.at = 0; mlArrLoad(true); mlQueueLoad(); if(mlHome) mlHomeRender(); }
      else mlIg2Msg[k] = {ok:false, t:"Échec : "+((j && j.error) || "réponse inattendue")};
      mlCfgInteg();
    }).catch(function(){ mlIg2Msg[k] = {ok:false, t:"Serveur injoignable"}; mlCfgInteg(); });
  }
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-ig2],[data-ia2]"); if(!t || t.disabled) return; e.stopImmediatePropagation();
    var k = t.getAttribute("data-k2"), nm = ML_NMALL[k];
    if(t.hasAttribute("data-ig2")) return mlIg2Post("/integ", {kind:k, enabled:!(mlIg[k] && mlIg[k].enabled)}, k, function(){ return nm+(!(mlIg[k] && mlIg[k].enabled) ? " désactivé." : " activé."); });
    var a = t.getAttribute("data-ia2"), url = (SQ("#ml-"+k+"-url2") || {}).value || "", key = (SQ("#ml-"+k+"-key2") || {}).value || "";
    if(a==="test") return mlIg2Post("/integ/test", {kind:k, url:url, key:key}, k, function(j){ post("/integ", {kind:k, enabled:true}, 15000).then(function(){ mlIgLoad(); }); return "Connexion réussie : "+nm+" "+(j.version || "")+". Lié : ses blocs apparaissent sur l'accueil."; });
    if(a==="forget") return askConfirm("Oublier l'adresse et la clé de "+nm+" ?", true, function(){ mlIg2Post("/integ", {kind:k, forget:true}, k, function(){ return nm+" oublié."; }); });
  }, true);

  // ---------- blocs ----------
  function mlQCard2(kind, c){
    c = c || {}; if(!mlIgOn(kind)) return null; var nm = ML_NMALL[kind], n = c.lines || 5;
    var it = mlQ.items===null ? null : (mlQ.items || []).filter(function(q){ return q.kind===kind; }), err = mlQ.errors && mlQ.errors[kind];
    var body = it===null ? '<span class="ml-lab">Lecture de la file…</span>' : (it.length ? it.slice(0, n).map(function(q){
        return '<div class="ml-qrow"><div class="ml-qmain"><span style="font-weight:600">'+mlEsc(q.title)+'</span><div class="ml-track" style="height:8px"><div class="ml-fill" style="background:var(--m-accent)" data-w="'+(q.pct==null ? 0 : q.pct)+'%"></div></div></div>'
          + '<div class="ml-qside"><span class="ml-num" style="font-weight:600">'+(q.pct==null ? "—" : mlFr(q.pct, 0)+" %")+'</span><span class="ml-lab">'+mlEsc(ML_QST[String(q.status || "").toLowerCase()] || q.status || "")+'</span></div></div>'; }).join("") : '<span class="ml-lab">Rien en cours.</span>');
    return mlCard("File "+nm, "File "+nm, '<span class="ml-lab">'+(it ? it.length+" en cours" : "")+'</span>', body + (err ? '<span class="ml-lab ml-note" style="color:var(--m-bad)">'+mlEsc(nm+" : "+err)+'</span>' : ""));
  }
  function mlFeedCard(kind, what, title, c, empty){
    c = c || {}; if(!mlIgOn(kind)) return null; mlArrLoad(false); var nm = ML_NMALL[kind], n = c.lines || 5, f = mlArr.data ? mlArr.data[kind] : null;
    var list = f ? f[what] || [] : null, err = f && f.errors && f.errors[what];
    var side = '<span class="ml-lab">'+(f && f.missingTotal!=null && what==="missing" ? mlFr(f.missingTotal, 0)+(kind==="prowlarr" ? " sur "+(f.indexers || 0) : " au total") : "")+'</span>';
    var body = !f ? '<span class="ml-lab">'+(mlArr.err ? "Lecture impossible : "+mlEsc(mlArr.err) : "Lecture de "+nm+"…")+'</span>' : err ? '<span class="ml-lab" style="color:var(--m-bad)">'+mlEsc(nm+" : "+err)+'</span>'
      : !list.length ? '<span class="ml-lab">'+empty+'</span>'
      : list.slice(0, n).map(function(x){ return '<div class="ml-tcrow"><span class="ml-tcn" title="'+mlEsc(x.title)+'">'+mlEsc(x.title)+(x.sub ? '<span class="ml-lab ml-arrsub">'+mlEsc(x.sub)+'</span>' : "")+'</span><span class="ml-lab">'+mlEsc(x.quality || "")+'</span><span class="ml-lab">'+mlEsc(x.date ? mlAgoIso(x.date) : "")+'</span></div>'; }).join("");
    return mlCard(title, title, side, body);
  }
  var ML_B2 = {};
  ML_IK2.forEach(function(k){ var K = k[1];
    if(k[4]){ ML_B2["q"+K] = [k[0], "File "+K, "Envois en cours dans "+K+" : progression", function(c){ return mlQCard2(k[0], c); }];
      ML_B2["r"+K] = [k[0], "Derniers ajouts · "+K, "Importés récemment dans "+K, function(c){ return mlFeedCard(k[0], "recent", "Derniers ajouts · "+K, c, "Rien d'importé récemment."); }];
      ML_B2["m"+K] = [k[0], k[4]+" · "+K, "Surveillés, sortis, sans fichier", function(c){ return mlFeedCard(k[0], "missing", k[4]+" · "+K, c, "Rien ne manque."); }]; }
  });
  ML_B2.ixProwlarr = ["prowlarr", "Indexeurs en échec · Prowlarr", "Indexeurs que Prowlarr a mis de côté", function(c){ return mlFeedCard("prowlarr", "missing", "Indexeurs en échec · Prowlarr", c, "Tous les indexeurs répondent."); }];
  ML_B2.subBazarr = ["bazarr", "Sous-titres manquants · Bazarr", "Épisodes et films sans les sous-titres voulus", function(c){ return mlFeedCard("bazarr", "missing", "Sous-titres manquants · Bazarr", c, "Aucun sous-titre ne manque."); }];
  Object.keys(ML_B2).forEach(function(b){ var x = ML_B2[b]; ML_BLOCK[b] = x[3]; ML_BLABEL[b] = x[1]+" (si "+ML_NMALL[x[0]]+" est lié)"; ML_BDESC[b] = x[2]; ML_LINES[b] = 5;
    if(!ML_LAYOUT_DEF.some(function(d){ return d.k===b; })) ML_LAYOUT_DEF.push({k:b, span:6, on:true}); ML_NEWB[b] = [ML_BLABEL[b], x[2], x[0]]; });
  var _mlAvail211 = mlAvail; mlAvail = function(k){ return ML_B2[k] ? mlIgOn(ML_B2[k][0]) : _mlAvail211(k); };
  var _mlLinesOf211 = mlLinesOf; mlLinesOf = function(k, v){ if(ML_B2[k]){ v = +v; return (v >= 3 && v <= 20) ? v : 5; } return _mlLinesOf211(k, v); };

  /* ================= v213 : INTÉGRATIONS EN TITRES, GRADES SUR UNE LIGNE, BLOCS QUI S'ADAPTENT À LEUR TAILLE =================
     - Connexions → Intégrations : Radarr, Sonarr, Lidarr, Readarr, Whisparr, Prowlarr, Bazarr et les clients torrent dans un
       même ensemble ; chaque carte ne montre que son titre et son état, un clic ouvre sa configuration.
     - Grades et compteurs : un site par vignette, sur une ligne : logo, nom, grade dessous ; les compteurs au survol ;
       « Choisir » règle les sites affichés.
     - Les blocs s'adaptent à leur largeur (requêtes de conteneur) quand on les rétrécit ou les agrandit. */
  // ---------- intégrations : un seul ensemble, cartes repliables ----------
  var mlIgOpen = {};
  mlCfgInteg_suite.push(function(){
    var body = mlBody("ml-integ"); if(!body || !mlIg) return;
    var grid = body.querySelector(".ml-igrid"), ig2 = body.querySelector(".ml-ig2");
    if(grid && ig2){ ig2.querySelectorAll("section[data-ik2]").forEach(function(c){ grid.appendChild(c); }); ig2.remove(); }
    var hint = body.querySelector(":scope > .av-hint"); if(hint) hint.textContent = "Clique un outil pour ouvrir sa configuration. Les clés et mots de passe restent sur le serveur : le navigateur ne les reçoit jamais. Les blocs de l'accueil apparaissent dès qu'un outil est lié.";
    body.querySelectorAll("section.ml-card[data-ik],section.ml-card[data-ik2],section.ml-card[data-tcard]").forEach(function(card){
      var k = card.getAttribute("data-ik") || card.getAttribute("data-ik2") || card.getAttribute("data-tcard"), cap = card.querySelector(".ml-cap");
      if(card.hasAttribute("data-ik") && cap && !cap.querySelector(".ml-pill")){ var on = mlIgOn(k), c = mlIg[k] || {};
        cap.insertAdjacentHTML("beforeend", '<span class="ml-pill" style="'+(on ? "background:var(--m-ok-bg);color:var(--m-ok)" : ML_PILL.neu)+'">'+(on ? "lié" : c.url ? "désactivé" : "non lié")+'</span>'); }
      card.classList.add("ml-igc"); card.classList.toggle("ml-coll", !mlIgOpen[k]);
      if(cap){ cap.setAttribute("data-igt", k); cap.setAttribute("role", "button"); cap.setAttribute("tabindex", "0"); cap.setAttribute("aria-expanded", String(!!mlIgOpen[k])); }
    });
  });
  sov.addEventListener("click", function(e){
    var cap = e.target.closest("[data-igt]"); if(!cap || e.target.closest("button,input,select,a,.ml-sw")) return;
    var k = cap.getAttribute("data-igt"); mlIgOpen[k] = !mlIgOpen[k];
    var card = cap.closest(".ml-igc"); if(card){ card.classList.toggle("ml-coll", !mlIgOpen[k]); cap.setAttribute("aria-expanded", String(!!mlIgOpen[k])); if(mlIgOpen[k]){ var f = card.querySelector("input"); if(f) f.focus(); } }
  });
  sov.addEventListener("keydown", function(e){ var cap = e.target.closest && e.target.closest("[data-igt]"); if(cap && (e.key==="Enter" || e.key===" ") && e.target===cap){ e.preventDefault(); cap.click(); } });

  // ---------- Grades et compteurs ----------
  var mlRkPick = false;
  function mlRkHidden(){ return (mlUi && Array.isArray(mlUi.rankHide)) ? mlUi.rankHide : []; }
  ML_BLOCK.ranks = function(c){
    var all = c.rows.filter(function(r){ return r.rang || r.oth.length; }).sort(function(a, b){ return a.name.localeCompare(b.name, "fr"); });
    if(!all.length) return null; var hid = mlRkHidden(), rows = all.filter(function(r){ return hid.indexOf(r.name) < 0; });
    var pick = mlRkPick ? '<div class="ml-chips ml-rkpick" role="group" aria-label="Sites affichés">'+all.map(function(r){ return '<button class="ml-chip ml-sm" type="button" data-rkh="'+mlEsc(r.name)+'" aria-pressed="'+(hid.indexOf(r.name) < 0)+'">'+mlEsc(r.name)+'</button>'; }).join("")+'</div>' : "";
    return '<section class="ml-card hov" aria-label="Grades et compteurs"><div class="ml-cap"><h2 class="ml-h3">Grades et compteurs</h2><span class="ml-chips"><span class="ml-lab">'+rows.length+' / '+all.length+'</span><button class="ml-chip ml-sm" type="button" data-rkp="1" aria-pressed="'+mlRkPick+'">'+(mlRkPick ? "Terminé" : "Choisir")+'</button></span></div>'+pick
      + '<div class="ml-grk2">'+rows.map(function(r){ var gi = mlGradeSince(r.name), since = gi.since && gi.first && gi.since.getTime() > gi.first.getTime() ? gi.since : null;
          var ctr = r.oth.map(function(s){ var i = s.indexOf(":"), k = s.slice(0, i).trim(), v = s.slice(i+1).trim(); return k ? '<span><span class="ml-lab">'+mlEsc(mlStatLabel(k))+'</span><b class="ml-num">'+mlEsc(v)+'</b></span>' : ""; }).join("");
          var pop = (ctr || '<span class="ml-lab">aucun compteur relevé</span>')+(since ? '<span class="ml-lab">grade depuis le '+since.toLocaleDateString("fr-FR", {day:"numeric", month:"short"})+(gi.prev ? " (avant : "+mlEsc(gi.prev)+")" : "")+'</span>' : "");
          return '<button class="ml-grt" type="button" data-open="'+mlEsc(r.name)+'" aria-label="'+mlEsc(r.name+(r.rang ? " : "+r.rang : ""))+'">'+mlAvatar(r.name)+'<span class="ml-grtn">'+mlEsc(r.name)+'</span>'
            + (r.rang ? '<span class="ml-pill" style="'+ML_PILL.acc+'">'+mlEsc(r.rang)+'</span>' : '<span class="ml-lab">—</span>')+'<span class="ml-grtpop" role="tooltip">'+pop+'</span></button>'; }).join("")
      + (rows.length ? "" : '<span class="ml-lab">Aucun site choisi : « Choisir » pour en afficher.</span>')+'</div></section>';
  };

  var mlV213Style = document.createElement("style");
  mlV213Style.textContent = `
  .ml-igc .ml-cap[data-igt]{cursor:pointer;gap:10px}
  .ml-igc .ml-cap[data-igt]::after{content:"▾";color:var(--m-muted);margin-left:6px;transition:transform .2s}
  .ml-igc.ml-coll .ml-cap[data-igt]::after{transform:rotate(-90deg)}
  .ml-igc.ml-coll > :not(.ml-cap){display:none!important}
  .ml-igc.ml-coll{gap:0}
  section[data-sec="ml-integ"] .ml-igrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr))!important;align-items:start}
  .ml-grk2{display:flex;flex-wrap:wrap;gap:10px}
  .ml-grt{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;width:108px;padding:12px 8px;border:1px solid var(--m-line);border-radius:12px;background:var(--m-panel);color:var(--m-fg);font:inherit;cursor:pointer;text-align:center}
  .ml-grt:hover,.ml-grt:focus-visible{border-color:var(--m-accent)}
  .ml-grtn{font-size:13px;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ml-grt .ml-pill{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ml-grtpop{position:absolute;left:50%;top:calc(100% + 6px);transform:translateX(-50%);z-index:20;min-width:180px;display:none;flex-direction:column;gap:6px;padding:10px 12px;border:1px solid var(--m-line);border-radius:10px;background:var(--m-panel);box-shadow:0 10px 24px rgba(0,0,0,.18);text-align:left}
  .ml-grtpop > span{display:flex;justify-content:space-between;gap:12px}
  .ml-grt:hover .ml-grtpop,.ml-grt:focus-visible .ml-grtpop{display:flex}
  .ml-hb:has(.ml-grt:hover){z-index:5}
  .ml-freegrid > .ml-free > section:has(.ml-grk2){overflow:visible!important}
  .ml-rkpick{margin-bottom:4px}
  /* blocs qui s'adaptent à leur largeur */
  .ml-hb{container-type:inline-size;container-name:bloc}
  @container bloc (max-width:420px){
    .ml-cap > .ml-lab,.ml-cap > span.ml-lab{display:none}
    .ml-brow{flex-wrap:wrap;row-gap:4px}
    .ml-brow > :not(.ml-lnk):not(.ml-track){margin-left:auto}
    .ml-brow .ml-track{order:3;flex:1 1 100%}
    .ml-tcrow{grid-template-columns:minmax(0,1fr) auto!important}
    .ml-tcrow > :nth-child(3){display:none}
    .ml-qrow{flex-direction:column;align-items:stretch}
    .ml-kpis{grid-template-columns:1fr 1fr!important}
    .ml-mbars{height:140px}
  }
  @container bloc (max-width:260px){
    .ml-big{font-size:clamp(18px,11cqi,30px)!important}
    .ml-kpis{grid-template-columns:1fr!important}
    .ml-card{padding:14px!important}
    .ml-grt{width:calc(50% - 5px)}
    .ml-mbar .ml-lab.ml-num{display:none}
  }
  @container bloc (min-width:900px){
    .ml-big{font-size:clamp(30px,3.4cqi,40px)}
    .ml-mbars{height:220px}
  }`;
  document.head.appendChild(mlV213Style);

  /* ================= v214 : TOUS LES BLOCS SUR LES STATISTIQUES, ET DES PAGES À SOI =================
     - Statistiques : tous les blocs de l'accueil s'y ajoutent (éteints au départ), réglés dans Mon dashboard → Disposition.
     - Pages personnalisées (ui.pages) : un nom, des blocs choisis parmi tous ceux de Malinois, leur nombre de lignes, et
       leur place (« Disposer », comme l'accueil). Chacune a son onglet dans le menu et son adresse #/p/<id>.
       Créées dans Mon dashboard → Disposition : page vide, ou modèle « Téléchargements » (clients torrent et outils *arr). */
  // ---------- Statistiques : le catalogue complet ----------
  var ML_SDEF_BASE = {}; ML_SDEF.forEach(function(d){ ML_SDEF_BASE[d[0]] = 1; });
  ML_LAYOUT_DEF.forEach(function(d){ if(!ML_SDEF_BASE[d.k] && ML_BLOCK[d.k]) ML_SDEF.splice(ML_SDEF.length - 1, 0, [d.k, (ML_BLABEL[d.k] || d.k).replace(/ \(.*\)$/, "")]); if(!ML_STW[d.k]) ML_STW[d.k] = d.span || 6; if(!ML_STLAB[d.k]) ML_STLAB[d.k] = (ML_BLABEL[d.k] || d.k).replace(/ \(.*\)$/, ""); });
  function mlSBOn(k){ var o = mlSB()[k]; return o ? o.on!==false : !!ML_SDEF_BASE[k]; }
  function mlStatBlocks(ctx, per){
    ctx = Object.assign({}, ctx, {alerts:ctx.rows ? mlAlerts(ctx.rows) : []});
    return ML_SDEF.filter(function(d){ return mlSBOn(d[0]) && (ML_SDEF_BASE[d[0]] || mlAvail(d[0])); }).map(function(d){ var k = d[0], c = Object.assign({}, ctx, {lines:mlSBLines(k)});
      var h = k==="evo" ? mlEvoBlock() : k==="gain" ? mlGainBlock(per, c.lines) : (ML_BLOCK[k] ? ML_BLOCK[k](c) : null);
      return [k, ML_STW[k] || 6, h]; });
  }

  // ---------- pages personnalisées ----------
  function mlPages(){ return (mlUi && Array.isArray(mlUi.pages)) ? mlUi.pages.filter(function(p){ return p && p.id && /^[a-z0-9]{2,16}$/.test(p.id); }) : []; }
  function mlPageById(id){ return mlPages().filter(function(p){ return p.id===id; })[0] || null; }
  function mlCurPageId(){ var m = (location.hash || "").match(/^#\/p\/([a-z0-9]{2,16})/); return m ? m[1] : null; }
  var _mlPage214 = mlPage;
  mlPage = function(){ var id = mlCurPageId(); if(id && mlPageById(id)) return "p"; return _mlPage214(); };
  // le catalogue : tous les blocs de Malinois
  function mlCatalog(){ var seen = {}, out = [];
    ML_LAYOUT_DEF.forEach(function(d){ if(ML_BLOCK[d.k] && !seen[d.k]){ seen[d.k] = 1; out.push([d.k, (ML_BLABEL[d.k] || d.k).replace(/ \(.*\)$/, "")]); } });
    ML_SDEF.forEach(function(d){ if(!seen[d[0]]){ seen[d[0]] = 1; out.push(d); } });
    return out; }
  var mlPg = el('<section class="ml-page" data-page="p" hidden></section>'); mlMain.appendChild(mlPg);
  var mlPgBtn = mlDispBtn(); mlPgBtn.id = "ml-disposer-page";
  function mlPgBlocks(p){ return (p.blocks && typeof p.blocks==="object") ? p.blocks : {}; }
  function mlPageRender(){
    var p = mlPageById(mlCurPageId()); if(!p || mlPage()!=="p") return;
    mlHistLoad();
    var H = '<div class="ml-ph"><div><h1 class="ml-h1">'+mlEsc(p.name)+'</h1><span class="ml-lab">Page personnalisée · ses blocs se règlent dans Configuration → Mon dashboard → Disposition</span></div></div>';
    if(!mlD.loaded){ mlPg.innerHTML = H + '<div class="ml-ldrbar"><span class="ml-ldrs"></span>Chargement…</div>'; return; }
    var rows = mlRows(), ctx = {rows:rows, alerts:mlAlerts(rows)}, bl = mlPgBlocks(p);
    var list = mlCatalog().filter(function(d){ return bl[d[0]] && bl[d[0]].on; }).map(function(d){ var k = d[0], c = Object.assign({}, ctx, {lines:bl[k].lines || ML_LINES[k] || 8});
      var h = !mlAvail(k) && !ML_SDEF_BASE[k] ? null : k==="evo" ? mlEvoBlock() : k==="gain" ? mlGainBlock("90", c.lines) : (ML_BLOCK[k] ? ML_BLOCK[k](c) : null);
      return [k, ML_STW[k] || 6, h]; }).filter(function(b){ return b[2]; });
    mlPg.innerHTML = H + (list.length ? '<div class="ml-grid">'+list.map(function(b){ return '<div class="ml-hb" data-k="'+b[0]+'" style="--span:'+b[1]+'">'+b[2]+'</div>'; }).join("")+'</div>'
      : '<section class="ml-card"><h2 class="ml-h3">Cette page est vide</h2><span class="ml-lab">Choisis ses blocs dans Configuration → Mon dashboard → Disposition. Les blocs d\'un outil (Radarr, qBittorrent…) n\'apparaissent que si l\'outil est lié.</span><div class="ml-chips"><button class="ml-chip on" type="button" data-pgcfg="1">Choisir les blocs</button></div></section>');
    mlPg.querySelectorAll(".ml-fill").forEach(function(f){ f.style.width = f.getAttribute("data-w"); });
    var ph = mlPg.querySelector(".ml-ph"); if(ph && list.length) ph.appendChild(mlPgBtn);
    mlFreePg.apply();
  }
  var mlFreePg = MLFree({title:"page", packKey:function(){ return "p:"+mlCurPageId(); }, grid:function(){ return mlPg.querySelector(".ml-grid"); }, btn:mlPgBtn,
    label:function(k){ return ML_STLAB[k] || (ML_BLABEL[k] || k).replace(/ \(.*\)$/, ""); },
    saved:function(){ var p = mlPageById(mlCurPageId()); return (p && p.places && typeof p.places==="object") ? p.places : {}; },
    defW:function(k){ return ML_STW[k] || 6; },
    save:function(list){ var p = mlPageById(mlCurPageId()); if(!p) return; var pl = {}; list.forEach(function(b){ pl[b.k] = {x:b.x, y:b.y, w:b.w}; if(b.hand) pl[b.k].h = b.h; }); p.places = pl; },
    reset:function(){ var p = mlPageById(mlCurPageId()); if(p) p.places = {}; },
    rerender:function(){ mlPageRender(); }});
  mlFreePg.o.minW = 2;
  mlPgBtn.addEventListener("click", function(){ mlFreePg.start(); });
  mlPg.addEventListener("click", function(e){
    var t = e.target.closest("[data-open],[data-pgcfg]"); if(!t) return;
    if(t.hasAttribute("data-pgcfg")){ mlUi.dispoPage = "p:"+mlCurPageId(); mlSave(); mlOpenCfg("ml-dispo"); return; }
    var r = mlAllRows().filter(function(x){ return x.name===t.getAttribute("data-open"); })[0]; if(r) mlGo("site/"+r.slug);
  });
  function mlPagesNav(){
    mlNav.querySelectorAll(".ml-tab[data-cp]").forEach(function(b){ b.remove(); });
    mlPages().forEach(function(p){ var b = el('<button class="ml-tab" type="button"></button>'); b.textContent = p.name; b.setAttribute("data-cp", p.id); b.setAttribute("data-page", "p:"+p.id);
      b.addEventListener("click", function(){ mlGo("p/"+p.id); }); mlNav.appendChild(b); });
    var cur = mlCurPageId(); mlNav.querySelectorAll(".ml-tab[data-cp]").forEach(function(b){ if(mlPage()==="p" && b.getAttribute("data-cp")===cur) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  }
  mlRouteHooks.push(function(p){ mlPagesNav(); if(p==="p") mlPageRender(); if(mlFreeAct===mlFreePg && p!=="p"){ mlFreePg.ed = null; mlFreeAct = null; mlEdBar(); } });
  mlDataHooks.push(function(){ if(mlPage()==="p") mlPageRender(); });
  var _mlHistChanged214 = mlHistChanged; mlHistChanged = function(){ _mlHistChanged214.apply(this, arguments); if(mlPage()==="p") mlPageRender(); };
  mlApply_suite.push(function(){ mlPagesNav(); });
  mlPagesNav();

  // ---------- Disposition : Accueil, Statistiques et les pages ----------

  function mlPgPut(id, fn){ var ps = mlPages(); ps.forEach(function(p){ if(p.id===id) fn(p); }); mlUi.pages = ps; mlSave(); mlApply(); mlCfgRender(); }

  var mlV214Style = document.createElement("style");
  mlV214Style.textContent = `
  .ml-pgedit{flex-direction:row!important;align-items:flex-end;gap:16px;flex-wrap:wrap}
  .ml-pgseg{flex-wrap:wrap}
  .ml-tab[data-cp]{font-style:normal}`;
  document.head.appendChild(mlV214Style);

  /* ================= v215 : UN OUTIL NON ACTIVÉ, PAS DE BLOC =================
     Dans Mon dashboard → Disposition (Accueil, Statistiques, pages personnalisées), les blocs d'un outil non activé
     (Radarr, Readarr, qBittorrent…) ne sont plus proposés : ils arrivent dès que l'outil est lié dans Connexions. */
  var ML_TOOLB = {dl:"un client torrent", recent:"un client torrent", topSeeded:"un client torrent", qRadarr:"Radarr", qSonarr:"Sonarr"};
  function mlToolOf(k){ if(ML_TOOLB[k]) return ML_TOOLB[k]; var x = ML_NEWB[k]; return x ? ({radarr:"Radarr", sonarr:"Sonarr", lidarr:"Lidarr", readarr:"Readarr", whisparr:"Whisparr", prowlarr:"Prowlarr", bazarr:"Bazarr", rtorrent:"rTorrent", qbittorrent:"qBittorrent"})[x[2]] : null; }
  sov.addEventListener("click", function(e){ if(e.target.closest("[data-goint]")){ setTab("ml-integ"); mlCfgRender(); } });
  (function(){ var st = document.createElement("style"); st.textContent = ".ml-lrow2[hidden]{display:none!important}"; document.head.appendChild(st); })();

  /* ================= v216 : MON DASHBOARD RÉORGANISÉ — PAGES, APPARENCE, GÉNÉRAL =================
     - Pages (ex-Disposition) : à gauche la liste des pages (Accueil, Statistiques, les tiennes ; glisser pour l'ordre des
       onglets, page de démarrage marquée, « Nouvelle page ») ; à droite l'éditeur : nom, ouvrir et disposer, places
       automatiques, page de démarrage, supprimer ; les blocs rangés par famille, filtre et recherche. Les blocs d'un outil
       non activé ne sont pas proposés. La place et la taille se règlent sur la page, avec « Disposer ».
     - Apparence : le visuel seul ; le nom et l'adresse s'enregistrent en quittant le champ (plus de bouton).
     - Général (pleine page, deux colonnes) : page de démarrage, disposition libre, mode avancé, remise à zéro ;
       le bandeau d'alertes en blocs à interrupteur. */
  ML_GROUPS.forEach(function(g){ if(g.id==="dash"){ g.subs = [["ml-dispo","Pages"],["apparence","Apparence"],["ml-general","Général"]]; g.desc = "Tes pages et leurs blocs, l'apparence, la page de démarrage et le bandeau d'alertes."; } });
  (function(){ var main = sov.querySelector(".cfg-main"), ap = main.querySelector('section[data-sec="apparence"]'), sec = el('<section class="cfg-sec" data-sec="ml-general"><h2>Général</h2><div class="ml-cfgbody"></div></section>');
    if(ap && ap.nextSibling) main.insertBefore(sec, ap.nextSibling); else main.appendChild(sec); })();
  var ML_FAM = [["Vue d'ensemble", ["alerts","kpis","sites","calendar"]],
    ["Classements et statistiques", ["topUp","topRatio","gain","evo","upBars","ratioBars","donut","gainBars","monthly","dlBars","bonusBars","seed","ranks"]],
    ["Téléchargements", ["dl","recent","recentRt","recentQb","topSeeded"]],
    ["Médias", ["qRadarr","rRecent","rMissing","qSonarr","sRecent","sMissing","qLidarr","rLidarr","mLidarr","qReadarr","rReadarr","mReadarr","qWhisparr","rWhisparr","mWhisparr","ixProwlarr","subBazarr"]],
    ["Suivi des sites", ["uptime"]]];
  var mlD6 = {f:"tous", q:""};
  function mlD6Sel(){ var v = mlUi && mlUi.dispoPage; if(v==="stats") return "stats"; if(typeof v==="string" && v.indexOf("p:")===0 && mlPageById(v.slice(2))) return v; return "accueil"; }
  function mlStartRoute(){ var s = mlUi && mlUi.startPage; if(s==="statistiques") return s; if(typeof s==="string" && /^p\//.test(s) && mlPageById(s.slice(2))) return s; return "accueil"; }
  function mlD6Label(k){ return (ML_STLAB[k] || ML_BLABEL[k] || k).replace(/ \(.*\)$/, ""); }
  function mlD6Hidden(k){ return !!mlToolOf(k) && !mlAvail(k); }
  // les blocs d'une page : [{k, on, lines|null}]
  function mlD6Blocks(sel){
    if(sel==="accueil") return mlLayout().filter(function(b){ return ML_BLOCK[b.k]; }).map(function(b){ return {k:b.k, on:!!b.on, lines:b.lines || null}; });
    if(sel==="stats") return ML_SDEF.map(function(d){ var k = d[0]; return {k:k, on:mlSBOn(k), lines:/^(kpis|evo|donut|ranks|alerts|calendar)$/.test(k) ? null : mlSBLines(k)}; });
    var p = mlPageById(sel.slice(2)), bl = p ? mlPgBlocks(p) : {};
    return mlCatalog().map(function(d){ var k = d[0], o = bl[k] || {}; return {k:k, on:!!o.on, lines:/^(kpis|evo|donut|ranks|alerts|calendar)$/.test(k) ? null : (o.lines || ML_LINES[k] || 8)}; });
  }
  function mlD6Set(sel, k, fn){
    if(sel==="accueil"){ var lay = mlLayout(); lay.forEach(function(b){ if(b.k===k) fn(b); });
      mlUi.layout = lay.map(function(b){ var o = {k:b.k, on:b.on, span:b.span, rows:b.rows, lines:b.lines}; if(b.x!=null){ o.x = b.x; o.y = b.y; } if(b.h) o.h = b.h; return o; }); mlSave(); mlApply(); mlCfgRender(); return; }
    if(sel==="stats") return mlSBPut(k, fn);
    mlPgPut(sel.slice(2), function(p){ var bl = Object.assign({}, mlPgBlocks(p)), o = Object.assign({on:false, lines:ML_LINES[k] || 8}, bl[k] || {}); fn(o); bl[k] = o; p.blocks = bl; });
  }
  function mlCfgDispo(){
    var body = mlBody("ml-dispo"); if(!body) return;
    var sel = mlD6Sel(), start = mlStartRoute(), pages = [["accueil","Accueil","accueil"],["stats","Statistiques","statistiques"]].concat(mlPages().map(function(p){ return ["p:"+p.id, p.name, "p/"+p.id]; }));
    var cnt = function(s){ return mlD6Blocks(s).filter(function(b){ return b.on && !mlD6Hidden(b.k); }).length; };
    var list = '<span class="ml-lab" style="margin:0 0 4px 4px">Pages · glisser les tiennes pour l\'ordre du menu</span>'
      + pages.map(function(x){ var cp = x[0].indexOf("p:")===0;
          return '<button class="ml-d6pg" type="button" data-d6pg="'+mlEsc(x[0])+'"'+(cp ? ' draggable="true"' : "")+(x[0]===sel ? ' aria-current="true"' : "")+'><span class="ml-d6grip" aria-hidden="true">'+(cp ? "⋮⋮" : "")+'</span><span class="ml-d6pn">'+mlEsc(x[1])+'</span>'
            + (x[2]===start ? '<span class="ml-d6home">démarrage</span>' : "")+'<span class="ml-pill">'+cnt(x[0])+' bloc'+(cnt(x[0])>1?"s":"")+'</span></button>'; }).join("")
      + '<button class="ml-chip ml-sm" type="button" data-d6new="1" style="margin-top:6px">＋ Nouvelle page</button>';
    var p = sel.indexOf("p:")===0 ? mlPageById(sel.slice(2)) : null, name = p ? p.name : (sel==="stats" ? "Statistiques" : "Accueil"), route = p ? "p/"+p.id : (sel==="stats" ? "statistiques" : "accueil");
    var bl = mlD6Blocks(sel), byK = {}; bl.forEach(function(b){ byK[b.k] = b; });
    var off = {}; bl.forEach(function(b){ if(mlD6Hidden(b.k)) off[mlToolOf(b.k)] = 1; });
    var q = mlD6.q.toLowerCase(), seen = {}, n = 0;
    var fams = ML_FAM.map(function(f){ return [f[0], f[1]]; }); fams.push(["Autres", bl.map(function(b){ return b.k; }).filter(function(k){ return !ML_FAM.some(function(f){ return f[1].indexOf(k) >= 0; }); })]);
    var H = fams.map(function(f){
      var items = f[1].filter(function(k){ var b = byK[k]; if(!b || seen[k] || mlD6Hidden(k)) return false; if(mlD6.f==="on" && !b.on) return false;
        if(q && (mlD6Label(k)+" "+(ML_BDESC[k] || "")).toLowerCase().indexOf(q) < 0) return false; return true; });
      items.forEach(function(k){ seen[k] = 1; }); if(!items.length) return ""; n += items.length;
      var on = items.filter(function(k){ return byK[k].on; }).length;
      return '<div class="ml-d6fam"><h3 class="ml-h3">'+f[0]+'</h3><span class="ml-lab">'+on+' affiché'+(on>1?"s":"")+' sur '+items.length+'</span></div><div class="ml-d6grid">'
        + items.map(function(k){ var b = byK[k];
            return '<div class="ml-d6b'+(b.on ? "" : " off")+'" data-d6k="'+k+'"><span class="ml-d6t">'+mlEsc(mlD6Label(k))+'</span><span class="ml-lab">'+mlEsc(ML_BDESC[k] || "")+'</span>'
              + (b.lines ? '<span class="ml-d6ln">Lignes <button class="ml-step2" type="button" data-d6ln="-1" aria-label="Moins de lignes">–</button><b class="ml-num">'+b.lines+'</b><button class="ml-step2" type="button" data-d6ln="1" aria-label="Plus de lignes">+</button></span>' : "")
              + mlSw(b.on, 'data-d6on="1"', "Afficher "+mlD6Label(k))+'</div>'; }).join("")+'</div>'; }).join("") || '<p class="ml-lab">Aucun bloc pour ce filtre.</p>';
    var o = Object.keys(off);
    body.innerHTML = '<div class="ml-d6"><aside class="ml-d6list" aria-label="Pages">'+list+'</aside><div class="ml-d6main">'
      + '<section class="ml-card ml-d6head"><div class="ml-d6row"><label class="ml-wf" style="flex:1;min-width:220px"><span class="ml-lab">Nom (onglet du menu)</span><input class="ml-inp" id="ml-d6name" maxlength="30" value="'+mlEsc(name)+'"'+(p ? "" : " disabled")+'></label>'
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-d6a="open">Ouvrir et disposer</button><button class="ml-chip" type="button" data-d6a="auto">Places automatiques</button>'
      + '<button class="ml-chip" type="button" data-d6a="start"'+(route===start ? " disabled" : "")+'>'+(route===start ? "Page de démarrage" : "En faire la page de démarrage")+'</button>'+(p ? '<button class="ml-chip ml-danger" type="button" data-d6a="del" style="color:var(--m-bad)">Supprimer</button>' : "")+'</div></div>'
      + '<div class="ml-d6row"><div class="ml-seg" role="group" aria-label="Filtre"><button type="button" data-d6f="tous" aria-pressed="'+(mlD6.f==="tous")+'">Tous</button><button type="button" data-d6f="on" aria-pressed="'+(mlD6.f==="on")+'">Affichés</button></div>'
      + '<input class="ml-inp" id="ml-d6q" placeholder="Chercher un bloc…" value="'+mlEsc(mlD6.q)+'" style="max-width:260px"><span class="ml-lab">'+cnt(sel)+' bloc'+(cnt(sel)>1?"s":"")+' affiché'+(cnt(sel)>1?"s":"")+' sur cette page</span></div>'
      + '<span class="ml-lab" style="line-height:1.5">Les blocs sont rangés par famille. Le nombre de lignes se règle ici ; la place et la taille, sur la page avec « Disposer ».</span></section>'
      + H + (o.length ? '<p class="av-hint" style="margin:16px 0 0">Non activés, donc sans blocs : '+o.map(mlEsc).join(", ")+'. Leurs blocs apparaissent dès qu\'ils sont liés dans <button class="ml-lnk" type="button" data-goint="1" style="display:inline;width:auto">Connexions → Intégrations</button>.</p>' : "")
      + '</div></div>';
    var h2 = sov.querySelector('section[data-sec="ml-dispo"] > h2'); if(h2) h2.textContent = "Pages";
  }
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-d6pg],[data-d6new],[data-d6a],[data-d6f],[data-d6on],[data-d6ln]"); if(!t || !sov.contains(t) || t.disabled) return; e.stopImmediatePropagation();
    var sel = mlD6Sel();
    if(t.hasAttribute("data-d6pg")){ mlUi.dispoPage = t.getAttribute("data-d6pg"); mlD6.q = ""; mlSave(); return mlCfgRender(); }
    if(t.hasAttribute("data-d6new")){ var ps = mlPages(); if(ps.length >= 8) return mlToast("Huit pages au plus"); var id = "p"+Date.now().toString(36).slice(-8);
      ps.push({id:id, name:"Nouvelle page", blocks:{}, places:{}}); mlUi.pages = ps; mlUi.dispoPage = "p:"+id; mlSave(); mlApply(); mlCfgRender();
      var nm = SQ("#ml-d6name"); if(nm){ nm.focus(); nm.select(); } return mlToast("Page créée : donne-lui un nom, puis choisis ses blocs"); }
    if(t.hasAttribute("data-d6f")){ mlD6.f = t.getAttribute("data-d6f"); return mlCfgRender(); }
    var a = t.getAttribute("data-d6a"), route = sel==="stats" ? "statistiques" : sel==="accueil" ? "accueil" : "p/"+sel.slice(2);
    if(a==="open"){ closeSettings(); mlGo(route); var F = sel==="accueil" ? mlFreeHome : sel==="stats" ? mlFreeStats : mlFreePg; return setTimeout(function(){ if(mlFreeOn()) F.start(); }, 500); }
    if(a==="auto"){ return askConfirm("Replacer automatiquement les blocs de cette page ? Les places réglées à la main sont oubliées.", false, function(){
      if(sel==="accueil") mlFreeHome.o.reset(); else if(sel==="stats") mlFreeStats.o.reset(); else mlPgPut(sel.slice(2), function(p){ p.places = {}; });
      mlSave(); mlApply(); mlCfgRender(); mlToast("Places automatiques"); }); }
    if(a==="start"){ mlUi.startPage = route; mlSave(); mlCfgRender(); return mlToast("Page de démarrage : "+((SQ("#ml-d6name") || {}).value || route)); }
    if(a==="del"){ var p = mlPageById(sel.slice(2)); return askConfirm("Supprimer la page « "+p.name+" » ?", true, function(){ mlUi.pages = mlPages().filter(function(x){ return x.id!==p.id; }); if(mlUi.startPage==="p/"+p.id) mlUi.startPage = "accueil"; mlUi.dispoPage = "accueil"; mlSave(); mlApply(); mlCfgRender(); if(mlCurPageId()===p.id) mlGo(mlStartRoute()); }); }
    var card = t.closest("[data-d6k]"), k = card && card.getAttribute("data-d6k"); if(!k) return;
    if(t.hasAttribute("data-d6on")) return mlD6Set(sel, k, function(o){ o.on = !o.on; });
    if(t.hasAttribute("data-d6ln")) return mlD6Set(sel, k, function(o){ o.lines = Math.max(3, Math.min(20, (o.lines || 5) + (+t.getAttribute("data-d6ln")))); });
  }, true);
  sov.addEventListener("input", function(e){ if(e.target.id!=="ml-d6q") return; mlD6.q = e.target.value; var pos = e.target.selectionStart; mlCfgRender(); var q = SQ("#ml-d6q"); if(q){ q.focus(); try{ q.setSelectionRange(pos, pos); }catch(x){} } });
  sov.addEventListener("change", function(e){ if(e.target.id!=="ml-d6name") return; var sel = mlD6Sel(), v = e.target.value.trim().slice(0, 30); if(sel.indexOf("p:")!==0 || !v) return; mlPgPut(sel.slice(2), function(p){ p.name = v; }); mlToast("Page renommée"); });
  // glisser les pages pour l'ordre des onglets
  var mlD6Drag = null;
  sov.addEventListener("dragstart", function(e){ var b = e.target.closest && e.target.closest("[data-d6pg][draggable]"); if(!b) return; mlD6Drag = b.getAttribute("data-d6pg"); e.dataTransfer.effectAllowed = "move"; try{ e.dataTransfer.setData("text/plain", mlD6Drag); }catch(x){} });
  sov.addEventListener("dragover", function(e){ var b = e.target.closest && e.target.closest("[data-d6pg][draggable]"); if(b && mlD6Drag){ e.preventDefault(); } });
  sov.addEventListener("drop", function(e){ var b = e.target.closest && e.target.closest("[data-d6pg][draggable]"); if(!b || !mlD6Drag) return; e.preventDefault();
    var to = b.getAttribute("data-d6pg").slice(2), from = mlD6Drag.slice(2), ps = mlPages(), i = ps.findIndex(function(p){ return p.id===from; }), j = ps.findIndex(function(p){ return p.id===to; }); mlD6Drag = null;
    if(i < 0 || j < 0 || i===j) return; var x = ps.splice(i, 1)[0]; ps.splice(j, 0, x); mlUi.pages = ps; mlSave(); mlApply(); mlCfgRender(); mlToast("Ordre du menu enregistré"); });

  // ---------- page de démarrage ----------
  var mlBootHash = location.hash, mlStartDone = false;
  mlDataHooks.push(function(){ if(mlStartDone) return; mlStartDone = true; if((!mlBootHash || mlBootHash==="#" || mlBootHash==="#/") && mlStartRoute()!=="accueil") mlGo(mlStartRoute()); });
  mlHead.querySelector(".ml-brand").addEventListener("click", function(e){ e.stopImmediatePropagation(); mlGo(mlStartRoute()); refresh(); }, true);

  // ---------- Apparence : enregistré en quittant le champ ----------
  ["#se-name", "#se-url", "#se-css"].forEach(function(s){ var i = SQ(s); if(i) i.addEventListener("change", function(){ var b = SQ("#se-save"); if(b && !b.disabled) b.click(); }); });

  // ---------- Général ----------
  var ML_ATDESC = {down:"Le site ne répond pas (réseau, Cloudflare, erreur serveur)", echec:"La visite a échoué (connexion, mot-clé)", na:"Statistiques non lues lors de la visite", mp:"Message privé en attente sur le site",
    ratio:"Ratio passé sous le minimum réglé", fl:"Freeleech actif sur le site", invit:"Invitations ouvertes", incident:"Incident signalé à la main"};
  var ML_ATCOL = {down:"var(--m-bad)", echec:"var(--m-bad)", na:"var(--m-accent)", mp:"var(--m-muted)", ratio:"var(--m-bad)", fl:"var(--m-ok)", invit:"var(--m-ok)", incident:"var(--m-bad)"};
  function mlCfgGeneral(){
    var body = mlBody("ml-general"); if(!body) return;
    var start = mlStartRoute(), opts = [["accueil","Accueil"],["statistiques","Statistiques"]].concat(mlPages().map(function(p){ return ["p/"+p.id, p.name]; }));
    var hid = (mlUi.alertsHidden || []).length || (mlUi.alertsOff ? 1 : 0);
    body.innerHTML = '<div class="ml-gen2"><div class="ml-gencol">'
      + '<section class="ml-card"><h3 class="ml-h3">Démarrage</h3><div class="ml-trow"><span><b>Page de démarrage</b><span class="ml-lab">Celle qui s\'ouvre à la connexion et au clic sur le logo.</span></span><select class="ml-inp" id="ml-genstart" style="width:auto;min-width:180px">'
        + opts.map(function(o){ return '<option value="'+mlEsc(o[0])+'"'+(o[0]===start ? " selected" : "")+'>'+mlEsc(o[1])+'</option>'; }).join("")+'</select></div></section>'
      + '<section class="ml-card"><h3 class="ml-h3">Disposition</h3><div class="ml-trow"><span><b>Disposition libre</b><span class="ml-lab">Placer et redimensionner les blocs à la main avec « Disposer » sur chaque page. Désactivée : les blocs s\'empilent dans l\'ordre.</span></span>'+mlSw(mlFreeOn(), 'data-gfree="1"', "Disposition libre")+'</div></section>'
      + '<section class="ml-card"><h3 class="ml-h3">Outils</h3><div class="ml-trow"><span><b>Mode avancé</b><span class="ml-lab">Inspecteur d\'expressions, réglages avancés de l\'ajout d\'un site, modèle des messages, champs surveillés, CSS personnalisé, réglage précis de la collecte.</span></span>'+mlSw(mlAdv(), 'data-advsw="1"', "Mode avancé")+'</div></section>'
      + '<section class="ml-card"><h3 class="ml-h3">Remettre à zéro</h3><div class="ml-trow"><span><b>Dashboard d\'origine</b><span class="ml-lab">Blocs, places, pages et apparence reviennent aux réglages d\'origine. Les sites, les connexions et les notifications ne sont pas touchés.</span></span><button class="ml-chip ml-danger" type="button" data-greset="1" style="color:var(--m-bad)">Réinitialiser…</button></div></section>'
      + '</div><div class="ml-gencol"><section class="ml-card"><div class="ml-cap"><h3 class="ml-h3">Bandeau d\'alertes de l\'accueil</h3><span class="ml-lab">'+ML_ATYPES.filter(function(a){ return mlAType(a[0]); }).length+' / '+ML_ATYPES.length+' affichées</span></div>'
      + '<span class="ml-lab">Ce que le bandeau signale. Les envois (e-mail, Telegram…) se règlent dans Notifications.</span><div class="ml-atgrid">'
      + ML_ATYPES.map(function(a){ var on = mlAType(a[0]); return '<div class="ml-atb'+(on ? "" : " off")+'"><span class="ml-atdot" style="background:'+ML_ATCOL[a[0]]+'"></span><span class="ml-atc"><b>'+a[1]+'</b><span class="ml-lab">'+(ML_ATDESC[a[0]] || "")+'</span></span>'+mlSw(on, 'data-gat="'+a[0]+'"', a[1])+'</div>'; }).join("")+'</div>'
      + (hid ? '<div class="ml-trow"><span>Bandeau masqué sur l\'accueil : il reviendra à la prochaine alerte.</span><button class="ml-chip ml-sm" type="button" data-gunhide="1">Réafficher le bandeau</button></div>' : "")
      + '</section></div></div>';
  }
  mlCfgRender_suite.push(function(){ if(sov.classList.contains("open") && mlCfgTab()==="ml-general") mlCfgGeneral(); });
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-gfree],[data-gat],[data-gunhide],[data-greset]"); if(!t || !sov.contains(t)) return; e.stopImmediatePropagation();
    if(t.hasAttribute("data-gfree")){ mlUi.freeLayout = !mlFreeOn(); mlSave(); mlApply(); mlHomeRender(); mlCfgRender(); return mlToast(mlFreeOn() ? "Disposition libre activée" : "Disposition libre désactivée"); }
    if(t.hasAttribute("data-gat")){ if(!mlUi.alertTypes || typeof mlUi.alertTypes!=="object") mlUi.alertTypes = {}; var k = t.getAttribute("data-gat"); mlUi.alertTypes[k] = !mlAType(k); mlSave(); mlApply(); mlHomeRender(); return mlCfgRender(); }
    if(t.hasAttribute("data-gunhide")){ mlUi.alertsHidden = []; mlUi.alertsOff = false; mlSave(); mlApply(); mlHomeRender(); mlCfgRender(); return mlToast("Bandeau réaffiché"); }
    if(t.hasAttribute("data-greset")) return askConfirm("Remettre le dashboard d'origine ? Tes pages personnalisées seront supprimées, les blocs, les places et l'apparence reviendront aux réglages de départ.", true, function(){
      ["layout","statsLayout","statsBlocks","pages","startPage","alertTypes","alertsHidden","alertsOff","sheets","dispoPage","rankHide"].forEach(function(k){ delete mlUi[k]; }); mlUi.freeLayout = true;
      mlSave(); mlApply(); mlHomeRender(); mlCfgRender(); mlToast("Dashboard remis à zéro"); });
  }, true);
  sov.addEventListener("change", function(e){ if(e.target.id!=="ml-genstart") return; mlUi.startPage = e.target.value; mlSave(); mlToast("Page de démarrage enregistrée"); });

  var mlV216Style = document.createElement("style");
  mlV216Style.textContent = `
  .ml-d6{display:grid;grid-template-columns:270px minmax(0,1fr);gap:20px;align-items:start}
  .ml-d6list{display:flex;flex-direction:column;gap:6px;position:sticky;top:16px}
  .ml-d6pg{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--m-line);border-radius:10px;background:var(--m-panel);color:var(--m-fg);font:inherit;text-align:left;cursor:pointer;min-height:46px}
  .ml-d6pg:hover{border-color:var(--m-accent)} .ml-d6pg[aria-current]{border-color:var(--m-accent);background:var(--m-accent-bg)}
  .ml-d6grip{width:12px;color:var(--m-muted);cursor:grab} .ml-d6pn{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ml-d6pg{flex-wrap:wrap;row-gap:2px}
  .ml-d6home{order:3;flex-basis:100%;padding-left:22px;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--m-accent)}
  .ml-d6head{gap:12px;margin-bottom:6px} .ml-d6row{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
  .ml-d6row .ml-seg button{padding:0 16px;min-height:40px;font-size:14px}
  .ml-d6fam{display:flex;align-items:baseline;gap:10px;margin:20px 0 10px} .ml-d6fam .ml-h3{font-size:17px}
  .ml-d6grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
  .ml-d6b{position:relative;display:flex;flex-direction:column;gap:6px;padding:14px;border:1px solid var(--m-line);border-radius:12px;background:var(--m-panel)}
  .ml-d6b.off{opacity:.62} .ml-d6b > .ml-sw{position:absolute;top:12px;right:12px}
  .ml-d6t{font-weight:600;padding-right:54px} .ml-d6ln{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--m-muted);margin-top:auto}
  .ml-gen2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;align-items:start}
  .ml-gencol{display:flex;flex-direction:column;gap:16px} .ml-gencol .ml-card{gap:10px}
  .ml-gencol .ml-trow{border:0;padding:0}
  .ml-atgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
  .ml-atb{display:flex;gap:10px;align-items:flex-start;padding:12px;border:1px solid var(--m-line);border-radius:12px;background:var(--m-bg)}
  .ml-atb.off{opacity:.6} .ml-atdot{width:10px;height:10px;border-radius:50%;margin-top:5px;flex-shrink:0}
  .ml-atc{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
  section[data-sec="apparence"] .ml-advrow,section[data-sec="apparence"] .cfg-actions{display:none!important}
  @media (max-width:1000px){.ml-d6,.ml-gen2{grid-template-columns:1fr}.ml-d6list{position:static}}`;
  document.head.appendChild(mlV216Style);

  /* ================= v217 : GRADES — CHOISIR SANS SAUTER EN HAUT, MODE CARROUSEL, RÉGLAGES EN MODE ÉDITION =================
     - « Choisir » et les sites cochés ne redessinent plus que le bloc : la page reste où elle est.
     - Deux présentations : « Grille » (vignettes sur plusieurs lignes) ou « Carrousel » (une ligne qui défile, flèches,
       défilement automatique lent qui s'arrête au survol ; aucune animation si les animations sont coupées).
     - Ces réglages (« Choisir », Grille / Carrousel) n'apparaissent qu'en mode édition (« Disposer » ou « Affichage »).
     - Les compteurs au survol s'affichent dans une bulle flottante : rien n'est coupé, même dans le carrousel. */
  function mlRkMode(){ return (mlUi && mlUi.rankMode==="carrousel") ? "carrousel" : "grille"; }
  var _mlRanks216 = ML_BLOCK.ranks;
  ML_BLOCK.ranks = function(c){
    var h = _mlRanks216(c); if(!h) return h;
    var car = mlRkMode()==="carrousel";
    h = h.replace('<button class="ml-chip ml-sm" type="button" data-rkp="1"', '<span class="ml-seg ml-rkctl" role="group" aria-label="Présentation"><button type="button" data-rkm="grille" aria-pressed="'+!car+'">Grille</button><button type="button" data-rkm="carrousel" aria-pressed="'+car+'">Carrousel</button></span><button class="ml-chip ml-sm ml-rkctl" type="button" data-rkp="1"');
    h = h.replace('<div class="ml-chips ml-rkpick"', '<div class="ml-chips ml-rkpick ml-rkctl"');
    if(car) h = h.replace('<div class="ml-grk2">', '<div class="ml-rkcar"><button class="ml-ico ml-xs ml-rkarr" type="button" data-rkgo="-1" aria-label="Précédents">‹</button><div class="ml-grk2 ml-grkcar" tabindex="0" aria-label="Grades, défilement horizontal">')
      .replace(/<\/div><\/section>$/, '</div><button class="ml-ico ml-xs ml-rkarr" type="button" data-rkgo="1" aria-label="Suivants">›</button></div></section>');
    return h;
  };
  // redessiner le seul bloc des grades (la page ne bouge pas)
  function mlRkRedraw(from){
    var cell = from && from.closest(".ml-hb"); if(!cell) return;
    var h = ML_BLOCK.ranks({rows:mlRows(), alerts:[]}); var sec = cell.querySelector(':scope > section[aria-label="Grades et compteurs"]');
    if(sec && h){ var tmp = document.createElement("div"); tmp.innerHTML = h; sec.replaceWith(tmp.firstElementChild); }
    mlRkAuto();
  }
  document.addEventListener("pointerdown", function(e){ if(e.target.closest && e.target.closest("[data-rkp],[data-rkh],[data-rkm],[data-rkgo]")) e.stopPropagation(); }, true);   // pas de glisser du bloc sur ces boutons
  document.addEventListener("click", function(e){
    var t = e.target.closest("[data-rkp],[data-rkh],[data-rkm],[data-rkgo]"); if(!t) return; e.stopImmediatePropagation(); e.preventDefault();
    if(t.hasAttribute("data-rkgo")){ var car = t.parentNode.querySelector(".ml-grkcar"); if(car) car.scrollBy({left:(+t.getAttribute("data-rkgo"))*Math.max(120, car.clientWidth*0.8), behavior:"smooth"}); return; }
    if(t.hasAttribute("data-rkp")) mlRkPick = !mlRkPick;
    else if(t.hasAttribute("data-rkm")){ mlUi.rankMode = t.getAttribute("data-rkm"); mlSave(); }
    else { var n = t.getAttribute("data-rkh"), h = mlRkHidden().slice(), i = h.indexOf(n); if(i >= 0) h.splice(i, 1); else h.push(n); mlUi.rankHide = h; mlSave(); }
    mlRkRedraw(t);
  }, true);
  // carrousel : défilement automatique lent, arrêté au survol, au focus, et quand les animations sont coupées
  var mlRkTimer = null;
  function mlRkAuto(){
    clearInterval(mlRkTimer); mlRkTimer = null;
    if(mlRkMode()!=="carrousel" || document.documentElement.getAttribute("data-motion")==="off" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    mlRkTimer = setInterval(function(){
      document.querySelectorAll(".ml-page:not([hidden]) .ml-grkcar").forEach(function(car){
        if(car.matches(":hover") || car.contains(document.activeElement) || document.body.classList.contains("ml-edmode")) return;
        var end = car.scrollLeft + car.clientWidth >= car.scrollWidth - 4; car.scrollTo({left:end ? 0 : car.scrollLeft + 118, behavior:"smooth"}); }); }, 3500);
  }
  mlRouteHooks.push(function(){ mlRkAuto(); }); mlDataHooks.push(function(){ mlRkAuto(); });
  // bulle flottante des compteurs
  var mlRkTip = el('<div class="ml-rktip" role="tooltip" hidden></div>'); document.body.appendChild(mlRkTip);
  function mlRkShow(b){ var pop = b.querySelector(".ml-grtpop"); if(!pop) return; mlRkTip.innerHTML = pop.innerHTML; mlRkTip.hidden = false;
    var r = b.getBoundingClientRect(), w = mlRkTip.offsetWidth, x = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width/2 - w/2)), y = r.bottom + 8;
    if(y + mlRkTip.offsetHeight > window.innerHeight - 8) y = r.top - mlRkTip.offsetHeight - 8; mlRkTip.style.left = x+"px"; mlRkTip.style.top = y+"px"; }
  document.addEventListener("mouseover", function(e){ var b = e.target.closest && e.target.closest(".ml-grt"); if(b) mlRkShow(b); else if(!mlRkTip.hidden && !(e.target.closest && e.target.closest(".ml-rktip"))) mlRkTip.hidden = true; });
  document.addEventListener("focusin", function(e){ var b = e.target.closest && e.target.closest(".ml-grt"); if(b) mlRkShow(b); else mlRkTip.hidden = true; });
  window.addEventListener("scroll", function(){ var b = document.querySelector(".ml-grt:hover"); if(b) mlRkShow(b); else mlRkTip.hidden = true; }, true);   // suit la vignette survolée

  var mlV217Style = document.createElement("style");
  mlV217Style.textContent = `
  body:not(.ml-edmode) .ml-rkctl{display:none!important}
  .ml-fitoff{display:none!important} .ml-fitmore{display:block;padding-top:6px}
  .ml-editing .ml-rkctl,.ml-editing .ml-rkctl *,.ml-editing [data-rkgo]{pointer-events:auto!important;cursor:pointer}
  .ml-rkctl.ml-seg button{min-height:32px;padding:0 12px;font-size:13px}
  .ml-grt .ml-grtpop,.ml-grt:hover .ml-grtpop,.ml-grt:focus-visible .ml-grtpop{display:none!important}
  .ml-rktip{position:fixed;z-index:9000;min-width:180px;max-width:280px;display:flex;flex-direction:column;gap:6px;padding:10px 12px;border:1px solid var(--m-line);border-radius:10px;background:var(--m-panel);color:var(--m-fg);box-shadow:0 10px 24px rgba(0,0,0,.18);pointer-events:none;font-size:13px}
  .ml-rktip[hidden]{display:none} .ml-rktip > span{display:flex;justify-content:space-between;gap:12px}
  .ml-rkcar{display:flex;align-items:center;gap:8px;min-width:0}
  .ml-grk2.ml-grkcar{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding-bottom:4px;flex:1;min-width:0}
  .ml-grkcar .ml-grt{flex:0 0 108px;scroll-snap-align:start}
  .ml-rkarr{flex-shrink:0;font-size:18px;width:32px;height:32px}`;
  document.head.appendChild(mlV217Style);

  // v218 : page d'un site — changer ses blocs (Personnaliser) comble les trous au rendu suivant
  /* ================= v219 : SAUVEGARDE ET RESTAURATION (Mon dashboard → Général) =================
     Télécharger la configuration sans secrets (JSON), ou avec les secrets dans un fichier chiffré (phrase de passe) ;
     restaurer avec un aperçu d'abord. L'état actuel est copié sur le serveur avant toute restauration. */
  var mlBk = {};
  function mlBkDay(){ var d = new Date(); return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
  function mlBkSave(name, text, type){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], {type:type})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
  function mlBkCard(){
    var b = mlBk, H = '<section class="ml-card ml-bkcard"><h3 class="ml-h3">Sauvegarde de Malinois</h3>'
      + '<span class="ml-lab" style="line-height:1.5">Sites, réglages, notifications, intégrations et proxys dans un fichier, pour tout retrouver après une réinstallation. Sans les secrets, le fichier peut se garder n\'importe où ; avec, il est chiffré par ta phrase de passe.</span>'
      + '<div class="ml-chips"><button class="ml-chip on" type="button" data-bk="dl">Télécharger (sans secrets)</button><button class="ml-chip" type="button" data-bk="enc">Avec les secrets, chiffrée…</button><button class="ml-chip" type="button" data-bk="pick">Restaurer…</button></div>';
    if(b.step==="enc") H += '<div class="ml-bkform"><div class="ml-tcgrid"><div class="ml-wf"><label class="ml-lab" for="ml-bkp1">Phrase de passe (10 caractères au moins)</label><input class="ml-inp" id="ml-bkp1" type="password" autocomplete="new-password"></div><div class="ml-wf"><label class="ml-lab" for="ml-bkp2">La même, encore</label><input class="ml-inp" id="ml-bkp2" type="password" autocomplete="new-password"></div></div>'
      + '<span class="ml-lab">Sans elle, le fichier ne peut pas être relu : note-la à part.</span>'+mlBkAuthF()+'<div class="ml-chips"><button class="ml-chip on" type="button" data-bk="encgo"'+(b.busy ? " disabled" : "")+'>'+(b.busy ? '<span class="av-spin"></span>Chiffrement…' : "Télécharger la sauvegarde chiffrée")+'</button><button class="ml-chip" type="button" data-bk="cancel">Annuler</button></div></div>';
    if(b.step==="pass") H += '<div class="ml-bkform"><div class="ml-wf"><label class="ml-lab" for="ml-bkp3">Phrase de passe de cette sauvegarde</label><input class="ml-inp" id="ml-bkp3" type="password" autocomplete="off"></div><div class="ml-chips"><button class="ml-chip on" type="button" data-bk="open"'+(b.busy ? " disabled" : "")+'>'+(b.busy ? '<span class="av-spin"></span>Lecture…' : "Ouvrir")+'</button><button class="ml-chip" type="button" data-bk="cancel">Annuler</button></div></div>';
    if(b.step==="preview" && b.sum){ var s = b.sum, d = mlDate(s.created);
      H += '<div class="ml-bkform"><b>Sauvegarde du '+(d ? d.toLocaleDateString("fr-FR")+" à "+("0"+d.getHours()).slice(-2)+"h"+("0"+d.getMinutes()).slice(-2) : "?")+'</b><span class="ml-lab">'+s.sites+' site'+(s.sites>1?"s":"")+' · '+(s.parts || []).map(function(x){ return ({settings:"réglages", alerts:"notifications", integrations:"intégrations", proxies:"proxys"})[x] || x; }).join(", ")+(s.secrets ? " · avec les secrets"+(s.cookies ? " et "+s.cookies+" fichier"+(s.cookies>1?"s":"")+" de cookies" : "") : " · sans secrets : ceux déjà présents sur Malinois sont gardés")+'</span>'
        + '<span class="ml-lab">Les fichiers actuels sont d\'abord copiés sur le serveur ; la page se recharge ensuite.</span>'+mlBkAuthF()+'<div class="ml-chips"><button class="ml-chip on" type="button" data-bk="restore"'+(b.busy ? " disabled" : "")+'>'+(b.busy ? '<span class="av-spin"></span>Restauration…' : "Restaurer maintenant")+'</button><button class="ml-chip" type="button" data-bk="cancel">Annuler</button></div></div>'; }
    if(b.err) H += '<span class="ml-lab" role="status" style="color:var(--m-bad)">'+mlEsc(b.err)+'</span>';
    return H + '<input type="file" id="ml-bkfile" accept=".json,.txt,application/json,text/plain" hidden></section>';
  }
  mlCfgRender_suite.push(function(){
    if(!sov.classList.contains("open") || mlCfgTab()!=="ml-general") return;
    var col = sov.querySelector('section[data-sec="ml-general"] .ml-gencol'), reset = col && Array.prototype.slice.call(col.querySelectorAll(".ml-card")).filter(function(c){ return /Remettre à zéro/.test((c.querySelector(".ml-h3") || {}).textContent || ""); })[0];
    if(!col) return; var old = col.querySelector(".ml-bkcard"); if(old) old.remove();
    var tmp = document.createElement("div"); tmp.innerHTML = mlBkCard(); col.insertBefore(tmp.firstElementChild, reset || null);
  });
  function mlBkRe(){ mlCfgRender(); }
  /* v225 : emporter les secrets (sauvegarde chiffrée) ou les remplacer (restauration) redemande le mot de passe de
     Malinois, et le code 2FA s'il est activé ; l'état vient de /auth/status au moment d'ouvrir l'étape. */
  function mlBkA(cb){ fetch("/auth/status", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){ mlBk.conf = !!(j && j.configured); mlBk.tfa = !!(j && j.twofa); cb(); })
    .catch(function(){ mlBk.conf = true; mlBk.tfa = true; cb(); }); }
  function mlBkAuthF(){
    if(mlBk.conf===false) return "";
    return '<div class="ml-tcgrid"><div class="ml-wf"><label class="ml-lab" for="ml-bkcur">Mot de passe de Malinois</label><input class="ml-inp" id="ml-bkcur" type="password" autocomplete="current-password"></div>'
      + (mlBk.tfa ? '<div class="ml-wf"><label class="ml-lab" for="ml-bkcode">Code 2FA actuel</label><input class="ml-inp" id="ml-bkcode" inputmode="numeric" autocomplete="one-time-code" spellcheck="false"></div>' : "")+'</div>'
      + '<span class="ml-lab">Emporter ou remplacer les secrets demande ton mot de passe'+(mlBk.tfa ? " et le code 2FA" : "")+', même avec une session ouverte.</span>';
  }
  function mlBkAuthV(){ return {current:(SQ("#ml-bkcur") || {}).value || "", code:((SQ("#ml-bkcode") || {}).value || "").trim()}; }
  function mlBkErr(msg){ var c = sov.querySelector(".ml-bkcard"); if(!c) return; var e = c.querySelector(".ml-bkerr"); if(!e){ e = el('<span class="ml-lab ml-bkerr" role="status" style="color:var(--m-bad)"></span>'); var f = c.querySelector(".ml-bkform"); (f || c).appendChild(e); } e.textContent = msg; }   // sans effacer les champs
  sov.addEventListener("click", function(e){
    var t = e.target.closest("[data-bk]"); if(!t || t.disabled) return; var a = t.getAttribute("data-bk"); e.stopImmediatePropagation(); mlBk.err = "";
    if(a==="cancel"){ mlBk = {}; return mlBkRe(); }
    if(a==="dl") return fetch("/backup", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){ if(!j || !j.ok) throw 0; mlBkSave("malinois-sauvegarde-"+mlBkDay()+".json", JSON.stringify(j.backup, null, 1), "application/json"); mlToast("Sauvegarde téléchargée (sans secrets)"); }).catch(function(){ mlBk.err = "Sauvegarde impossible : serveur injoignable"; mlBkRe(); });
    if(a==="enc"){ mlBk = {step:"enc"}; return mlBkA(function(){ mlBkRe(); var i = SQ("#ml-bkp1"); if(i) i.focus(); }); }
    if(a==="encgo"){ var p1 = (SQ("#ml-bkp1") || {}).value || "", p2 = (SQ("#ml-bkp2") || {}).value || "";
      if(p1.length < 10) return mlBkErr("Phrase de passe trop courte : 10 caractères au moins"); if(p1!==p2) return mlBkErr("Les deux phrases ne sont pas identiques");
      var au = mlBkAuthV(); if(mlBk.conf!==false && !au.current) return mlBkErr("Saisis le mot de passe de Malinois"); if(mlBk.tfa && !au.code) return mlBkErr("Saisis le code 2FA actuel");
      var bt = t; bt.disabled = true;   // pas de nouveau rendu : les champs gardent leur saisie en cas de refus
      return post("/backup", Object.assign({passphrase:p1}, au), 60000).then(function(j){ bt.disabled = false; if(!j || !j.ok){ return mlBkErr((j && j.error) || "chiffrement impossible"); }
        mlBkSave("malinois-sauvegarde-"+mlBkDay()+".chiffree.txt", j.enc, "text/plain"); mlBk = {}; mlBkRe(); mlToast("Sauvegarde chiffrée téléchargée"); }).catch(function(){ bt.disabled = false; mlBkErr("Serveur injoignable"); }); }
    if(a==="pick"){ var f = SQ("#ml-bkfile"); if(f) f.click(); return; }
    function dry(payload){ var btn = t; btn.disabled = true; post("/restore", Object.assign({dry:true}, payload), 60000).then(function(j){ btn.disabled = false;
        if(!j || !j.ok){ if(mlBk.step==="pass"){ var i3 = SQ("#ml-bkp3"); if(i3) i3.select(); return mlBkErr((j && j.error) || "fichier illisible"); } mlBk.err = (j && j.error) || "fichier illisible"; mlBk.step = null; return mlBkRe(); } mlBk.payload = payload; mlBk.sum = j.summary; mlBk.step = "preview"; mlBkA(mlBkRe); }).catch(function(){ mlBk.busy = false; mlBk.err = "Serveur injoignable"; mlBkRe(); }); }
    if(a==="open") return dry({enc:mlBk.enc, passphrase:(SQ("#ml-bkp3") || {}).value || ""});
    if(a==="restore"){ var au2 = mlBkAuthV(); if(mlBk.conf!==false && !au2.current) return mlBkErr("Saisis le mot de passe de Malinois"); if(mlBk.tfa && !au2.code) return mlBkErr("Saisis le code 2FA actuel");
      var bt2 = t; bt2.disabled = true;
      return post("/restore", Object.assign({}, mlBk.payload, au2), 60000).then(function(j){ bt2.disabled = false; if(!j || !j.ok){ return mlBkErr((j && j.error) || "restauration refusée"); }
        mlToast("Restauration faite ("+j.written+" fichiers) : rechargement…"); try{ localStorage.removeItem("malinois-ui"); }catch(x){} setTimeout(function(){ location.reload(); }, 1200); }).catch(function(){ bt2.disabled = false; mlBkErr("Serveur injoignable"); }); }
  }, true);
  sov.addEventListener("change", function(e){
    if(e.target.id!=="ml-bkfile" || !e.target.files || !e.target.files[0]) return;
    var f = e.target.files[0]; if(f.size > 3e6){ mlBk = {err:"Fichier trop gros pour une sauvegarde de Malinois"}; return mlBkRe(); }
    f.text().then(function(txt){ txt = txt.trim();
      if(/^U2FsdGVkX1/.test(txt)){ mlBk = {step:"pass", enc:txt}; mlBkRe(); var i = SQ("#ml-bkp3"); if(i) i.focus(); return; }
      var bk; try{ bk = JSON.parse(txt); }catch(x){ mlBk = {err:"Ce fichier n'est pas une sauvegarde de Malinois"}; return mlBkRe(); }
      mlBk = {}; post("/restore", {dry:true, backup:bk}, 60000).then(function(j){ if(!j || !j.ok){ mlBk.err = (j && j.error) || "fichier illisible"; return mlBkRe(); } mlBk = {step:"preview", payload:{backup:bk}, sum:j.summary}; mlBkRe(); })
        .catch(function(){ mlBk = {err:"Serveur injoignable"}; mlBkRe(); });   // v226
    }).catch(function(){ mlBk = {err:"Fichier illisible"}; mlBkRe(); });
  });
  sov.addEventListener("keydown", function(e){ if(e.key==="Enter" && e.target.id==="ml-bkp3"){ e.preventDefault(); var b = SQ('[data-bk="open"]'); if(b) b.click(); } });
  (function(){ var st = document.createElement("style"); st.textContent = ".ml-bkcard{gap:10px}.ml-bkform{display:flex;flex-direction:column;gap:10px;padding:14px;border:1px dashed var(--m-accent);border-radius:10px}"; document.head.appendChild(st); })();

  /* ================= v221 : NOTIFICATIONS DES OUTILS *ARR ET DES CLIENTS TORRENT =================
     Quatre événements de plus dans Notifications (cloche, e-mail, Telegram, webhook) : import *arr, téléchargement
     terminé, indexeur Prowlarr en échec, disque presque plein. Le serveur veille toutes les 10 minutes ; la cloche lit son journal. */
  ML_NROWS.push(["arrimp","Import par un outil *arr","film, épisode, album ou livre importé par Radarr, Sonarr, Lidarr…","new"],
    ["tcdone","Téléchargement terminé","un torrent terminé dans rTorrent ou qBittorrent","new"],
    ["ixfail","Indexeur en échec","Prowlarr met un indexeur de côté","new"],
    ["disk","Disque presque plein","moins de 10 % ou de 20 Go libres sur un dossier de Radarr, Sonarr…","new"]);
  ML_BTYPES.push(["arrimp","Import *arr","#2e7d6b"],["tcdone","Téléchargement terminé","#3b6fb6"],["ixfail","Indexeur en échec","#b03a2e"],["disk","Disque presque plein","#a0522d"]);
  var mlWEv = [], mlWAt = 0;
  function mlWLoad(){
    var any = Object.keys(ML_NMALL).some(function(k){ return mlIgOn(k); }) || (typeof mlTcAny==="function" && mlTcAny()); if(!any || Date.now() - mlWAt < 60000) return;
    mlWAt = Date.now();
    fetch("/integ/events", {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(j){ if(j && j.ok){ mlWEv = j.events || []; if(typeof mlBellRender==="function") mlBellRender(); } }).catch(function(){});
  }
  mlDataHooks.push(mlWLoad); setInterval(function(){ if(!document.hidden) mlWLoad(); }, 120000);
  var _mlFeed221 = mlFeed;
  mlFeed = function(){
    var out = _mlFeed221.apply(this, arguments), since = Date.now() - 30*864e5;
    mlWEv.forEach(function(e){ var d = e.t ? new Date(e.t) : null; if(!d || isNaN(d) || d.getTime() < since) return;
      out.push({key:"w|"+e.t+"|"+e.type+"|"+e.text, type:e.type, name:e.tool, t:e.t, d:d, text:e.text}); });
    return out.sort(function(a, b){ return a.t < b.t ? 1 : a.t > b.t ? -1 : 0; });
  };

  /* ================= v223 : CALME PENDANT UNE ÉDITION, AUSSI POUR LES ALERTES EN COURS =================
     Un test de connexion de l'assistant est une vraie visite : un essai raté (des cookies mal collés, par exemple)
     passait le site en « échec » le temps de réessayer ; la cloche, puis la notification du navigateur, le signalaient
     alors que la connexion était bonne ensuite. Désormais :
     - une édition (test, enregistrement, statistiques, visite) est notée tout de suite dans ce navigateur, sans
       attendre le prochain relevé de l'historique (jusqu'à 30 s plus tard) ;
     - une alerte en cours « échec de visite » ou « site injoignable » d'un site édité depuis moins de dix minutes
       attend la fin de cette période : si l'échec est toujours là ensuite, il est signalé (cloche, notification). */
  var mlEditsLoc = {};
  function mlEditLoc(name){ if(name) (mlEditsLoc[name] = mlEditsLoc[name] || []).push(Date.now()); }
  var _mlEditQuiet223 = mlEditQuiet;
  mlEditQuiet = function(name, d){
    if(_mlEditQuiet223(name, d)) return true;
    var t = d.getTime(); return (mlEditsLoc[name] || []).some(function(x){ return t >= x - 60e3 && t <= x + 10*60e3; });
  };
  var _mlAlerts223 = mlAlerts;
  mlAlerts = function(){
    var now = new Date();
    return _mlAlerts223.apply(this, arguments).filter(function(a){
      var ty = String(a.key || "").split("|").pop(); return !((ty==="echec" || ty==="down") && mlEditQuiet(a.name, now)); });
  };
  var _post223 = post;
  post = function(url, obj){
    var nm = "";
    try{
      if(url==="/test") nm = obj && obj.site && obj.site.name;
      else if(/^\/(confirm|sitestats|revisit|siteproxy)$/.test(url) && obj && obj.slug){ var s0 = (mlD.sites || []).filter(function(x){ return x.slug===obj.slug; })[0]; nm = s0 && s0.name; }
      mlEditLoc(nm);
    }catch(e){}
    var pr = _post223.apply(this, arguments);
    if(nm && pr && pr.then) pr.then(function(){ mlEditLoc(nm); }, function(){});   // le test dure : sa fin compte aussi
    return pr;
  };

  /* ================= v224 : « MODIFIER UN SITE » DANS LA REFONTE =================
     L'ancienne fenêtre « Modifier » (et les « Réglages avancés » de l'assistant d'ajout) laisse place à une page au style
     de l'assistant, dans Configuration › Mes sites, à la place de la liste : « Connexion de … ».
     Elle pilote les champs de l'ancienne fenêtre, restée cachée : buildSite(), le test (/test, une seule connexion),
     l'annulation (/cancel : le fichier d'avant revient) et l'enregistrement (/confirm, par l'écran d'enregistrement)
     ne changent pas. Quitter la page sans enregistrer annule l'essai en cours. */
  var mlEd = el('<div class="ml-ed" hidden role="region" aria-labelledby="ml-ed-t"><div class="ml-edin"></div></div>');
  var ED = null;
  var ML_EDMAP = {"mle-name":"#av-name", "mle-domain":"#av-domain", "mle-user":"#av-user", "mle-pass":"#av-pass", "mle-totp":"#av-totp",
    "mle-ck":"#av-cookies", "mle-ua":"#av-ua", "mle-path":"#av-path", "mle-verify":"#av-verify", "mle-stats":"#av-stats"};
  var ML_EDPF = [["form","Formulaire classique"],["unit3d","UNIT3D / Laravel"],["gazelle","Gazelle"],["aspnet","ASP.NET"],["xenforo","XenForo"],["symfony","Symfony"],["apijson","API JSON"]];
  var ML_EDVM = [["auto","Détection automatique"],["kw","Un mot-clé dans la page"],["url","Un texte dans l'adresse après connexion"]];
  function mlEdVis(id){ var e = Q(id); return !!e && e.style.display!=="none"; }
  function mlEdV(id){ var e = Q(id); return e ? e.value : ""; }
  function mlEdSec(){ return sov.querySelector('section[data-sec="ml-sites"]'); }

  mlEditShow = function(j, o){
    o = o || {};
    var sec = mlEdSec(); if(!sec){ ov.classList.add("open"); return; }   // repli : ancienne fenêtre
    var name0 = (j && j.site && j.site.name) || (Q("#av-name").value || "").trim();
    var wasCfg = mlPage()==="configuration" && mlCfgTab()==="ml-sites";
    var st = {add:!!o.add, name0:name0, ok:o.ok ? true : null, busy:false, err:"", log:"", adv:!!o.adv, hash:location.hash,
              totpSet:!!(j && j.totp_set), sj:!!(picked && picked.sj), wasCfg:wasCfg, prevSite:wasCfg ? mlCfgSite : name0,
              proxy:o.proxy || "", vpath:mlEdV("#av-path")};   // v225 : proxy choisi dans l'assistant ; page visitée (cookies)
    if(!o.add) mlOpenCfg("ml-sites", name0); else mlOpenCfg("ml-sites");
    (function f(n){   // la page Configuration › Mes sites d'abord, puis la page de connexion à la place de la liste
      if(mlPage()==="configuration" && mlCfgTab()==="ml-sites"){
        ED = st; if(mlEd.parentNode!==sec) sec.appendChild(mlEd);
        sec.classList.add("ml-edon"); mlEd.hidden = false; mlEdRender(); window.scrollTo(0, 0);
        var f0 = mlEd.querySelector(o.add ? "#mle-name" : "#mle-user,#mle-ck,#mle-pass"); if(f0) try{ f0.focus({preventScroll:true}); }catch(_){}
      } else if(n < 80) setTimeout(function(){ f(n + 1); }, 25);
    })(0);
  };
  function mlEdClose(saved, newName, keepNav){   // v225 : keepNav = on part ailleurs (menu, catégorie, autre page) : pas de retour forcé
    var e = ED; if(!e) return;
    if(!saved && staged) post("/cancel", {slug:staged.slug, original_slug:editOrig, created:staged.created}).catch(function(){});
    staged = null; ED = null; mlEd.hidden = true;
    var sec = mlEdSec(); if(sec) sec.classList.remove("ml-edon");
    mlCfgSite = e.add ? null : (saved && newName && e.prevSite===e.name0 ? newName : e.prevSite);   // retour : la fiche du site, ou la liste
    if(!keepNav && e.hash && location.hash!==e.hash) location.hash = e.hash; else if(mlPage()==="configuration") mlCfgRender();
  }
  // quitter Mes sites (catégories, sous-onglets, autre page) referme la page ; l'essai en cours est annulé
  mlCfgNavBox.addEventListener("click", function(e){ if(ED && e.target.closest("button")) mlEdClose(false, null, true); }, true);
  var _mlSetTab224 = setTab;
  setTab = function(t){ if(t!=="ml-sites" && ED) mlEdClose(false, null, true); _mlSetTab224(t); };
  mlRouteHooks.push(function(p){ if(p!=="configuration" && ED) mlEdClose(false, null, true); });
  document.addEventListener("keydown", function(e){   // Échap : comme l'assistant, referme la page et annule l'essai
    if(e.key!=="Escape" || !ED || ED.busy || !mlSF.hidden || !mlPick.hidden) return;
    if(ov.classList.contains("open") || cf.classList.contains("open") || iov.classList.contains("open")) return;
    e.stopPropagation(); mlEdClose(false);
  }, true);

  function mlEdActs(){
    var e = ED, H = "";
    if(e.busy) return '<div class="ml-wbusy"><span class="av-spin"></span><span>Malinois se connecte à '+mlEsc(cleanDomain(mlEdV("#av-domain")))+'… (une seule tentative'+(Q("#av-pw").checked ? ", 20 à 30 s avec le navigateur" : "")+')</span></div>';
    if(e.err) H += '<span class="ml-wnote bad" style="flex-basis:100%">'+mlEsc(e.err)+'</span>';
    if(e.ok===true) H += '<span class="ml-wnote ok" style="flex-basis:100%"><b>Connexion réussie.</b> '+(e.add ? "« Ajouter le site » le valide." : "« Enregistrer » valide les changements.")+'</span>';
    else if(e.ok===false && !e.err) H += '<span class="ml-wnote bad" style="flex-basis:100%"><b>Connexion en échec.</b> Rien n\'est enregistré. Vérifie les identifiants ou les cookies, ou les réglages avancés (plateforme, page de connexion, Cloudflare). Malinois ne réessaie pas tout seul.</span>';
    if(e.log) H += '<details class="ml-wlog" style="flex-basis:100%"><summary>Journal du test</summary><pre>'+mlEsc(e.log)+'</pre></details>';
    if(e.ok===true && staged) H += '<button class="ml-chip on ml-cta" type="button" data-ed="save">'+(e.add ? "Ajouter le site" : "Enregistrer")+'</button><button class="ml-chip" type="button" data-ed="test">Retester</button>';
    else H += '<button class="ml-chip on ml-cta" type="button" data-ed="test">'+(e.ok===false || e.err ? "Retester" : "Tester la connexion")+'</button>';
    H += '<button class="ml-chip" type="button" data-ed="close">Annuler</button>';
    if(e.ok!==true) H += '<span class="ml-lab" style="flex:1;min-width:220px;line-height:1.5">Malinois se connecte une seule fois pour le test. Rien n\'est '+(e.add ? "ajouté" : "modifié")+' avant « '+(e.add ? "Ajouter le site" : "Enregistrer")+' ».</span>';
    return H;
  }
  function mlEdActsDraw(){ var a = mlEd.querySelector(".ml-edact"); if(a) a.innerHTML = mlEdActs(); }

  function mlEdRender(){
    if(!ED) return;
    var e = ED, box = mlEd.querySelector(".ml-edin"), ck = mlEdVis("#av-cookieblock"), key = authMode==="key";
    var userOn = mlEdVis("#av-userfield"), passOn = Q("#av-pass").parentNode.style.display!=="none";
    var totpOn = mlEdVis("#av-2farow"), rmRow = Q("#av-totprm-row"), rmOn = !!rmRow && rmRow.style.display!=="none" && e.totpSet;
    var cfOn = Q("#av-cf").checked, vm = mlEdV("#av-vmode"), pf = mlEdV("#av-platform"), known = picked && picked.n ? picked : null;
    var inp = function(id, lab, val, extra){ return '<div class="ml-wf"><label class="ml-lab" for="'+id+'">'+lab+'</label><input class="ml-inp" id="'+id+'" autocomplete="off" spellcheck="false" value="'+mlEsc(val)+'"'+(extra || "")+'></div>'; };
    var sel = function(id, lab, opts, cur){ return '<div class="ml-wf"><label class="ml-lab" for="'+id+'">'+lab+'</label><select class="ml-inp" id="'+id+'">'+opts.map(function(x){ return '<option value="'+x[0]+'"'+(x[0]===cur ? " selected" : "")+'>'+mlEsc(x[1])+'</option>'; }).join("")+'</select></div>'; };
    var row = function(k, on, t, d, dis){ return '<div class="ml-trow"'+(dis ? ' style="opacity:.5"' : "")+'><span><b>'+t+'</b><span class="ml-lab">'+d+'</span></span>'+mlSw(on, 'data-eds="'+k+'"'+(dis ? " disabled" : ""), t)+'</div>'; };
    var H = '<div class="ml-chips"><button class="ml-chip" type="button" data-ed="close">'+(!e.wasCfg && !e.add ? "← Retour" : e.prevSite===e.name0 && !e.add ? "← Réglages de "+mlEsc(e.name0) : "← Tous les sites")+'</button></div>';
    // le site
    H += '<section class="ml-card" style="gap:14px"><h1 class="ml-h1" style="font-size:24px" id="ml-ed-t">'+(e.add ? "Ajouter un site : tous les réglages" : "Connexion de « "+mlEsc(e.name0)+" »")+'</h1>'
      + '<p class="ml-wp">'+(e.add ? "Tous les paramètres de connexion. Un test (une seule connexion) vérifie le tout avant l'ajout." : "Comment Malinois se connecte à ce site. Un test (une seule connexion) vérifie tes changements ; rien n'est modifié avant « Enregistrer ».")+'</p>'
      + '<div class="ml-wgrid2">'+inp("mle-name", "Nom affiché", mlEdV("#av-name"))+inp("mle-domain", "Adresse du site (domaine, sans https://)", mlEdV("#av-domain"), ' placeholder="tracker.exemple.org"')+'</div>'
      + (known ? '<span class="ml-wnote ok">Reconnu : <b>'+mlEsc(known.n)+'</b> — connexion'+(known.s || known.sj ? " et statistiques préréglées" : " préréglée")+'.</span>' : "")
      + (!e.add ? '<span class="ml-lab" style="line-height:1.5">Changer de domaine : le mot de passe, la clé 2FA et les cookies enregistrés ne suivent pas vers une autre adresse ; ressaisis-les.</span>' : "")
      + (e.add && e.proxy ? '<span class="ml-wnote">Test et visites par le proxy « '+mlEsc(((typeof mlPx!=="undefined" && mlPx || []).filter(function(x){ return x.id===e.proxy; })[0] || {name:e.proxy}).name)+' » choisi dans l\'assistant.</span>' : "")
      + '</section>';
    // la connexion
    H += '<section class="ml-card" style="gap:12px"><h2 class="ml-h3">La connexion</h2><div class="ml-chips" role="radiogroup" aria-label="Méthode de connexion">'
      + (key ? '<button class="ml-chip" type="button" role="radio" aria-checked="true" aria-pressed="true">Clé privée (imposée par ce site)</button>'
        : [["user","Identifiant et mot de passe"],["cookie","Cookies de session"]].map(function(m){ var on = (m[0]==="cookie")===ck; return '<button class="ml-chip" type="button" role="radio" data-edm="'+m[0]+'" aria-checked="'+on+'" aria-pressed="'+on+'">'+m[1]+'</button>'; }).join(""))+'</div>'
      + '<span class="ml-lab" style="line-height:1.5;max-width:860px">'+(key ? "Le site fournit une clé privée dans ton profil." : ck ? "Malinois réutilise une session ouverte dans ton navigateur : pour les sites à captcha, Cloudflare ou 2FA bloquants. À l'enregistrement, l'identifiant et le mot de passe sont retirés de la configuration."
          : "Malinois remplit le formulaire de connexion du site, comme toi. À l'enregistrement, les cookies sont retirés de la configuration (leur fichier reste sur le serveur pour revenir en arrière).")+'</span>';
    if(ck){
      if(mlEdVis("#av-ckinfo")) H += '<div class="ml-edinfo'+(mlEdVis("#av-ckexp") ? " warn" : "")+'">'+mlEsc(Q("#av-ckdate").textContent)+(mlEdVis("#av-ckexp") ? '<br><b>Session probablement expirée</b> : la dernière visite a reçu la page de connexion. Reconnecte-toi dans ton navigateur (« Se souvenir de moi » coché), puis recolle ses cookies.' : "")+'</div>';
      H += '<label class="ml-lab" for="mle-ck">Cookies de session'+(!e.add ? " (vide : ceux enregistrés sont gardés)" : "")+'</label><textarea class="ml-inp ml-edmono" id="mle-ck" rows="5" spellcheck="false" autocomplete="off" placeholder="Colle le bloc tel quel depuis F12 → Réseau → une page du site → Cookies → « Copier tout » (ou Stockage → Cookies)">'+mlEsc(mlEdV("#av-cookies"))+'</textarea>'
        + inp("mle-ua", "User-Agent du navigateur d'où viennent les cookies", mlEdV("#av-ua"));
    }
    if(userOn || passOn){
      var passLab = Q("#av-passlabel").textContent.replace(/\s*\(vide = inchangé\)/, "");
      H += '<div class="ml-wgrid2">'+(userOn ? inp("mle-user", mlEsc(Q("#av-userlabel").textContent), mlEdV("#av-user")) : "")
        + (passOn ? '<div class="ml-wf"><label class="ml-lab" for="mle-pass">'+mlEsc(passLab)+'</label><input class="ml-inp" id="mle-pass" type="password" autocomplete="new-password" placeholder="'+(editOrig ? "inchangé si vide" : "")+'" value="'+mlEsc(mlEdV("#av-pass"))+'"></div>' : "")+'</div>';
    }
    H += row("totp", totpOn, "Le site demande un code 2FA (application)", "Malinois génère le code à chaque visite, avec la clé secrète.");
    if(totpOn){
      H += '<label class="ml-lab" for="mle-totp">Clé secrète 2FA (base32)</label><input class="ml-inp" id="mle-totp" type="password" autocomplete="off" spellcheck="false" placeholder="'+(e.totpSet ? "clé enregistrée : laisser vide pour la garder" : "SECRET_BASE32")+'" value="'+mlEsc(mlEdV("#av-totp"))+'">';
      if(rmOn) H += row("totprm", Q("#av-totprm").checked, "Retirer la clé 2FA enregistrée", "À l'enregistrement, Malinois ne génère plus de code pour ce site.");
    }
    H += '</section>';
    // réglages avancés
    var vlab = vm==="url" ? "Texte attendu dans l'adresse" : "Mot-clé de succès";
    var vhint = vm==="auto" ? "Malinois reconnaît seul une page connectée (lien de déconnexion, « mon compte »…). Choisis un mot-clé ou une adresse seulement si la détection échoue."
      : vm==="url" ? "La connexion est validée si l'adresse, après connexion, contient ce texte." : "Un texte présent seulement une fois connecté (souvent : logout, ton pseudo). Vide : ton identifiant.";
    var statsEmpty = !mlEdV("#av-stats").trim() || mlEdV("#av-stats").trim()==="{}";
    H += '<section class="ml-card" style="gap:0"><details class="ml-edadv"'+(e.adv ? " open" : "")+'><summary>Réglages avancés</summary><div class="ml-edadvin">'
      + '<div class="ml-wgrid2">'+(!ck ? sel("mle-platform", "Plateforme du site", ML_EDPF, pf) : "")+sel("mle-vmode", "Vérifier la connexion par", ML_EDVM, vm)+'</div>'
      + (vm!=="auto" ? inp("mle-verify", vlab, mlEdV("#av-verify"), vm==="url" ? ' placeholder="ex. index.php"' : ' placeholder="ton identifiant"') : "")
      + '<span class="ml-lab" style="line-height:1.5">'+vhint+'</span>'
      + (ck && picked && picked.vp ? '<span class="ml-wnote">Page visitée pour vérifier la session : préréglée pour ce site ('+mlEsc(picked.vp)+').</span>'
         : inp("mle-path", ck ? "Page visitée pour vérifier la session" : "Page de connexion (chemin du formulaire)", mlEdV("#av-path"), ' placeholder="'+(ck ? "/ (accueil du site) — ex. /profil" : "/login")+'"'))
      + '<span class="ml-lab" style="line-height:1.5">'+(ck ? "Une page qu'on ne voit que connecté. Vide : l'accueil du site." : "Le chemin de la page qui contient le formulaire de connexion.")+'</span>'
      + '<h3 class="ml-h3" style="font-size:15px;margin-top:6px">Accès au site</h3>'
      + row("curl", Q("#av-curl").checked, "Cloudflare léger", "Imite l'empreinte réseau de Firefox (curl_cffi)."+(cfOn ? " Sans objet avec le solveur Cloudflare." : ""), cfOn)
      + row("pw", Q("#av-pw").checked, "Navigateur invisible", "Firefox sans fenêtre (Playwright) : captcha invisible, page construite en JavaScript. Visite plus lente.")
      + row("cf", cfOn, "Solveur Cloudflare", "Passe le défi Cloudflare avec Byparr ou FlareSolverr (port 8191 du serveur). Exclut « Cloudflare léger ».")
      + '<h3 class="ml-h3" style="font-size:15px;margin-top:6px">Règles des statistiques</h3>'
      + '<span class="ml-lab" style="line-height:1.5">Plus simple : « Choisir les statistiques » sur la fiche du site, en cliquant les valeurs sur la page.'+(e.sj && statsEmpty ? " Ce site lit ses statistiques par son API : laisse vide." : "")+'</span>'
      + '<label class="ml-lab" for="mle-stats">Expressions (JSON), appliquées à la page connectée</label><textarea class="ml-inp ml-edmono" id="mle-stats" rows="6" spellcheck="false" autocomplete="off" placeholder=\'{ "ratio": "Ratio:\\\\s*([\\\\d.]+)" }\'>'+mlEsc(mlEdV("#av-stats"))+'</textarea>'
      + '</div></details></section>';
    H += '<section class="ml-card ml-wact ml-edact">'+mlEdActs()+'</section>';
    box.innerHTML = H;
  }

  // saisie : la valeur va dans le champ caché ; tout changement demande un nouveau test
  function mlEdDirty(){ if(!ED) return; if(ED.ok!==null || ED.err || ED.log){ ED.ok = null; ED.err = ""; ED.log = ""; mlEdActsDraw(); } }
  mlEd.addEventListener("input", function(e){
    var id = e.target.id, h = ML_EDMAP[id]; if(!ED || !h) return;
    var t = Q(h); if(t) t.value = e.target.value; mlEdDirty();
  });
  mlEd.addEventListener("change", function(e){
    if(!ED) return; var id = e.target.id;
    if(id==="mle-platform"){ Q("#av-platform").value = e.target.value; applyPreset(e.target.value); }
    else if(id==="mle-vmode"){ Q("#av-vmode").value = e.target.value; updateVerifyLabel(); }
    else return;
    ED.ok = null; ED.err = ""; ED.log = ""; mlEdRender();
  });
  mlEd.addEventListener("toggle", function(e){ if(ED && e.target.classList && e.target.classList.contains("ml-edadv")) ED.adv = e.target.open; }, true);
  mlEd.addEventListener("click", function(e){
    var b = e.target.closest("button"); if(!b || b.disabled || !ED) return;
    var a = b.getAttribute("data-ed");
    if(a==="close") return mlEdClose(false);
    if(a==="test") return mlEdTest();
    if(a==="save") return mlEdSave();
    if(b.hasAttribute("data-edm")){
      var m = b.getAttribute("data-edm"), wasCk = authMode==="cookie"; if((m==="cookie")===wasCk) return;
      // v225 : le même champ sert de page de connexion (identifiants) ou de page visitée (cookies) : chacun garde la sienne
      if(wasCk) ED.vpath = Q("#av-path").value; else ED.lpath = Q("#av-path").value;
      setAuthMode(m); Q("#av-path").value = m==="cookie" ? (ED.vpath || "") : (ED.lpath || (PRESET[Q("#av-platform").value] || PRESET.form).path);
      ED.ok = null; ED.err = ""; ED.log = ""; return mlEdRender(); }
    var k = b.getAttribute("data-eds"); if(!k) return;
    var on = b.getAttribute("aria-checked")!=="true";
    if(k==="totp"){ show2FA(on); var rm = Q("#av-totprm"); if(!on) Q("#av-totp").value = ""; if(rm) rm.checked = !on && !!ED.totpSet; }   // v225 : couper la 2FA retire la clé enregistrée
    else if(k==="totprm"){ Q("#av-totprm").checked = on; }
    else if(k==="curl"){ Q("#av-curl").checked = on; if(on) Q("#av-cf").checked = false; syncCfExclusive(); }
    else if(k==="pw"){ Q("#av-pw").checked = on; }
    else if(k==="cf"){ Q("#av-cf").checked = on; syncCfExclusive(); }
    ED.ok = null; ED.err = ""; ED.log = ""; mlEdRender();
  });

  function mlEdTest(){
    var e = ED; if(!e || e.busy) return;
    // v225 : un nom (ou son identifiant de fichier) déjà pris par un autre site écraserait ce site
    var nn = (Q("#av-name").value || "").trim(), sk = function(x){ return String(x || "").trim().toLowerCase().replace(/ /g, "-").replace(/[^a-z0-9_-]/g, ""); };
    if(nn && (e.add || sk(nn)!==sk(e.name0)) && mlD.sites.some(function(x){ return x.slug!==(staged && staged.slug) && x.slug!==editOrig && (sk(x.name)===sk(nn) || x.slug===sk(nn)); })){ e.err = "Un autre site porte déjà ce nom : choisis-en un autre."; e.ok = null; return mlEdActsDraw(); }
    var site = buildSite();
    if(!site){ e.err = buildErr || (e.add ? "Il manque une information : nom, adresse, identifiant et mot de passe (ou cookies)." : "Il manque le nom ou l'adresse du site."); e.ok = null; return mlEdActsDraw(); }
    if(e.add && e.proxy) site.proxy_id = e.proxy;   // v225 : le proxy choisi dans l'assistant
    e.busy = true; e.ok = null; e.err = ""; e.log = ""; mlEdActsDraw();
    var prev = staged, eo = editOrig;
    post("/test", {site:site, original_slug:eo, draft_slug:prev && prev.slug}).then(function(j){
      var cr = !!(j && j.ok) && (j.created || !!(prev && prev.created && prev.slug===j.slug));   // v225 : un second essai garde « créé »
      // v225 : page quittée pendant le test : l'essai écrit par le serveur est annulé dès son retour
      if(ED!==e){ if(j && j.ok && j.slug) post("/cancel", {slug:j.slug, original_slug:eo, created:cr}).catch(function(){}); return; }
      e.busy = false;
      if(!j || !j.ok){ e.ok = false; e.err = "Erreur : "+((j && j.error) || "réponse inattendue"); return mlEdActsDraw(); }
      if(prev && prev.created && prev.slug!==j.slug) post("/cancel", {slug:prev.slug, created:true}).catch(function(){});
      staged = {slug:j.slug, created:cr}; e.ok = !!j.login_ok; e.log = j.log || ""; mlEdActsDraw();
    }).catch(function(){ if(ED!==e) return; e.busy = false; e.ok = false; e.err = "Service injoignable."; mlEdActsDraw(); });
  }
  function mlEdSave(){
    var e = ED; if(!e || !staged) return;
    var keep = staged, nm = (Q("#av-name").value || "").trim() || e.name0, payload = {slug:keep.slug, original_slug:editOrig};
    if(picked && picked.lg && picked.id){ payload.logo = picked.id; payload.icon_key = nm.toLowerCase(); }
    mlSaveFlow({title:(e.add ? "Ajout de « " : "Modification de « ")+nm+" »", slug:keep.slug, name:nm, revisit:false, noVisit:"relevé du test de connexion (pas de seconde connexion)",
      save:function(){ return post("/confirm", payload).then(function(j){ if(j && j.ok && ED===e){ staged = null; mlEdClose(true, nm); if(e.add) mlToast("« "+nm+" » ajouté"); } return j; }); },
      back:function(){ if(mlPage()==="configuration") mlCfgRender(); if(mlPage()==="site") mlSiteRender(); }});
  }

  var mlV224Style = document.createElement("style");
  mlV224Style.textContent = `
  section[data-sec="ml-sites"].ml-edon > :not(.ml-ed){display:none!important}
  .ml-ed[hidden]{display:none}
  .ml-edin{display:flex;flex-direction:column;gap:16px}
  html.ml .cfg-sec .ml-edin h1,html.ml .cfg-sec .ml-edin h2,html.ml .cfg-sec .ml-edin h3{margin:0}
  html.ml .cfg-sec .ml-edin h2.ml-h3{font-size:17px;font-weight:600}
  .ml-edin .ml-inp{min-height:44px}
  .ml-edin select.ml-inp{cursor:pointer}
  .ml-edmono{font-family:ui-monospace,monospace!important;font-size:12.5px!important;white-space:pre;min-height:110px!important}
  .ml-edinfo{padding:10px 12px;border-radius:8px;background:var(--m-track);line-height:1.5;font-size:13.5px}
  .ml-edinfo.warn{background:var(--m-accent-bg);color:var(--m-accent-ink)}
  .ml-edadv > summary{cursor:pointer;font-size:17px;font-weight:600;list-style:none;display:flex;align-items:center;gap:10px;min-height:32px}
  .ml-edadv > summary::-webkit-details-marker{display:none}
  .ml-edadv > summary::before{content:"›";display:inline-block;font-size:20px;line-height:1;transition:transform .15s;color:var(--m-accent-ink)}
  .ml-edadv[open] > summary::before{transform:rotate(90deg)}
  .ml-edadvin{display:flex;flex-direction:column;gap:12px;margin-top:14px}
  .ml-edact .ml-wnote{margin:0}`;
  document.head.appendChild(mlV224Style);

  /* ================= v230 : L'INSPECTEUR DANS LA REFONTE =================
     « Inspecter » (fiche du site, page du site, assistant) ouvre une page « Inspection de … » dans Configuration ›
     Mes sites, à la place de la liste, en cartes comme la page « Connexion de … » : ce que reçoit la collecte, une
     autre page à relever, l'assistant, les règles des statistiques. Toute la mécanique de l'inspecteur est gardée :
     ses éléments sont simplement rangés dans des cartes (ils restent dans la fenêtre « iov », que le code continue
     d'interroger) ; son ouverture et sa fermeture sont suivies (classe « open ») pour afficher la page et revenir
     d'où l'on venait. Un raccourci mène à « Choisir les statistiques », plus simple. */
  var INS = null;
  (function(){
    var Q2 = function(s){ return iov.querySelector(s); };
    var body = Q2(".av-body"), head = Q2(".av-head"); if(!body || !head) return;
    iov.classList.add("ml-insp"); iov.setAttribute("role", "region"); var md = Q2(".av-modal"); if(md){ md.removeAttribute("aria-modal"); md.setAttribute("role", "group"); }
    // boutons : style de la refonte, sans pictogrammes
    var LAB = {"av-iov-run":"Lancer l'inspection", "av-iov-reinspect":"Inspecter cette page", "av-iov-asst-toggle":"Assistant : écrire une règle à partir du texte qui précède la valeur",
      "av-iov-default":"Règles par défaut", "av-iov-restore":"Restaurer la sauvegarde", "av-iov-copy":"Copier le contenu", "av-iov-cancel":"Annuler", "av-iov-save":"Enregistrer", "av-iov-close":"Fermer"};
    iov.querySelectorAll("button.av-btn").forEach(function(b){
      var on = b.classList.contains("save") || b.id==="av-iov-run";
      b.className = "ml-chip"+(on ? " on" : ""); if(LAB[b.id]) b.textContent = LAB[b.id];
    });
    var card = function(title, hint){ return el('<section class="ml-card ml-inscard"><h2 class="ml-h3">'+title+'</h2>'+(hint ? '<span class="ml-lab" style="line-height:1.5">'+hint+'</span>' : "")+'</section>'); };
    var top = el('<div class="ml-chips"><button class="ml-chip" type="button" data-ins="back">← Retour</button></div>');
    var intro = el('<section class="ml-card ml-inscard"><h1 class="ml-h1" style="font-size:24px" id="ml-ins-t">Inspection</h1>'
      + '<p class="ml-wp">Ce que reçoit vraiment la collecte sur la page des statistiques, et les règles qui y lisent les valeurs. Une inspection est une vraie visite du site (10 à 30 s), une seule fois.</p>'
      + '<div class="ml-chips"><button class="ml-chip" type="button" data-ins="pick">Plus simple : choisir les statistiques en cliquant sur la page</button></div></section>');
    var c1 = card("Ce que reçoit la collecte"), c2 = card("Une autre page", "Pour un site qui affiche les statistiques sur une page de profil plutôt que sur l'accueil.");
    var c3 = card("Assistant"), c4 = card("Règles des statistiques");
    var runRow = Q2("#av-iov-run").parentNode; runRow.className = "ml-chips"; runRow.removeAttribute("style"); runRow.appendChild(Q2("#av-iov-copy"));
    [Q2("#av-iov-info"), runRow, Q2("#av-iov-pre")].forEach(function(n){ c1.appendChild(n); });
    var exRow = Q2("#av-iov-reinspect").parentNode; exRow.classList.add("ml-insex");
    [exRow, Q2("#av-iov-extra-userow")].forEach(function(n){ if(n) c2.appendChild(n); });
    var asst = Q2("#av-iov-asstwrap"); if(asst) c3.appendChild(asst);
    var jsonWrap = Q2("#av-iov-json").parentNode; c4.appendChild(jsonWrap);
    var acts = el('<div class="ml-chips ml-insacts"></div>'); ["av-iov-save", "av-iov-default", "av-iov-restore", "av-iov-cancel"].forEach(function(id){ var b = Q2("#"+id); if(b) acts.appendChild(b); }); c4.appendChild(acts);
    body.innerHTML = ""; [top, intro, c1, c2, c3, c4].forEach(function(n){ body.appendChild(n); });
    iov.addEventListener("click", function(e){
      if(e.target===iov){ e.stopImmediatePropagation(); return; }   // page : un clic dans le vide ne ferme rien
      var b = e.target.closest && e.target.closest("[data-ins]"); if(!b) return;
      if(b.getAttribute("data-ins")==="back") return closeInspect();
      if(b.getAttribute("data-ins")==="pick"){ var sl = iov.dataset.slug, nm = iov.dataset.name; closeInspect(); setTimeout(function(){ mlpOpen(sl, nm); }, 50); }
    }, true);
  })();
  function mlInsSec(){ return sov.querySelector('section[data-sec="ml-sites"]'); }
  function mlInsShow(){
    var sec = mlInsSec(); if(!sec) return;
    var name = iov.dataset.name || "", wasCfg = mlPage()==="configuration" && mlCfgTab()==="ml-sites";
    INS = {hash:location.hash, wasCfg:wasCfg, prevSite:wasCfg ? mlCfgSite : name};
    if(!wasCfg) mlOpenCfg("ml-sites", name);
    (function f(n){
      if(!INS) return;
      if(mlPage()==="configuration" && mlCfgTab()==="ml-sites"){
        if(iov.parentNode!==sec) sec.appendChild(iov);
        sec.classList.add("ml-inson"); var t = iov.querySelector("#ml-ins-t"); if(t) t.textContent = "Inspection de « "+name+" »";
        var bk = iov.querySelector('[data-ins="back"]'); if(bk) bk.textContent = INS.prevSite===name ? "← Réglages de "+name : "← Retour";
        var pre = iov.querySelector("#av-iov-pre"); if(pre && /Inspection non lancée/.test(pre.textContent)) pre.textContent = "Inspection non lancée. « Lancer l'inspection » visite le site une fois (10 à 30 s) et affiche ici ce que reçoit la collecte.";
        window.scrollTo(0, 0);
      } else if(n < 80) setTimeout(function(){ f(n + 1); }, 25);
    })(0);
  }
  function mlInsHide(){
    var e = INS; INS = null; var sec = mlInsSec(); if(sec) sec.classList.remove("ml-inson");
    if(!e) return;
    mlCfgSite = e.prevSite;
    if(!e.keepNav && e.hash && location.hash!==e.hash) location.hash = e.hash; else if(mlPage()==="configuration") mlCfgRender();
  }
  new MutationObserver(function(){ var on = iov.classList.contains("open"); if(on && !INS) mlInsShow(); else if(!on && INS) mlInsHide(); })
    .observe(iov, {attributes:true, attributeFilter:["class"]});
  // partir ailleurs (catégories, autre page) ferme l'inspection sans revenir en arrière
  mlCfgNavBox.addEventListener("click", function(e){ if(INS && e.target.closest("button")){ INS.keepNav = true; closeInspect(); } }, true);
  var _mlSetTab230 = setTab;
  setTab = function(t){ if(t!=="ml-sites" && INS){ INS.keepNav = true; closeInspect(); } _mlSetTab230(t); };
  mlRouteHooks.push(function(p){ if(p!=="configuration" && INS){ INS.keepNav = true; closeInspect(); } });

  var mlV230Style = document.createElement("style");
  mlV230Style.textContent = `
  section[data-sec="ml-sites"].ml-inson > :not(.ml-insp){display:none!important}
  html.ml .av-overlay.ml-insp{position:static;inset:auto;z-index:auto;background:transparent;backdrop-filter:none;padding:0;display:none}
  html.ml .av-overlay.ml-insp.open{display:block}
  html.ml .ml-insp .av-modal{max-width:none!important;width:auto!important;max-height:none;overflow:visible;background:transparent;border:0;box-shadow:none;padding:0;border-radius:0}
  html.ml .ml-insp .av-head,html.ml .ml-insp .av-foot{display:none}
  html.ml .ml-insp .av-body{padding:0;max-height:none;overflow:visible;display:flex;flex-direction:column;gap:16px}
  html.ml .ml-insp .ml-inscard{gap:12px}
  html.ml .cfg-sec .ml-insp h1,html.ml .cfg-sec .ml-insp h2{margin:0}
  html.ml .cfg-sec .ml-insp h2.ml-h3{font-size:17px;font-weight:600}
  html.ml .ml-insp #av-iov-pre{max-height:50vh!important;background:var(--m-track)!important;border:1px solid var(--m-line)!important;border-radius:8px!important;padding:12px 14px!important;font:12.5px/1.5 ui-monospace,monospace!important;color:var(--m-fg)}
  html.ml .ml-insp #av-iov-extra,html.ml .ml-insp #av-iov-json,html.ml .ml-insp .av-asst-grid input{background:var(--m-bg)!important;border:1px solid var(--m-line)!important;border-radius:6px!important;color:var(--m-fg)!important;padding:10px 12px!important;min-height:44px}
  html.ml .ml-insp #av-iov-json{min-height:180px!important}
  html.ml .ml-insp .ml-insex{margin-top:0!important;align-items:flex-end}
  html.ml .ml-insp #av-iov-asst{border-color:var(--m-line)!important}
  html.ml .ml-insp .av-hint{color:var(--m-muted);font-size:13px}
  html.ml .ml-insp .ml-insacts{margin-top:4px}`;
  document.head.appendChild(mlV230Style);

  /* ================= v231 : VPN PAR GLUETUN, DANS CONNEXIONS › PROXYS =================
     Un VPN est le proxy HTTP d'un conteneur gluetun, sur une machine du réseau qui a Docker. Tous les fournisseurs
     gérés par gluetun sont proposés ; le guide écrit le docker-compose du fournisseur choisi. Chaque proxy et chaque
     VPN s'active ou se désactive : désactivé, les sites qui passent par lui ne sont pas visités (jamais en direct).
     Si le serveur de contrôle de gluetun est renseigné, « Vérifier le VPN » lit son état et l'IP publique. */
  var ML_VPNS = [["airvpn","AirVPN",1],["cyberghost","CyberGhost",0],["expressvpn","ExpressVPN",0],["fastestvpn","FastestVPN",1],["giganews","Giganews",0],
    ["hidemyass","HideMyAss",0],["ipvanish","IPVanish",0],["ivpn","IVPN",1],["mullvad","Mullvad",1],["nordvpn","NordVPN",1],["perfect privacy","Perfect Privacy",0],
    ["privado","Privado",0],["private internet access","Private Internet Access",0],["privatevpn","PrivateVPN",0],["protonvpn","ProtonVPN",1],["purevpn","PureVPN",0],
    ["slickvpn","SlickVPN",0],["surfshark","Surfshark",1],["torguard","TorGuard",0],["vpn unlimited","VPN Unlimited",0],["vyprvpn","VyprVPN",0],
    ["windscribe","Windscribe",1],["custom","Autre (configuration personnalisée)",1]];
  function mlVpnLab(v){ var x = ML_VPNS.filter(function(y){ return y[0]===v; })[0]; return x ? x[1] : v; }
  function mlVpnWiki(v){ return "https://github.com/qdm12/gluetun-wiki/blob/main/setup/providers/"+String(v).replace(/ /g, "-")+".md"; }
  function mlGluetunCompose(v){
    var x = ML_VPNS.filter(function(y){ return y[0]===v; })[0] || ML_VPNS[14], wg = !!x[2], nm = "vpn-"+x[0].replace(/[^a-z0-9]+/g, "-");
    var env = ["VPN_SERVICE_PROVIDER="+x[0]];
    if(x[0]==="custom") env.push("VPN_TYPE=wireguard", "# fichier wg0.conf de votre fournisseur, monte dans /gluetun/wireguard/ (voir la page gluetun « custom »)");
    else if(wg) env.push("VPN_TYPE=wireguard", "WIREGUARD_PRIVATE_KEY=<cle privee WireGuard>", "# WIREGUARD_ADDRESSES=<adresse fournie, si votre fournisseur la demande>");
    else env.push("VPN_TYPE=openvpn", "OPENVPN_USER=<identifiant OpenVPN>", "OPENVPN_PASSWORD=<mot de passe OpenVPN>");
    env.push("# SERVER_COUNTRIES=France", "HTTPPROXY=on", "HTTPPROXY_USER=malinois", "HTTPPROXY_PASSWORD=<mot de passe a choisir>");
    return "services:\n  "+nm+":\n    image: qmcgaw/gluetun\n    container_name: "+nm+"\n    cap_add: [NET_ADMIN]\n    devices: [\"/dev/net/tun:/dev/net/tun\"]\n"
      + (x[0]==="custom" ? "    volumes: [\"./wireguard:/gluetun/wireguard\"]\n" : "")
      + "    ports:\n      - \"8888:8888\"   # proxy HTTP pour Malinois\n      - \"8000:8000\"   # serveur de controle (etat du VPN)\n    environment:\n"
      + env.map(function(l){ return "      "+(l.charAt(0)==="#" ? l : "- "+l); }).join("\n")+"\n    restart: unless-stopped\n";
  }
  var mlVpnGuide = "protonvpn";
  function mlVpnWhen(at){ return at ? mlPxWhen(at) : ""; }
  var _mlCfgProxys231 = mlCfgProxys;
  mlCfgProxys = function(){
    _mlCfgProxys231.apply(this, arguments);
    var body = mlBody("ml-proxys"); if(!body || !mlPx) return;
    var grid = body.querySelector(".ml-igrid"); if(!grid) return;
    var vc = [], pc = [];
    grid.querySelectorAll(".ml-pxcard[data-px]").forEach(function(c){
      var p = mlPx.filter(function(x){ return x.id===c.getAttribute("data-px"); })[0]; if(!p) return;
      (p.vpn ? vc : pc).push(c);
      var tl = c.querySelector("h3 .ml-lab"); if(tl && p.vpn) tl.textContent = "· VPN gluetun · "+mlVpnLab(p.vpn);
      var cap = c.querySelector(".ml-cap"); if(cap) cap.insertAdjacentHTML("beforeend", mlSw(!p.off, 'data-pxoff="'+mlEsc(p.id)+'"', (p.off ? "Activer " : "Désactiver ")+p.name));
      var addr = c.querySelector(".ml-lab.ml-num");
      if(p.off){ c.classList.add("ml-pxoff"); if(cap) cap.insertAdjacentHTML("afterend", '<span class="ml-wnote bad">Désactivé : les sites qui passent par '+(p.vpn ? "ce VPN" : "ce proxy")+' ne sont pas visités (jamais en direct).</span>'); }
      if(p.vpn){
        var vs = p.vpnstate, line = !p.ctl ? "Serveur de contrôle de gluetun non renseigné : l'état du VPN n'est pas lu (« Essayer » montre quand même l'IP de sortie)."
          : !vs ? "État du VPN : pas encore vérifié."
          : vs.ok ? "VPN connecté · IP publique <b>"+mlEsc(vs.ip || "?")+"</b>"+(vs.country ? " ("+mlEsc(vs.country)+")" : "")+" · vérifié le "+mlVpnWhen(vs.at)
          : '<span style="color:var(--m-bad)">VPN : '+mlEsc(vs.error || ("état « "+(vs.status || "?")+" »"))+'</span> · le '+mlVpnWhen(vs.at);
        if(addr) addr.insertAdjacentHTML("afterend", '<span class="ml-lab">'+line+'</span>');
        var ch = c.querySelector(".ml-chips"); if(ch && p.ctl) ch.insertAdjacentHTML("afterbegin", '<button class="ml-chip ml-sm" type="button" data-pxa="vpn"'+(mlPxBusy[p.id] ? " disabled" : "")+'>Vérifier le VPN</button>');
      }
    });
    // le formulaire : genre (proxy ou VPN d'un fournisseur), champs du VPN
    var form = grid.querySelector(".ml-pxform"), e = mlPxEdit, cur = e && e.id ? mlPx.filter(function(x){ return x.id===e.id; })[0] : null;
    var vpn = e && e.vpn!==undefined ? e.vpn : (cur ? cur.vpn || "" : "");
    if(form){
      var g = form.querySelector(".ml-tcgrid");
      if(g) g.insertAdjacentHTML("afterbegin", '<div class="ml-wf"><label class="ml-lab" for="ml-px-vpn">Genre</label><select class="ml-inp" id="ml-px-vpn" data-pf="vpn"><option value="">Proxy (HTTP, HTTPS ou SOCKS)</option><optgroup label="VPN par un conteneur gluetun">'
        + ML_VPNS.map(function(x){ return '<option value="'+mlEsc(x[0])+'"'+(x[0]===vpn ? " selected" : "")+'>VPN '+mlEsc(x[1])+'</option>'; }).join("")+'</optgroup></select></div>');
      var h3 = form.querySelector("h3"); if(h3 && !cur) h3.textContent = vpn ? "Ajouter un VPN" : "Ajouter un proxy";
      if(vpn && g){
        var ty = form.querySelector("#ml-px-type"); if(ty){ ty.value = "http"; var tw = ty.closest(".ml-wf"); if(tw) tw.style.display = "none"; }
        var po = form.querySelector("#ml-px-port"); if(po){ po.placeholder = "8888"; if(!po.value) po.value = "8888"; }
        var lb = function(id, t){ var l = form.querySelector('label[for="'+id+'"]'); if(l) l.firstChild.textContent = t; };
        lb("ml-px-host", "Adresse de la machine Docker de gluetun (sans http://)"); lb("ml-px-user", "Identifiant du proxy de gluetun (HTTPPROXY_USER)"); lb("ml-px-pass", "Mot de passe du proxy (HTTPPROXY_PASSWORD)");
        var fv = function(k, d){ return e && e[k]!==undefined ? e[k] : d; };
        g.insertAdjacentHTML("beforeend", '<div class="ml-wf"><label class="ml-lab" for="ml-px-ctl">Serveur de contrôle de gluetun (facultatif)</label><input class="ml-inp" id="ml-px-ctl" data-pf="ctl" spellcheck="false" autocomplete="off" placeholder="http://192.168.1.20:8000" value="'+mlEsc(fv("ctl", cur ? cur.ctl || "" : ""))+'"></div>'
          + '<div class="ml-wf"><label class="ml-lab" for="ml-px-ctlkey">Clé du serveur de contrôle'+(cur && cur.ctlkey_set ? ' <span style="color:var(--m-ok)">· enregistrée</span>' : "")+'</label><input class="ml-inp" id="ml-px-ctlkey" data-pf="ctlkey" type="password" autocomplete="new-password" placeholder="'+(cur && cur.ctlkey_set ? "laisser vide pour la garder" : "si gluetun en demande une")+'"></div>');
      }
    }
    // ordre : les VPN, puis les proxys, puis le formulaire
    var hasV = vc.length, hasP = pc.length;
    if(hasV || hasP){
      var frag = document.createDocumentFragment();
      if(hasV){ frag.appendChild(el('<h3 class="ml-h3 ml-pxgrp">VPN (gluetun)</h3>')); vc.forEach(function(c){ frag.appendChild(c); }); }
      if(hasP){ frag.appendChild(el('<h3 class="ml-h3 ml-pxgrp">Proxys</h3>')); pc.forEach(function(c){ frag.appendChild(c); }); }
      grid.insertBefore(frag, form || null);
    }
    // le guide : tous les fournisseurs, docker-compose écrit pour celui choisi
    var gd = body.querySelector(".ml-vpnhelp"); if(gd) gd.remove();
    if(vpn) mlVpnGuide = vpn;
    var open = !!vpn || (mlVpnOpen === true);
    body.insertAdjacentHTML("beforeend", '<details class="ml-card ml-vpnhelp"'+(open ? " open" : "")+'><summary><b>Mettre en place un VPN (gluetun)</b><span class="ml-lab">un conteneur par VPN, sur une machine du réseau qui a Docker</span></summary>'
      + '<div class="ml-wf" style="max-width:420px"><label class="ml-lab" for="ml-vpnprov">Fournisseur</label><select class="ml-inp" id="ml-vpnprov">'+ML_VPNS.map(function(x){ return '<option value="'+mlEsc(x[0])+'"'+(x[0]===mlVpnGuide ? " selected" : "")+'>'+mlEsc(x[1])+'</option>'; }).join("")+'</select></div>'
      + '<span class="ml-lab">Les réglages propres à ce fournisseur (clé, adresse, pays) : <a href="'+mlEsc(mlVpnWiki(mlVpnGuide))+'" target="_blank" rel="noopener noreferrer">sa page dans la documentation de gluetun</a>.</span>'
      + '<ol class="ml-wlist" style="line-height:1.7"><li>Sur la machine Docker, enregistre ce fichier sous <code>docker-compose.yml</code> et remplace les valeurs entre &lt; &gt; :</li></ol>'
      + '<pre class="ml-pre">'+mlEsc(mlGluetunCompose(mlVpnGuide))+'</pre>'
      + '<ol class="ml-wlist" start="2" style="line-height:1.7"><li>Lance-le (<code>docker compose up -d</code>) et vérifie dans ses journaux que le VPN est connecté.</li>'
      + '<li>Ici, dans le formulaire : genre <b>VPN '+mlEsc(mlVpnLab(mlVpnGuide))+'</b>, l\'adresse de la machine, port <b>8888</b>, identifiant <code>malinois</code> et le mot de passe choisi ; serveur de contrôle <code>http://&lt;machine&gt;:8000</code>.</li>'
      + '<li>« Essayer » montre l\'IP de sortie du VPN ; « Vérifier le VPN » lit son état auprès de gluetun.</li>'
      + '<li>Dans la fiche de chaque site concerné, « Connexion réseau » : choisis ce VPN. VPN arrêté ou désactivé : ces sites ne sont pas visités, jamais en direct.</li></ol>'
      + '<span class="ml-lab" style="line-height:1.5">Plusieurs VPN (fournisseurs ou pays) : un conteneur chacun, sur d\'autres ports (<code>8889:8888</code>, <code>8001:8000</code>…). Les versions récentes de gluetun peuvent protéger le serveur de contrôle par une clé : renseigne-la dans « Clé du serveur de contrôle ». Les mots de passe et la clé restent sur le serveur de Malinois.</span></details>');
  };
  var mlVpnOpen = null;
  sov.addEventListener("toggle", function(e){ if(e.target.classList && e.target.classList.contains("ml-vpnhelp")) mlVpnOpen = e.target.open; }, true);
  sov.addEventListener("change", function(e){
    if(e.target.id==="ml-vpnprov"){ mlVpnGuide = e.target.value; mlVpnOpen = true; return mlCfgProxys(); }
    if(e.target.id!=="ml-px-vpn") return;
    var keep = (mlPxEdit && mlPxEdit.id) || "";
    mlPxEdit = Object.assign({}, mlPxEdit || {}, mlPxForm(), {id:keep});
    if(mlPxEdit.vpn){ mlPxEdit.type = "http"; if(!mlPxEdit.port) mlPxEdit.port = "8888"; if(!mlPxEdit.ctl && mlPxEdit.host) mlPxEdit.ctl = "http://"+mlPxEdit.host+":8000"; }
    mlCfgProxys(); var s = SQ("#ml-px-vpn"); if(s) s.focus();
  });
  sov.addEventListener("click", function(ev){
    var sw = ev.target.closest && ev.target.closest("[data-pxoff]");
    if(sw && sov.contains(sw)){
      var id = sw.getAttribute("data-pxoff"), p = (mlPx || []).filter(function(x){ return x.id===id; })[0]; if(!p) return;
      sw.disabled = true;
      return post("/proxies", {toggle:id, off:!p.off}, 15000).then(function(j){ if(j && j.ok){ mlPx = j.proxies; mlToast((p.vpn ? "VPN" : "Proxy")+" « "+p.name+" » "+(p.off ? "activé" : "désactivé")); } else mlPxMsg[id] = {ok:false, t:(j && j.error) || "refusé"}; mlCfgProxys(); })
        .catch(function(){ mlPxMsg[id] = {ok:false, t:"Serveur injoignable"}; mlCfgProxys(); });
    }
    var t = ev.target.closest && ev.target.closest('[data-pxa="vpn"]'); if(!t || !sov.contains(t)) return;
    var card = t.closest("[data-px]"), pid = card && card.getAttribute("data-px"); if(!pid) return;
    mlPxBusy[pid] = true; mlPxMsg[pid] = null; mlCfgProxys();
    post("/proxies/vpn", {id:pid}, 20000).then(function(j){ mlPxBusy[pid] = false; if(j && j.proxies) mlPx = j.proxies;
      var st = j && j.state; mlPxMsg[pid] = j && j.ok ? (st && st.ok ? {ok:true, t:"VPN connecté : IP publique "+(st.ip || "?")+(st.country ? " ("+st.country+")" : "")+"."} : {ok:false, t:(st && st.error) || "VPN non connecté (état « "+((st && st.status) || "?")+" »)."}) : {ok:false, t:(j && j.error) || "échec"};
      mlCfgProxys(); }).catch(function(){ mlPxBusy[pid] = false; mlPxMsg[pid] = {ok:false, t:"Serveur injoignable"}; mlCfgProxys(); });
  });
  var mlV231Style = document.createElement("style");
  mlV231Style.textContent = `
  .ml-pxgrp{grid-column:1/-1;margin:8px 0 -4px;font-size:15px}
  .ml-pxgrp:first-child{margin-top:0}
  .ml-pxcard.ml-pxoff{opacity:.8}
  .ml-pxcard .ml-cap .ml-sw{margin-left:8px}
  .ml-vpnhelp > summary{display:block;cursor:pointer;list-style:none}
  .ml-vpnhelp > summary::-webkit-details-marker{display:none}
  .ml-vpnhelp > summary > b::before{content:"›";display:inline-block;margin-right:8px;transition:transform .15s;color:var(--m-accent-ink)}
  .ml-vpnhelp[open] > summary > b::before{transform:rotate(90deg)}
  .ml-vpnhelp > summary > .ml-lab{display:block;margin:2px 0 0 18px}`;
  document.head.appendChild(mlV231Style);

  function init2(){ loadSettings(); loadAlerts(); refresh();
    // Auto-rafraichissement : relit status.json toutes les 30 s pour refleter les
    // changements pousses par le CRON (site qui revient en ligne, nouvelles stats),
    // sans aucune action manuelle. En pause si l'onglet est en arriere-plan ou si
    // une modale est ouverte, et silencieux (pas de spinner ni de delai).
    if(window._avAuto) clearInterval(window._avAuto);
    window._avAuto=setInterval(function(){
      if(document.hidden) return;
      if((ov&&ov.classList.contains("open"))||(sov&&sov.classList.contains("open"))||(iov&&iov.classList.contains("open"))||(cf&&cf.classList.contains("open"))) return;
      refresh(true);
    }, 30000);
    // Reveille le dashboard des qu'on revient sur l'onglet (le poll 30 s etant en
    // pause en arriere-plan) : actualisation immediate au retour de visibilite.
    if(!window._avVisBound){
      window._avVisBound=true;
      document.addEventListener("visibilitychange", function(){
        if(!document.hidden){
          if((ov&&ov.classList.contains("open"))||(sov&&sov.classList.contains("open"))||(iov&&iov.classList.contains("open"))||(cf&&cf.classList.contains("open"))) return;
          refresh(true);
        }
      });
    }
  }
  function init(){
    fetch("/auth/status").then(function(r){return r.json();}).then(function(j){
      if(j&&j.ok){ authState={configured:j.configured,twofa:j.twofa,authed:j.authed}; }
      if(j&&j.accent){ document.documentElement.style.setProperty("--ok", j.accent, "important"); }
      updateAuthBtn();
      try{ if(sov.classList.contains("open")) refreshSecurityUI(); }catch(e){}   // v227 : Configuration ouverte avant cette réponse (accès direct)
      /* v138 : login.js a déjà géré l'auth en amont (addsite.js n'est servi que si
         la session est valide, ou en setup initial). On va donc directement à init2. */
      init2();
    }).catch(function(){ init2(); });
  }
  if(document.readyState!=="loading") init(); else document.addEventListener("DOMContentLoaded", init);
})();
