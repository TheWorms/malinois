#!/bin/sh
# Vérifie un conteneur Malinois réel : démarrage, interface, moteur corrigé, collecte planifiée, cron, HTTPS, redémarrage.
# Lancé par GitHub Actions (construction.yml) ; à la main : sh .github/verifier-conteneur.sh [port]   (8080 par défaut)
P="${1:-8080}"; C=malinois; F=0
ok(){ echo "  ok  $1"; }; ko(){ echo "  KO  $1"; F=1; }
sante(){ i=0; while [ $i -lt 45 ]; do s=$(docker inspect -f '{{.State.Health.Status}}' $C 2>/dev/null); [ "$s" = healthy ] && return 0; i=$((i+1)); sleep 2; done; return 1; }
echo "1. démarrage"
docker compose up -d >/dev/null 2>&1 || ko "docker compose up"
sante && ok "conteneur en bonne santé" || ko "santé : $(docker inspect -f '{{.State.Health.Status}}' $C)"
for u in / /login.js /malinois-logo.png /fonts/inter-latin-wght-normal.woff2; do
  c=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$P$u"); [ "$c" = 200 ] && ok "GET $u : 200" || ko "GET $u : $c"; done
curl -s "http://127.0.0.1:$P/auth/status" | grep -q '"' && ok "service web joint par nginx (/auth/status)" || ko "/auth/status"
v=$(docker exec $C grep -o 'MALINOIS_VER="[0-9]*"' /var/www/autovisit/addsite.js | head -1); [ -n "$v" ] && ok "interface servie : $v" || ko "addsite.js"
docker exec $C grep -q _malinois_proxy_enter /opt/tracker-autovisit/autovisit.py && ok "moteur corrigé (proxys compris)" || ko "correctifs du moteur"
docker exec $C crontab -l 2>/dev/null | grep -q "flock -w 7200 .*--json-output.*--check-alerts" && ok "collecte planifiée : $(docker exec $C crontab -l | grep json-output | cut -d' ' -f1-5)" || ko "crontab"
o=$(docker exec $C python3 /opt/tracker-autovisit/autovisit.py --json-output 2>&1 | tail -2); echo "$o" | grep -qi "config introuvable" && ko "le moteur ne trouve pas sa configuration" || ok "le moteur démarre (sans site : « $(echo "$o" | grep -o 'Aucun site[^"]*' | head -1) »)"
z=$(docker exec $C date +%Z); [ "$z" = CET ] || [ "$z" = CEST ] && ok "fuseau : $z" || ko "fuseau : $z"
[ "$(docker exec $C stat -c %a /opt/tracker-autovisit/data)" = 700 ] && ok "données en 700" || ko "droits des données"
for m in openssl flock nginx; do docker exec $C sh -c "command -v $m" >/dev/null && ok "$m présent" || ko "$m absent"; done
docker exec $C python3 -c "import requests, curl_cffi, pyotp, PIL, socks" && ok "modules Python (requests, curl_cffi, pyotp, Pillow, PySocks)" || ko "modules Python"
echo "2. cron lance vraiment les tâches (pam_loginuid)"
docker exec $C sh -c '(crontab -l; echo "* * * * * date > /tmp/essai-cron") | crontab -'
i=0; while [ $i -lt 40 ] && ! docker exec $C test -s /tmp/essai-cron; do i=$((i+1)); sleep 2; done
docker exec $C test -s /tmp/essai-cron && ok "tâche cron exécutée" || ko "cron n'exécute rien"
docker exec $C sh -c 'crontab -l | grep -v essai-cron | crontab -; rm -f /tmp/essai-cron'
echo "3. HTTPS dans le conteneur (certificat auto-signé, puis retour en HTTP)"
H="Origin: http://127.0.0.1:$P"
r=$(curl -s -H "$H" -H "Content-Type: application/json" -d '{"cn":"malinois.essai","san":"malinois.essai"}' "http://127.0.0.1:$P/tls/selfsigned"); echo "$r" | grep -q '"ok": *true' && ok "certificat auto-signé créé" || ko "auto-signé : $r"
r=$(curl -s -H "$H" -H "Content-Type: application/json" -d '{}' "http://127.0.0.1:$P/tls/enable"); echo "$r" | grep -q '"ok": *true' && ok "HTTPS activé (nginx rechargé)" || ko "activation : $r"
attendre(){ i=0; while [ $i -lt 15 ] && ! eval "$1"; do i=$((i+1)); sleep 1; done; }   # nginx recharge en douceur : l'ancienne configuration répond encore un instant
attendre '[ "$(docker exec $C curl -sk -o /dev/null -w "%{http_code}" https://127.0.0.1/)" = 200 ]'
c=$(docker exec $C curl -sk -o /dev/null -w '%{http_code}' https://127.0.0.1/); [ "$c" = 200 ] && ok "HTTPS répond dans le conteneur" || ko "HTTPS : $c"
r=$(docker exec $C curl -sk -H "Origin: https://127.0.0.1" -H "Content-Type: application/json" -d '{}' https://127.0.0.1/tls/disable); echo "$r" | grep -q '"ok": *true' && ok "HTTPS désactivé" || ko "désactivation : $r"
docker exec $C sh -c 'rm -rf /opt/tracker-autovisit/data/tls /opt/tracker-autovisit/data/tls.json'
attendre 'curl -s "http://127.0.0.1:$P/tls/status" | grep -q letsencrypt'
r=$(curl -s "http://127.0.0.1:$P/tls/status"); echo "$r" | grep -q '"letsencrypt": *false' && echo "$r" | grep -q '"ct_ip": *""' && ok "Let's Encrypt masqué, adresse donnée par le navigateur" || ko "tls/status : $r"
echo "4. redémarrage, puis conteneur recréé"
docker restart $C >/dev/null; sante && docker exec $C crontab -l | grep -q json-output && ok "redémarré : sain, collecte gardée" || ko "redémarrage"
docker compose up -d --force-recreate >/dev/null 2>&1; sante && docker exec $C crontab -l | grep -q json-output && ok "recréé : sain, collecte recréée" || ko "recréation"
docker logs $C 2>&1 | grep -qi "collecte planifiee recreee" && ok "journal : « $(docker logs $C 2>&1 | grep -i 'collecte planifiee' | tail -1 | cut -c1-60)… »" || ko "journal de démarrage"
echo "5. journal du conteneur (fin)"; docker logs --tail 8 $C 2>&1 | sed 's/^/     /'
[ $F = 0 ] && echo "TOUT EST BON" || { echo "DES ÉCHECS"; exit 1; }
