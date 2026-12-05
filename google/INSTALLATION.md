# Brancher le site sur une feuille Google (10 minutes, une seule fois)

## 1. Créer la feuille et le script

1. Sur [sheets.google.com](https://sheets.google.com), crée une feuille vide nommée par exemple **Révisions Ilyan**.
2. Dans la feuille, ouvre le menu **Extensions > Apps Script**.
3. Efface le contenu de `Code.gs`, puis colles-y tout le fichier [`Code.gs`](Code.gs) de ce dossier.
4. À la ligne `var CODE_SECRET = "CHANGE-MOI";`, remplace `CHANGE-MOI` par un code de ton choix
   (par exemple `ilyan-revise-2026`). Garde-le : il servira sur chaque appareil.
5. Enregistre (icône disquette).

## 2. Publier le script

1. En haut à droite, clique sur **Déployer > Nouveau déploiement**.
2. Roue dentée à côté de « Sélectionner le type » : choisis **Application Web**.
3. Réglages :
   - **Exécuter en tant que** : *Moi*
   - **Qui a accès** : *Tout le monde*
4. Clique sur **Déployer** et autorise l'accès à ton compte Google quand il le demande
   (écran « Google n'a pas validé cette application » : *Paramètres avancés > Accéder à …*).
5. Copie l'**URL de l'application Web**. Elle finit par `/exec`.

> « Tout le monde » veut dire que l'adresse répond sans connexion Google. Les données restent
> protégées par le code secret : sans lui, le script refuse de lire ou d'écrire.

## 3. Mettre l'adresse dans le site

Dans [`config.js`](../config.js), colle l'adresse entre les guillemets :

```js
window.CENTRE_CONFIG = {
  scriptUrl: "https://script.google.com/macros/s/XXXXXXXX/exec"
};
```

Puis envoie la modification sur GitHub (voir le README).

## 4. Activer la synchro sur chaque appareil d'Ilyan

Sur la page d'accueil du site, touche le bouton en haut à droite (**Non synchronisé**),
saisis le code secret, puis **Enregistrer et synchroniser**. Le bouton passe au vert :
**Enregistré dans Google**.

La première fois, ce que l'appareil avait déjà enregistré part dans la feuille.

## Ce que tu verras dans la feuille

- Onglet **Données** : une ligne par élément enregistré (progression d'une matière, cartes,
  quiz…), avec la matière et la date de la dernière modification.
- Onglet **Journal** : une ligne à chaque enregistrement, avec la page d'où il vient.
  Pratique pour voir quand Ilyan a travaillé.

## Si tu modifies le script plus tard

**Déployer > Gérer les déploiements > crayon > Version : Nouvelle version > Déployer.**
L'adresse `/exec` reste la même, rien à changer dans le site.
