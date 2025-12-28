# 🚂 Guide de déploiement sur Railway

Ce guide vous explique comment déployer votre application Fastify sur Railway étape par étape.

## 📋 Prérequis

- Un compte GitHub (gratuit)
- Un compte Railway (gratuit - https://railway.app)

---

## 🚀 Étape 1 : Préparer votre projet Git

### 1.1 Initialiser Git (si ce n'est pas déjà fait)

```bash
git init
```

### 1.2 Ajouter tous les fichiers

```bash
git add .
```

### 1.3 Créer votre premier commit

```bash
git commit -m "Initial commit - Application Fastify prête pour Railway"
```

---

## 📦 Étape 2 : Créer un dépôt GitHub

### 2.1 Créer un nouveau dépôt sur GitHub

1. Allez sur https://github.com/new
2. Donnez un nom à votre dépôt (ex: `fastify-noms-app`)
3. Choisissez **Public** ou **Private**
4. **NE COCHEZ PAS** "Initialize this repository with a README"
5. Cliquez sur **Create repository**

### 2.2 Connecter votre projet local à GitHub

GitHub vous donnera des commandes. Utilisez celles-ci :

```bash
# Remplacez VOTRE_USERNAME et VOTRE_REPO par vos valeurs
git remote add origin https://github.com/VOTRE_USERNAME/VOTRE_REPO.git
git branch -M main
git push -u origin main
```

---

## 🚂 Étape 3 : Créer un compte Railway

### 3.1 S'inscrire sur Railway

1. Allez sur https://railway.app
2. Cliquez sur **Login** ou **Get Started**
3. Choisissez **Login with GitHub**
4. Autorisez Railway à accéder à votre compte GitHub

---

## 🎯 Étape 4 : Déployer votre projet

### 4.1 Créer un nouveau projet

1. Dans Railway, cliquez sur **New Project**
2. Sélectionnez **Deploy from GitHub repo**
3. Choisissez votre dépôt dans la liste
4. Railway va automatiquement détecter que c'est un projet Node.js

### 4.2 Configuration automatique

Railway va automatiquement :
- ✅ Détecter Node.js
- ✅ Exécuter `npm install`
- ✅ Lancer `npm start`
- ✅ Assigner un port automatiquement (via `process.env.PORT`)

### 4.3 Vérifier le déploiement

1. Railway va commencer à déployer votre application
2. Vous verrez les logs en temps réel
3. Attendez que le déploiement soit terminé (✅ Deploy successful)

---

## 🌐 Étape 5 : Obtenir votre URL publique

### 5.1 Générer un domaine

1. Cliquez sur votre service dans Railway
2. Allez dans l'onglet **Settings**
3. Dans la section **Networking**, cliquez sur **Generate Domain**
4. Railway vous donnera une URL comme : `votre-app.up.railway.app`

### 5.2 Tester votre application

1. Ouvrez l'URL dans votre navigateur
2. Votre application devrait être accessible !

---

## 🔧 Étape 6 : Variables d'environnement (optionnel)

Si vous avez besoin de variables d'environnement :

1. Dans Railway, allez dans **Settings**
2. Section **Variables**
3. Ajoutez vos variables (ex: `NODE_ENV=production`)
4. Railway redéploiera automatiquement

---

## 📊 Étape 7 : Surveiller votre application

### 7.1 Voir les logs

1. Dans Railway, cliquez sur votre service
2. Onglet **Deployments** pour voir l'historique
3. Cliquez sur un déploiement pour voir les logs

### 7.2 Métriques

Railway affiche automatiquement :
- Utilisation CPU
- Utilisation mémoire
- Requêtes réseau

---

## 🔄 Mises à jour automatiques

Une fois configuré, Railway déploiera automatiquement :
- ✅ À chaque push sur la branche `main`
- ✅ À chaque merge de pull request

Vous n'avez qu'à faire :
```bash
git add .
git commit -m "Votre message"
git push
```

Et Railway déploiera automatiquement ! 🎉

---

## 💰 Plan gratuit Railway

Le plan gratuit inclut :
- ✅ $5 de crédit gratuit par mois
- ✅ Déploiements illimités
- ✅ Domaine Railway gratuit
- ✅ HTTPS automatique
- ✅ Logs en temps réel

---

## 🐛 Dépannage

### Problème : L'application ne démarre pas

1. Vérifiez les logs dans Railway
2. Assurez-vous que `package.json` a bien le script `start`
3. Vérifiez que le port utilise `process.env.PORT`

### Problème : Erreur 404

1. Vérifiez que votre route `/` fonctionne
2. Vérifiez les chemins des fichiers statiques

### Problème : Variables d'environnement

1. Vérifiez que vous utilisez `process.env.NOM_VARIABLE`
2. Ajoutez les variables dans Railway Settings > Variables

---

## ✅ Checklist de déploiement

- [ ] Projet Git initialisé
- [ ] Dépôt GitHub créé et connecté
- [ ] Compte Railway créé
- [ ] Projet déployé sur Railway
- [ ] Domaine généré
- [ ] Application accessible publiquement
- [ ] Test du formulaire fonctionnel

---

## 🎉 Félicitations !

Votre application est maintenant en ligne sur Railway ! 🚀

Pour toute question, consultez la documentation Railway : https://docs.railway.app

