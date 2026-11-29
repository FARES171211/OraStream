# OraStream

Site vitrine de la communauté OraStream : un catalogue des films, séries et animés partagés sur le serveur Discord.

Site statique en HTML, CSS et JavaScript. Aucune installation ni aucun framework n'est nécessaire.

**Discord :** https://discord.gg/3UsNHp7Xn

## Fonctionnalités

- Affichage adapté aux téléphones, aux tablettes et aux ordinateurs
- Thème de couleur différent pour Films, Séries et Animés
- Recherche instantanée, sans tenir compte des accents ni des majuscules
- Raccourci clavier `Ctrl K` (`⌘ K` sur Mac) pour aller à la recherche
- Filtres par catégorie
- Fenêtre de détails pour chaque publication
- Animations réduites automatiquement si l'appareil le demande

## Structure du projet

```
OraStream/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
    └── logo.png
```

## Utilisation en local

Ouvre simplement `index.html` dans ton navigateur.

Pour tester l'affichage mobile dans Chrome : `F12`, puis l'icône d'appareil mobile en haut à gauche des outils de développement.

## Ajouter ou modifier un contenu

Les publications sont dans la liste `CONTENTS`, tout en haut de `js/app.js`. Ajoute un bloc comme celui-ci :

```js
{
  id: 15,
  title: "Titre du contenu",
  category: "film",          // "film", "serie" ou "anime"
  age: "Il y a 2 jours",
  comments: 0,
  poster: "assets/posters/titre.jpg",   // facultatif, laisse "" sans affiche
  description: "Courte description." // facultatif, laisse "" pour le texte par défaut
}
```

Les affiches se rangent dans un dossier `assets/posters/` à créer. Le format 16/9 donne le meilleur rendu sur les cartes.

Les cartes de la catégorie Animés apparaissent dès qu'un contenu avec `category: "anime"` est ajouté.

## Personnalisation

- **Couleurs :** les variables en haut de `css/style.css` (`--accent`, `--bg`, `--surface`...) et les blocs `body[data-theme="..."]` pour chaque catégorie.
- **Lien Discord :** à remplacer dans `index.html` (il apparaît plusieurs fois).
- **Logo :** remplace `assets/logo.png` en gardant le même nom.

## Mettre le site en ligne

Le site étant statique, il peut être hébergé gratuitement :

- **GitHub Pages :** envoie le dossier dans un dépôt GitHub, puis `Settings` → `Pages` et choisis la branche principale.
- **Netlify :** glisse le dossier `OraStream` sur https://app.netlify.com/drop.
- **Vercel :** importe le dépôt GitHub depuis https://vercel.com.

## Limites actuelles

- Le catalogue est statique : les nouveaux messages Discord ne sont pas récupérés automatiquement, il faut ajouter les contenus à la main dans `js/app.js`.
- Le site présente les publications de la communauté, il ne diffuse aucun film ni aucune série.
