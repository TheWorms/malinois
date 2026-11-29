#!/bin/sh
# Malinois : préparation du conteneur à chaque démarrage, puis supervisord (nginx, cron, service web)
set -eu
BASE=/opt/tracker-autovisit
DATA="$BASE/data"
WEB="${MAL_WEBROOT:-/var/www/autovisit}"
API="$BASE/web-api.py"

# Fuseau horaire : cron et les journaux suivent TZ
if [ -n "${TZ:-}" ] && [ -f "/usr/share/zoneinfo/$TZ" ]; then
  ln -sf "/usr/share/zoneinfo/$TZ" /etc/localtime
  echo "$TZ" > /etc/timezone
fi

# Données : un volume neuf est préparé ; les secrets n'y sont lisibles que par root
mkdir -p "$DATA/logs" "$DATA/sites.d" "$DATA/cookies" "$DATA/.sitebak"
chmod 700 "$DATA"
# Le moteur exige un fichier de configuration ; les notifications sont gérées par Malinois
if [ ! -f "$DATA/config.json" ]; then
  printf '%s\n' '{"mail": {"enabled": false}, "ntfy": {"enabled": false}}' > "$DATA/config.json"
  chmod 600 "$DATA/config.json"
fi

# Interface : celle de l'image remplace la précédente ; icônes des sites et logo restent
mkdir -p "$WEB/icones" "$WEB/.logos"
cp -R /opt/malinois/web/. "$WEB/"
chmod -R a+rX "$WEB"

# nginx : configuration écrite d'après les réglages (HTTP, ou HTTPS si activé). Si nginx la refuse (certificat
# illisible…), on repart en HTTP pour que le tableau de bord reste joignable.
python3 "$API" --write-nginx
ln -sf /etc/nginx/sites-available/autovisit /etc/nginx/sites-enabled/autovisit
if ! nginx -t >/dev/null 2>&1; then
  echo "malinois : la configuration HTTPS est refusée par nginx, démarrage en HTTP" >&2
  nginx -t 2>&1 | tail -n 3 >&2 || true
  python3 "$API" --write-nginx --http
  nginx -t
fi

# Collecte planifiée : le crontab n'est pas dans un volume, il est recréé d'après vos réglages
python3 "$API" --restore-cron || echo "malinois : collecte planifiée non recréée" >&2

exec "$@"
