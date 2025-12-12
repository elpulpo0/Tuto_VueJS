# Présentation et Exercice Vue.js

Ce dépôt contient un projet de base pour une présentation sur Vue.js et un exercice ludique pour comprendre ses avantages, notamment la réactivité et la gestion d'état avec **Pinia**. Le but est de créer un "Jeu de Réaction" où un bouton apparaît à des positions aléatoires, et vous devez cliquer dessus le plus vite possible pour mesurer votre temps de réaction. Un store Pinia est utilisé pour gérer les tentatives et le meilleur temps de réaction.

## Prérequis
- **Node.js** : Installez Node.js (version 16 ou supérieure) depuis [nodejs.org](https://nodejs.org).
- **VS Code** : Recommandé comme éditeur de code.
- **Git** : Pour cloner le dépôt.

## Instructions pour Cloner et Lancer le Projet
1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/elpulpo0/Tuto_VueJS.git
   cd Tuto_VueJS
   ```
2. **Installer les dépendances** :
   ```bash
   npm install
   ```
3. **Lancer le projet** :
   ```bash
   npm run dev
   ```
   Ouvrez http://localhost:5173 (ou le port indiqué) dans votre navigateur.

## Structure du Projet
- `src/App.vue` : Composant principal qui affiche les tentatives, le meilleur temps, et inclut le composant `JeuReaction`.
- `src/components/JeuReaction.vue` : Composant pour l'exercice du jeu de réaction.
- `src/stores/reactionGame.js` : Store Pinia pour gérer le tentatives et le meilleur temps.
- `src/main.js` : Point d'entrée de l'application Vue, avec initialisation de Pinia.
- `public/index.html` : Fichier HTML de base.
- `vite.config.js` : Configuration pour Vite.

## Exercice : Jeu de Réaction avec Pinia

### Objectif
Un jeu où un bouton apparaît à des positions aléatoires après un délai aléatoire. Cliquez dessus pour mesurer votre temps de réaction. Les tentatives et le meilleur temps sont affichés.
Le but de cet exercice est d'améliorer ce jeu et ajoutant des options.

### Étapes
1. Testez le jeu en lançant le projet.
2. Ouvrez `src/components/JeuReaction.vue` dans VS Code.
3. **Défi** : Personnalisez le jeu en modifiant le store (`src/stores/reactionGame.js`) ou le composant (`src/components/JeuReaction.vue`). Par exemple :
   - Ajoutez une réinitialisation des tentatives via un bouton.
   - Changez la couleur du bouton en fonction des tentatives.
   - Affichez un message spécial si le meilleur temps est inférieur à 450 ms.

## Pourquoi Pinia ?
- **Gestion d'état centralisée** : Le store permet de stocker des données comme les tentatives et le meilleur temps, accessibles depuis n'importe quel composant.
- **Réactivité** : Les données du store sont réactives, donc l'UI se met à jour automatiquement quand elles changent.
- **Simplicité** : Pinia est intuitif et s'intègre parfaitement avec Vue 3.

## Perdu ?
Toutes les solutions, étapes et explications se trouvent dans le fichier solutions.md

## Ressources
- [Documentation officielle Vue.js](https://vuejs.org)
- [Documentation Pinia](https://pinia.vuejs.org)
- [Guide Vite](https://vitejs.dev)
- Questions ? Contactez-moi ou ouvrez une issue dans ce dépôt.

Amusez-vous bien !