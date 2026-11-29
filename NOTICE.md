# Notice

## tracker-autovisit

Malinois est une surcouche de [tracker-autovisit](https://github.com/lol-powa/tracker-autovisit), de
lol-powa. Ce dépôt ne contient **pas** son code : l'image Docker télécharge `autovisit.py` à la
construction, au commit `2bc40ffec691b982b190ca499221502fbe12c2bc`, en vérifie l'empreinte SHA-256, puis
y applique les correctifs de `app/malinois_patch_2fa.py`. Les droits sur tracker-autovisit restent à son
auteur ; la licence MIT de ce dépôt ne couvre que le code de Malinois.

## Polices

- **Inter** : Copyright The Inter Project Authors, sous licence SIL Open Font License 1.1
  (`web/fonts/LICENCE-Inter-OFL.txt`).
- **Space Grotesk** : Copyright The Space Grotesk Project Authors, sous licence SIL Open Font License 1.1
  (`web/fonts/LICENCE-SpaceGrotesk-OFL.txt`).

## Images tierces, facultatives

Le solveur Cloudflare ([Byparr](https://github.com/ThePhaseless/Byparr) ou
[FlareSolverr](https://github.com/FlareSolverr/FlareSolverr)) et le VPN
([gluetun](https://github.com/qdm12/gluetun)) sont des projets distincts, sous leur propre licence. Ils
ne sont pas inclus : `docker-compose.yml` ou l'interface indiquent seulement comment les lancer.

## Noms des trackers

Les noms des trackers préréglés appartiennent à leurs propriétaires. Malinois n'est affilié à aucun
d'eux.
