## GreenThumb - Frontend
Application web frontend du projet GreenThumb, une plateforme sociale de gestion de plantes.

## Description
Cette application React communique avec l'API REST GreenThumb pour afficher les données des plantes, gérer les utilisateurs et permettre les interactions sociales autour du jardinage. Elle offre une interface moderne et réactive pour gérer sa collection de plantes et échanger avec la communauté.

## Architecture
- React
- Vite
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Axios (requêtes HTTP)
- shadcn/ui (composants UI)
- WebSocket/STOMP (notifications temps réel)

## Prérequis
- Node.js
- npm ou yarn
- Backend GreenThumb en cours d'exécution

## Installation et Exécution

1. Cloner le repository
```bash
git clone https://github.com/ton-username/greenthumb-front.git
cd greenthumb-front
```

2. Installer les dépendances
```bash
npm install
```

3. Configurer les variables d'environnement
Créer un fichier `.env` à la racine du projet :
```env
VITE_API_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/ws
```

4. Lancer l'application
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Commandes disponibles
- `npm run dev` - Lance le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm run preview` - Prévisualise le build de production
- `npm run lint` - Vérifie le code avec ESLint

## Fonctionnalités principales
- 🌱 Gestion de collection de plantes personnelles
- 🔍 Recherche de plantes via API externe
- 💬 Chat en temps réel avec WebSocket
- 🔔 Système de notifications
- 👥 Profils utilisateurs et interactions sociales
- 📱 Interface responsive (PWA ready)
- 🎨 Design moderne avec Tailwind CSS et shadcn/ui

## Connexion avec le Backend
L'application se connecte au backend GreenThumb via :
- **API REST** : Pour les opérations CRUD (axios)
- **WebSocket** : Pour les notifications et le chat en temps réel (STOMP)

Assurez-vous que le backend est lancé sur le port configuré dans `.env` avant de démarrer le frontend.

---

## 📄 Licence
Ce projet est réalisé dans le cadre d'un **travail pratique de développement web** à HELMo.
