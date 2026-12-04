# Adresses publiques des outils FO Énergie RTE

Les fichiers HTML restent dans ce dépôt. Les deux Workers diffusent ces pages à des adresses indépendantes du nom du dépôt, sans rediriger le navigateur.

- Frais : https://frais-deplacement-fo-rte.rte-fo-ouest.workers.dev/
- Salaires : https://grille-salaires-fo-rte.rte-fo-ouest.workers.dev/

Compte Cloudflare : Rte.fo.ouest@gmail.com's Account (sous-domaine rte-fo-ouest).

Les noms des Workers correspondent aux noms des fichiers JavaScript. Déploiement ESM via l’API Cloudflare : main_module worker.js, compatibility_date 2026-12-04, aucun binding. Routes workers.dev activées ; URL de prévisualisation désactivées. Observabilité et traces activées à 10 %, paramètres de requête masqués dans les journaux.

Une modification des pages HTML est reprise automatiquement après la publication GitHub Pages et l’expiration du cache navigateur (5 minutes). Conserver les pages HTML sources aux chemins frais-deplacement-fo-rte/index.html et grille-salaires-fo-rte/index.html. Les anciens liens GitHub Pages restent accessibles.
