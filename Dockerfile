# Malinois : image Docker
#   docker compose up -d --build
# Le moteur de visite (tracker-autovisit, de lol-powa) n'est pas redistribué ici : il est téléchargé à la
# construction, à une version précise dont l'empreinte est vérifiée, puis les correctifs de Malinois y sont
# appliqués. La construction s'arrête si l'un d'eux ne s'applique pas.
# PYTHON_IMAGE : l'image de base ; un miroir de Docker Hub si celui-ci limite les téléchargements (erreur 429),
# par exemple mirror.gcr.io/library/python:3.12-slim-bookworm
ARG PYTHON_IMAGE=python:3.12-slim-bookworm
FROM ${PYTHON_IMAGE}

ARG INSTALL_PLAYWRIGHT=0
ARG AUTOVISIT_COMMIT=2bc40ffec691b982b190ca499221502fbe12c2bc
ARG AUTOVISIT_SHA256=6556a7bc90b63e93717b6cd75397ddd50fae1b4d38617c6ead256a7381a8019f

ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    TZ=Europe/Paris \
    MAL_WEBROOT=/var/www/autovisit \
    MAL_NO_CERTBOT=1 \
    MAL_LAN_CIDR="10.0.0.0/8 172.16.0.0/12 192.168.0.0/16 127.0.0.0/8"

# nginx sert l'interface, cron lance la collecte planifiée, openssl chiffre les sauvegardes et crée les
# certificats auto-signés. Les journaux de nginx vont dans ceux du conteneur (docker logs), sans le détail
# des requêtes. cron, dans un conteneur, ne peut pas ouvrir de session d'audit (pam_loginuid) : sans cette
# ligne retirée, aucune tâche planifiée ne partirait.
RUN apt-get update \
 && apt-get install -y --no-install-recommends nginx cron openssl ca-certificates curl tzdata \
 && rm -rf /var/lib/apt/lists/* \
 && rm -f /etc/nginx/sites-enabled/default \
 && sed -i 's#^\(\s*\)access_log .*#\1access_log off;#; s#^\(\s*\)error_log .*#\1error_log stderr;#' /etc/nginx/nginx.conf \
 && sed -i '/pam_loginuid.so/s/^/#/' /etc/pam.d/cron

COPY docker/requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt && rm /tmp/requirements.txt

# Navigateur invisible (Firefox), en option : sites à captcha invisible ou construits en JavaScript
RUN if [ "$INSTALL_PLAYWRIGHT" = "1" ]; then \
      pip install --no-cache-dir "playwright>=1.47" && python -m playwright install --with-deps firefox \
      && rm -rf /var/lib/apt/lists/*; \
    fi

# La collecte planifiée appelle /usr/bin/python3 : c'est le Python de l'image (et ses modules)
RUN ln -sf /usr/local/bin/python3 /usr/bin/python3

WORKDIR /opt/tracker-autovisit
RUN curl -fsSL -o autovisit.py \
      "https://raw.githubusercontent.com/lol-powa/tracker-autovisit/${AUTOVISIT_COMMIT}/autovisit.py" \
 && echo "${AUTOVISIT_SHA256}  autovisit.py" | sha256sum -c -

COPY app/web-api.py ./web-api.py
COPY app/malinois_patch_2fa.py /tmp/malinois_patch_2fa.py
RUN python3 /tmp/malinois_patch_2fa.py /opt/tracker-autovisit/autovisit.py \
 && grep -q '_malinois_proxy_enter' autovisit.py \
 && python3 -m py_compile autovisit.py web-api.py \
 && rm -rf /tmp/malinois_patch_2fa.py __pycache__ \
 && chmod 755 autovisit.py && chmod 700 web-api.py

# L'interface : recopiée dans le volume de l'interface à chaque démarrage (vos icônes y restent)
COPY web/ /opt/malinois/web/
RUN v=$(cksum < /opt/malinois/web/login.js | cut -d' ' -f1) \
 && sed -i "s/login\.js?v=[0-9]*/login.js?v=$v/" /opt/malinois/web/index.html

COPY docker/supervisord.conf /etc/malinois/supervisord.conf
COPY docker/entrypoint.sh /usr/local/bin/malinois-entrypoint
RUN chmod 755 /usr/local/bin/malinois-entrypoint

VOLUME ["/opt/tracker-autovisit/data", "/var/www/autovisit"]
EXPOSE 80 443

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD python3 -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8099/auth/status', timeout=4)" || exit 1

ENTRYPOINT ["/usr/local/bin/malinois-entrypoint"]
CMD ["/usr/local/bin/supervisord", "-c", "/etc/malinois/supervisord.conf"]
