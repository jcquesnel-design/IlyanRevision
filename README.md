# Centre de révision d'Ilyan

Site statique (GitHub Pages) qui regroupe les pages de révision d'Ilyan :
hématologie, BC2 (hémopathies, hémostase, mycologie, LCS, lipides), AMP & Qualité, chimie des ions, biothèques, équations différentielles, anglais.

- `index.html` : page d'accueil, une tuile par matière.
- `<matière>/index.html` : chaque page de révision, telle qu'exportée de Claude.
- `bc2/` : page écrite pour le site, ses données sont dans `fiches.js`, `questions.js`, `cas.js` ; les images et leurs crédits dans `bc2/img/`.
- `sync.js` + `config.js` : synchronisation de la progression avec une feuille Google.
- `google/` : le script à coller dans la feuille et le guide [INSTALLATION.md](google/INSTALLATION.md).

## Comment marche l'enregistrement

Chaque page garde la progression dans le navigateur (clés `ilyan-…`).
`sync.js` envoie chaque modification à la feuille Google et, à l'ouverture d'une page,
récupère ce qui est plus récent dans la feuille (travail fait sur un autre appareil).
Sans adresse ou sans code, tout marche comme avant, sur l'appareil seul.

## Mettre en ligne

1. Envoyer ce dossier sur le dépôt GitHub :
   ```bash
   git push -u origin main
   ```
2. Sur GitHub : **Settings > Pages > Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Le site est en ligne au bout d'une minute environ, à l'adresse
   `https://jcquesnel-design.github.io/IlyanRevision/`.

## Ajouter une matière

1. Créer un dossier (ex. `physio/`) avec la page `index.html`.
2. Dans sa balise `<head>`, ajouter :
   `<script src="../config.js"></script><script src="../sync.js"></script>`
3. Ajouter une tuile dans la liste `MATIERES` de `index.html`.
   Les clés enregistrées par la page doivent commencer par `ilyan-` pour être synchronisées.
