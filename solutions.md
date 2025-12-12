# Solutions aux Défis du Jeu de Réaction

Ce document fournit des solutions aux défis proposés dans le README pour personnaliser le jeu de réaction. Chaque défi est expliqué avec le code nécessaire et des commentaires pour comprendre les concepts de Vue.js et Pinia.

---

## Défi 1 : Ajouter une réinitialisation des tentatives via un bouton

**Objectif** : Ajouter un bouton dans l'interface pour réinitialiser les tentatives et le meilleur temps.

### Étapes
1. **Modifier le store** (`src/stores/reactionGame.js`) pour ajouter une fonction de réinitialisation.
2. **Ajouter un bouton** dans `src/App.vue` qui appelle cette fonction.

### Solution
#### 1. Mettre à jour `src/stores/reactionGame.js`
Ajoutez une fonction `resetGame` pour réinitialiser `tentatives` et `bestTime`.

```js
function resetGame() {
    tentatives.value = 0;
    bestTime.value = null;
}
```

N'oubliez pas d'ajouter cette fonction dans le return.

#### 2. Mettre à jour `src/App.vue`
Ajoutez un bouton dans le template, en dessous de 'Tentatives' et 'Meilleurs temps' par exemple.

```js
<button @click="store.resetGame" class="reset-button">Réinitialiser</button>
```

Ajoutez également un peu de style.

```css
.reset-button {
  padding: 10px 20px;
  font-size: 1rem;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.reset-button:hover {
  background-color: #c0392b;
}
```

**Explication** :
- La fonction `resetGame` dans le store remet `tentatives` à 0 et `bestTime` à `null`.
- Le bouton dans `App.vue` appelle `store.resetGame` via l'événement `@click`.
- Grâce à la réactivité de Vue et Pinia, l'UI se met à jour automatiquement.

---

## Défi 2 : Changer la couleur du bouton en fonction des tentatives

**Objectif** : Modifier la couleur du bouton de jeu dans `JeuReaction.vue` en fonction du nombre de tentatives (par exemple, rouge pour < 5, bleu pour 5-9, vert pour ≥ 10).

### Étapes
1. **Accéder aux tentatives** dans `JeuReaction.vue` via le store.
2. **Créer une propriété calculée (que l'on appelle 'computed')** pour déterminer la couleur en fonction de `store.tentatives`.
3. **Appliquer la couleur** au bouton via `:style`.

### Solution
#### Mettre à jour `src/components/JeuReaction.vue`
Ajoutez une propriété calculée (computed) `buttonColor` et mettez à jour le `:style` du bouton de manière dynamique.

Dans la balise 'template', modifiez :

```js
<button
  v-if="showButton"
  @click="cliquer"
  :style="{ left: positionX + 'px', top: positionY + 'px', backgroundColor: buttonColor }"
  class="bouton-jeu"
  >
    Cliquez vite !
</button>
```
Dans la balise 'script' au même niveau que data et setup, ajoutez :

```js
computed: {
  buttonColor() {
    const attempts = this.store.tentatives;
    if (attempts < 5) return '#e74c3c'; // Rouge
    if (attempts < 10) return '#3498db'; // Bleu
    return '#2ecc71'; // Vert
  }
},
```

**Explication** :
- La propriété calculée `buttonColor` utilise `store.tentatives` pour choisir une couleur.
- La couleur est appliquée dynamiquement via `:style`.
- Cela montre comment les propriétés calculées réagissent aux changements d'état.

---

## Défi 3 : Afficher un message spécial si le meilleur temps est inférieur à 450 ms

**Objectif** : Modifier l'affichage du message dans `JeuReaction.vue` pour afficher un message spécial (par exemple, "Incroyable !") si le temps de réaction est inférieur à 450 ms.

### Étapes
1. **Créer une propriété calculée** pour vérifier si le dernier temps est < 450 ms.
2. **Ajouter une classe CSS** au message pour un style différent si le temps est rapide.
3. **Modifier la méthode `cliquer`** pour afficher un message spécial.

### Solution
#### Mettre à jour `src/components/JeuReaction.vue`
Ajoutez une propriété calculée`isFastReaction` comme dans l'exercice précédent, ajoutez également une classe dynamique `:class` et adaptez la méthode `cliquer`.

Dans la balise 'template', modifiez :

```js
<p class="message" :class="{ success: isFastReaction }">{{ message }}</p>
```

Dans la balise 'script', ajoutez :

```js
computed: {
    isFastReaction() {
      return this.message.includes('ms') && parseInt(this.message.match(/\d+/)[0]) < 450;
    }
  },
```

et modifiez :

```js
cliquer() {
    const temps = Date.now() - this.startTime;
    this.message = temps < 450 ? `Incroyable ! ${temps} ms !` : `Temps de réaction : ${temps} ms !`;
    this.showButton = false;
    this.store.incrementtentatives();
    this.store.updateBestTime(temps);
  }
```

Dans la balise 'style'

```css
.success {
  color: #2ecc71;
  font-weight: bold;
}
```

**Explication** :
- La propriété calculée `isFastReaction` vérifie si le message contient un temps < 450 ms.
- La classe `success` est appliquée dynamiquement avec `:class`.
- Le message dans `cliquer` change pour "Incroyable !" si le temps est rapide.
- Cela montre l'utilisation des propriétés calculées et des classes dynamiques.

---

## Conseils
- **Testez chaque modification** : Après avoir ajouté un changement, lancez `npm run dev` et vérifiez que tout fonctionne.
- **Comprenez la réactivité** : Remarquez comment l'UI se met à jour automatiquement quand `tentatives` ou `bestTime` change dans le store.
- **Expérimentez** : Essayez de modifier les couleurs, les seuils (ex. : 600 ms au lieu de 450 ms), ou d'ajouter d'autres fonctionnalités !

Amusez-vous à coder avec Vue.js et Pinia !