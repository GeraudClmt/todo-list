# Todo List

Une application de gestion de liste de tâches, construite avec React, TypeScript et Vite.

## 🎯 Fonctionnalités

- ✅ **Ajouter des tâches** - Créez facilement de nouvelles tâches
- 🔄 **Marquer comme complétées** - Changez l'état des tâches entre "En cours" et "Terminée"
- ❌ **Supprimer des tâches** - Supprimez les tâches dont vous n'avez plus besoin
- 💾 **Sauvegarde persistante** - Vos tâches sont automatiquement sauvegardées dans le localStorage
- 🎨 **Interface élégante** - Construite avec Tailwind CSS et DaisyUI

## 🛠️ Technologies utilisées

- **React** 19.2.0
- **TypeScript** 5.9.3
- **Vite** 7.2.4
- **React Router** 7.11.0 
- **Tailwind CSS** 4.1.18 
- **DaisyUI** 5.5.14

## 📦 Installation

### Prérequis
- Node.js (v24)
- npm ou yarn

### Étapes

1. Clonez le dépôt
```bash
git clone git@github.com:GeraudClmt/todo-list.git
```

2. Entrez dans le projet
```bash
cd todo-list
```
s
3. Installez les dépendances :
```bash
npm install
```

## 🚀 Utilisation

### Mode développement
Pour lancer le serveur de développement :
```bash
npm run dev
```

Le serveur sera accessible à `http://localhost:5173`

## 📁 Structure du projet

```
src/
├── components/
│   └── task.tsx              # Composant affichant une tâche individuelle
├── pages/
│   ├── home/
│   │   └── index.tsx         # Page principale avec la liste des tâches
│   └── contact/
│       └── index.tsx         # Page de contact
├── typescript/
│   └── TodoType.ts           # Définitions TypeScript pour les tâches
├── index.css                 # Styles globaux
└── main.tsx                  # Point d'entrée principal
```

## 🎮 Comment utiliser l'application

1. **Ajouter une tâche** :
   - Entrez le titre de la tâche dans le champ de saisie
   - Cliquez sur "Ajouter" pour l'ajouter à votre liste
   - Si le champ est vide, un message d'erreur s'affichera

2. **Marquer une tâche comme terminée** :
   - Cliquez sur le bouton "Changer d'état" pour basculer le statut de la tâche

3. **Supprimer une tâche** :
   - Cliquez sur le bouton "Supprimer" pour retirer une tâche

4. **Sauvegarde automatique** :
   - Vos tâches sont automatiquement sauvegardées dans le localStorage
   - Elles persisteront même après le rechargement de la page

## 📝 Typage TypeScript

Le projet utilise une interface `Todo` pour typer les tâches :

```typescript
export interface Todo {
    id: number;        // Identifiant unique de la tâche
    title: string;     // Titre/description de la tâche
    completed: boolean; // État de complétion
}
```
