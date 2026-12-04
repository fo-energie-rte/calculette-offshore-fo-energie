# Hébergement autonome des outils FO Énergie RTE

Les pages publiques sont hébergées directement par Cloudflare Workers, sans requête vers GitHub à l’ouverture. Le dépôt GitHub conserve uniquement les sources. Leur passage éventuel en privé ne bloque pas les nouvelles adresses .fr.

## Adresses publiques

- https://outils.fo-energie-rte.fr/frais-deplacement-fo-rte/
- https://outils.fo-energie-rte.fr/grille-salaires-fo-rte/

## Déploiement

Compte Cloudflare : RTE FO OUEST. Worker : outils-fo-rte. Domaine personnalisé : outils.fo-energie-rte.fr. Cloudflare gère le DNS et le certificat HTTPS. Les URL workers.dev et les prévisualisations de ce Worker sont désactivées.

Le Worker est chargé via l’API Upload Worker avec les modules suivants :

| Module | Source dans ce dépôt | Type multipart |
| --- | --- | --- |
| worker.js | cloudflare-links/outils-fo-rte.js | application/javascript+module |
| frais.html | frais-deplacement-fo-rte/index.html | text/plain |
| salaires.html | grille-salaires-fo-rte/index.html | text/plain |

Métadonnées : main_module worker.js, compatibility_date 2026-12-04, aucun binding. Observabilité et traces activées à 10 %, paramètres de requête masqués dans les journaux.

Après une modification HTML, republier les trois modules via Cloudflare. Aucun jeton ni secret n’est nécessaire dans le code servi aux visiteurs.

## Anciennes adresses

Les Workers frais-deplacement-fo-rte et grille-salaires-fo-rte, dans le compte au sous-domaine rte-fo-ouest, redirigent vers les adresses .fr. Leur code se trouve dans ce dossier.

GitHub Pages n’est plus associé au domaine .fr. Les anciennes URL github.io continuent de fonctionner tant que GitHub Pages reste actif. Passer ce dépôt en privé peut désactiver GitHub Pages selon le forfait ; le dépôt contient aussi l’ancienne calculette offshore à sa racine. Cela ne concerne pas les deux nouvelles pages .fr, qui sont autonomes sur Cloudflare.
