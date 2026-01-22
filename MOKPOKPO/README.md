# Portail Universitaire

Ce dépôt contient une application React simple.

Installation et exécution:

1. Installer les dépendances:

   npm install

2. Démarrer l'application en mode développement:

   npm start

Notes:
- Le code source est dans `src/`.
- Le point d'entrée est `src/index.jsx` et la page HTML est `public/index.html`.
- Tailwind CSS est installé et intégré. Pour des raisons de compatibilité avec l'environnement Create React App, un fichier CSS compilé est généré (`src/tw.css`) et importé depuis `src/index.css`.

Usage rapide:

1. Générer le CSS Tailwind (manuellement):

   npm run tw:build

   Ou en mode veille (pour développement) :

   npm run tw:watch

2. Démarrer le serveur de développement:

   npm start

3. Utiliser les classes Tailwind directement dans les composants JSX (ex: `className="bg-indigo-600 text-white p-4"`).

Personnalisation & Notes:

- Modifiez `tailwind.config.js` pour étendre le thème ou ajouter des plugins.
- `postcss.config.js` a été ajouté mais, à cause d'une incompatibilité entre versions majeures, la compilation Tailwind se fait via le CLI pour générer `src/tw.css` (importé par `src/index.css`).
- Si tu veux que j'essaie de réintégrer Tailwind comme plugin PostCSS (sans génération manuelle), je peux continuer à investiguer.
