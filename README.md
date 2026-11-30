<p align="center">
  <img src="web/malinois-logo.png" alt="Malinois" width="120">
</p>

<h1 align="center">Malinois</h1>

<p align="center">
  Un tableau de bord auto-hébergé, en Docker, pour garder vos comptes de trackers privés en vie<br>
  et suivre leurs statistiques au même endroit.
</p>

<p align="center">
  <a href="https://github.com/TheWorms/malinois/actions/workflows/construction.yml"><img src="https://github.com/TheWorms/malinois/actions/workflows/construction.yml/badge.svg" alt="Construction"></a>
</p>

<p align="center">
  <a href="../../wiki">Documentation (wiki)</a> ·
  <a href="../../wiki/Installation">Installation</a> ·
  <a href="../../wiki/FAQ">FAQ</a>
</p>

![Accueil de Malinois](docs/captures/accueil.png)

## Ce que fait Malinois

Beaucoup de trackers privés suppriment les comptes inactifs. Malinois se connecte à vos comptes à
intervalle régulier, comme vous le feriez, relève vos statistiques et vous prévient quand quelque chose
change.

- **Visites automatiques** : identifiant et mot de passe, cookies de session ou clé privée ; code 2FA
  généré à chaque visite ; passage de Cloudflare (empreinte de navigateur, navigateur invisible, solveur
  Byparr ou FlareSolverr). Une seule connexion par visite, jamais de nouvel essai en boucle.
- **Statistiques** : upload, download, ratio, bonus, torrents en seed, grade, freeleech, invitations,
  messages… Une quarantaine de trackers sont préréglés ; pour les autres, on clique simplement sur les
  valeurs de la page.
- **Tableau de bord** : accueil, tableau des sites, calendrier des collectes, courbes d'évolution, pages
  personnalisées ; blocs à déplacer et à redimensionner ; thème clair ou sombre.
- **Notifications** : cloche, navigateur, e-mail, Telegram, webhook (ntfy, Discord…) pour une visite en
  échec, un site injoignable, un ratio trop bas, un freeleech, des invitations ouvertes, un changement de grade…
- **Intégrations** : Radarr, Sonarr, Lidarr, Readarr, Whisparr, Prowlarr, Bazarr ; clients torrent
  rTorrent / ruTorrent et qBittorrent.
- **Proxys et VPN** : un proxy (HTTP, HTTPS, SOCKS5) ou un VPN gluetun par site. Un site rattaché à un
  proxy n'est jamais visité en direct.
- **Sécurité** : mot de passe, double authentification, HTTPS, sauvegarde chiffrée. Les mots de passe,
  clés et cookies restent sur le serveur.

| Sites | Calendrier |
|---|---|
| ![Tableau des sites](docs/captures/sites-tableau.png) | ![Calendrier des collectes](docs/captures/calendrier.png) |
| **Statistiques** | **Configuration** |
| ![Statistiques](docs/captures/statistiques.png) | ![Configuration](docs/captures/configuration.png) |
| **Ajouter un site** | **Choisir les statistiques** |
| ![Assistant d'ajout](docs/captures/assistant-ajout.png) | ![Sélecteur de statistiques](docs/captures/selecteur.png) |

## Démarrer

Il faut Docker et Docker Compose.

```bash
git clone https://github.com/TheWorms/malinois.git
cd malinois
docker compose up -d --build
```

Ouvrez `http://<votre-machine>:8080`, définissez un mot de passe (Configuration › Sécurité) et ajoutez
votre premier site.

| Réglage | Où | Par défaut |
|---|---|---|
| Port du tableau de bord | `ports` dans `docker-compose.yml` | `8080` |
| Fuseau horaire des collectes | `TZ` | `Europe/Paris` |
| Réseaux autorisés à ouvrir le tableau de bord | `MAL_LAN_CIDR` | les réseaux privés |
| Solveur Cloudflare (Byparr) | `docker compose --profile solveur up -d` | non |
| Navigateur invisible (Firefox) | argument de build `INSTALL_PLAYWRIGHT=1` | non |

Le détail, les mises à jour et le dépannage : [Installation](../../wiki/Installation).

## Comment ça marche

Malinois est une surcouche de [tracker-autovisit](https://github.com/lol-powa/tracker-autovisit), le
moteur qui visite les trackers. L'image le télécharge à la construction, à une version précise dont
l'empreinte est vérifiée, puis y applique les correctifs de Malinois (2FA, proxys par site, inspection
des pages, sessions expirées). Dans le conteneur, nginx sert l'interface, un service Python gère la
configuration et lance les visites, et cron déclenche la collecte planifiée.

Le détail : [Fonctionnement](../../wiki/Fonctionnement).

## Documentation

| Page | Contenu |
|---|---|
| [Installation](../../wiki/Installation) | Docker Compose, réglages, mise à jour, dépannage |
| [Premiers pas](../../wiki/Premiers-pas) | premier lancement, mot de passe, tour de l'interface |
| [Ajouter un site](../../wiki/Ajouter-un-site) | l'assistant, identifiants ou cookies, 2FA, le test |
| [Connexion d'un site](../../wiki/Connexion-d-un-site) | modifier la connexion, réglages avancés, Cloudflare |
| [Statistiques d'un site](../../wiki/Statistiques-d-un-site) | sélecteur, inspecteur, trackers préréglés |
| [Tableau de bord](../../wiki/Tableau-de-bord) | accueil, sites, calendrier, statistiques, pages, disposition |
| [Collecte](../../wiki/Collecte) | planification, collecte immédiate, journal |
| [Notifications](../../wiki/Notifications) | événements, canaux, cloche, navigateur |
| [Intégrations](../../wiki/Integrations) | outils *arr et clients torrent |
| [Proxys et VPN](../../wiki/Proxys-et-VPN) | un proxy ou un VPN gluetun par site |
| [Sécurité et sauvegarde](../../wiki/Securite-et-sauvegarde) | mot de passe, 2FA, HTTPS, sauvegarde |
| [Fonctionnement](../../wiki/Fonctionnement) | architecture, données, principes de sécurité |
| [FAQ](../../wiki/FAQ) | questions fréquentes et dépannage |

## Avertissement

Malinois se connecte à vos propres comptes, avec vos identifiants, au rythme que vous choisissez.
Respectez les règles de chaque tracker : certains interdisent l'automatisation ou fixent une fréquence
de connexion. L'outil ne fait rien d'autre que ce que vous feriez à la main.

## Crédits

- [tracker-autovisit](https://github.com/lol-powa/tracker-autovisit) de lol-powa : le moteur de visite,
  téléchargé à la construction de l'image (il n'est pas redistribué ici). Voir [NOTICE](NOTICE.md).
- Polices Inter et Space Grotesk, sous licence SIL Open Font License.

## Licence

[MIT](LICENSE) © TheWorms
