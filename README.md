# 📋 Tableau de Gestion de Projet Agile

Une application web moderne et interactive pour gérer vos projets en utilisant la méthodologie Agile. Créez, organisez et suivez vos tâches avec un système de glisser-déposer intuitif.

## ✨ Fonctionnalités

- **Tableau Kanban** avec 4 colonnes : Backlog, À Faire, En Cours, Terminé
- **Glisser-Déposer** : Déplacez facilement les tâches entre les colonnes
- **Gestion des Tâches** : Créez, modifiez et supprimez des tâches
- **Story Points** : Estimez la complexité avec la suite de Fibonacci (1, 2, 3, 5, 8, 13)
- **Priorités** : Classez vos tâches (Basse, Moyenne, Haute)
- **Assignation** : Attribuez des tâches aux membres de l'équipe
- **Gestion des Sprints** : Suivez les sprints et calculez la vélocité
- **Statistiques en Temps Réel** : Points totaux, points complétés, taux de complétion
- **Persistance des Données** : Sauvegarde automatique dans le navigateur (localStorage)
- **Design Responsive** : Fonctionne sur desktop, tablette et mobile

## 🚀 Utilisation

1. Ouvrez simplement `index.html` dans votre navigateur web
2. Cliquez sur "**+ Nouvelle Tâche**" pour créer une tâche
3. Remplissez les détails (titre, description, points, priorité, assigné)
4. **Glissez-déposez** les tâches entre les colonnes pour changer leur statut
5. Cliquez sur ✏️ pour modifier une tâche ou 🗑️ pour la supprimer
6. Utilisez "**Terminer Sprint**" pour clôturer un sprint et calculer la vélocité
7. Les données sont automatiquement sauvegardées dans votre navigateur

## 📁 Structure du Projet

```
/
├── index.html      # Structure HTML du tableau Agile
├── styles.css      # Styles modernes et responsive
├── script.js       # Logique JavaScript (drag & drop, gestion des tâches)
└── README.md       # Documentation
```

## 🎨 Technologies

- **HTML5** : Structure sémantique
- **CSS3** : Design moderne avec animations et transitions
- **JavaScript (ES6+)** : Programmation orientée objet, API Drag & Drop
- **LocalStorage** : Persistance des données côté client

## 💡 Concepts Agile Implémentés

- **User Stories** : Chaque tâche représente une user story
- **Story Points** : Estimation de la complexité
- **Sprint** : Cycles de développement itératifs
- **Vélocité** : Mesure de la productivité de l'équipe
- **Tableau Kanban** : Visualisation du flux de travail
- **Backlog** : Liste priorisée des tâches à réaliser

## 🎯 Exemples de Tâches Pré-chargées

L'application inclut 5 tâches d'exemple pour vous aider à démarrer :
- Créer la page d'accueil (5 pts)
- Configurer la base de données (8 pts)
- Implémenter l'authentification (13 pts)
- Créer les tests unitaires (5 pts)
- Documentation API (3 pts)

## 🔧 Personnalisation

Vous pouvez facilement personnaliser :
- Les couleurs dans `:root` du fichier `styles.css`
- Les valeurs de story points dans `index.html`
- Les tâches par défaut dans la méthode `getDefaultTasks()` de `script.js`

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge (versions récentes)
- ✅ Responsive : Desktop, Tablette, Mobile
- ✅ Pas de dépendances externes requises

## 🚀 Démarrage Rapide

Aucune installation nécessaire ! Ouvrez simplement le fichier `index.html` dans votre navigateur préféré.

---

Développé avec ❤️ pour la gestion de projets Agile
