# Hello Node!

Une application Node.js simple construite avec **Fastify**, inspirée de Glitch.

## 🚀 Démarrage rapide

1. Installer les dépendances :
```bash
npm install
```

2. Démarrer le serveur :
```bash
npm start
```

3. Ouvrir votre navigateur à l'adresse : `http://localhost:3000`

## 📁 Structure du projet

- `server.js` - Le serveur Fastify principal
- `views/index.html` - La page d'accueil
- `public/style.css` - Les styles CSS
- `public/script.js` - Le JavaScript côté client
- `package.json` - Les dépendances et scripts npm

## 🛠️ Personnalisation

- Modifiez `views/index.html` pour changer le contenu de la page
- Modifiez `public/style.css` pour changer l'apparence
- Modifiez `public/script.js` pour modifier le comportement JavaScript
- Modifiez `server.js` pour ajouter de nouvelles routes

## 🚂 Déploiement sur Railway

Pour déployer cette application sur Railway, suivez le guide détaillé dans **[RAILWAY_GUIDE.md](./RAILWAY_GUIDE.md)**

## 📝 Notes

- Cette application écoute sur le port défini par la variable d'environnement `PORT` ou sur le port 3000 par défaut
- Le serveur utilise Fastify pour de meilleures performances
- Les noms sont stockés en mémoire (redémarrage = perte des données)

