# Portfolio V2 — Elarrie Alane MAWAGHAN

Portfolio d’Elarrie Alane Mawaghan en BTS SIO option SISR, publié sur [GitHub Pages](https://mawaghanelarrie-max.github.io/Portfolio-V2/).

## Installation

```bash
npm ci
npm run dev
```

Puis ouvrir l'URL locale affichée par Vite.

## Pages incluses

- Accueil
- Profil
- Compétences illustrées par les fiches de projets
- Dossier E5 et fiches de réalisation imprimables
- Veille technologique
- Contact

## Remplacer un compte rendu E5

Chaque fiche ouvre son propre fichier du dossier [public/comptes-rendus](public/comptes-rendus). La fiche « TP Infrastructure » utilise la version illustrée du rapport transmis en deux éditions. Pour mettre un document à jour, remplacer sa copie publique anonymisée en gardant le même nom de fichier, puis valider sur `main`. Les boutons de la liste et de la fiche ouvriront la nouvelle édition.

| Fiche | Nom du fichier |
| --- | --- |
| Infrastructure réseau Cisco | `infrastructure-reseau.pdf` |
| Infrastructure Proxmox | `infrastructure-proxmox.pdf` |
| Serveur NAS | `serveur-nas.pdf` |
| Contrôleur de domaine | `ad-dc.pdf` |
| Services Windows Server 2022 | `windows-server-2022.pdf` |
| Mode opératoire du suivi des factures | `mode-operatoire.pdf` |

## Veille

Thème :
**Vers des réseaux autonomes : quel avenir pour l’administration réseau ?**

Axes :
- IA appliquée aux réseaux
- Automatisation de l’administration réseau
- SDN et virtualisation
- Cloud, 5G et 6G
- Zero Trust et cybersécurité
- Impact sur le métier d’administrateur systèmes et réseaux

### Collecte automatique

GitHub Actions interroge chaque jour à **05 h 23 UTC** les flux RSS francophones de Cisco France, Cloudflare, OVHcloud, du CERT-FR et de l’Arcep. Le programme sélectionne les sujets SISR dans le titre et le descriptif, rapproche les articles par URL et retient jusqu’à cinq publications par source sur les 180 derniers jours. Chaque notice résume l’événement. Une seconde phrase présente une réponse documentée par la source ou une action SISR explicitement proposée par le portfolio.

Le collecteur recherche les mesures décrites dans les textes syndiqués et lit, si nécessaire, la rubrique « Solutions » des avis structurés du CERT-FR. Il vérifie la cohérence des seuils de version entre produits avant d’en annoncer un. Les synthèses relues des articles de la première édition figurent dans `scripts/notices_revues.json`, associées à leur URL et à l’empreinte du titre et du chapeau. La mise à jour automatique reprend si le flux modifie ces éléments. Une ancienne notice conservée reçoit aussi une action lorsque sa source la retire du flux.

Le workflow `Deploy Portfolio V2` récupère le dernier `actualites.json` publié à la racine du site, le fusionne avec les nouveautés, construit le portfolio et le republie sur GitHub Pages. Au premier déploiement, il part de `src/data/actualites.json`. Une panne de flux conserve ses articles et met à jour son état. Si aucun flux ne répond, la date de dernière collecte réussie reste inchangée. Si une panne empêche de relire l’historique publié ou de construire le site, la version en ligne reste disponible.

Après publication, tout ajout, retrait ou changement du contenu des articles donne lieu à un commit de `src/data/actualites.json` sur `main`. Les horaires de contrôle et les états des flux restent visibles sur le site à chaque exécution. Le job d’archivage utilise le jeton du dépôt et effectue un push ordinaire depuis la révision publiée. Si la branche a avancé ou que ses protections refusent le push, GitHub Actions affiche un avertissement et réessaie à la prochaine collecte. Les pushs réalisés avec ce jeton ne redéclenchent pas le workflow. [Fonctionnement du GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token)

La planification s'applique à `main` avec GitHub Actions comme source de publication Pages. Le workflow peut aussi être lancé depuis **Actions → Deploy Portfolio V2 → Run workflow**. L’historique Git garde ainsi une trace de l’activité éditoriale réelle. GitHub désactive les planifications des dépôts publics après 60 jours sans activité dans le dépôt. On peut les réactiver depuis le même écran. [Documentation GitHub](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows)

Pour actualiser l’édition locale, exécuter `python scripts/collect_veille.py` (Python 3.9 ou ultérieur), puis `npm run build`. Les sources et les critères de sélection se trouvent dans le script.

<details>
<summary>Crédits du visuel d’accueil</summary>

[L’illustration de la baie réseau](src/assets/baie-reseau.webp) a été créée avec l’outil intégré ImageGen. Le brief demandait une photographie éditoriale en plan rapproché de commutateurs et de câbles de brassage rouge sombre, avec des témoins bleu clair, une zone d’ombre à gauche et aucun texte ni logo. Les schémas des fiches E5 sont reconstitués à partir des comptes rendus de formation.

</details>
