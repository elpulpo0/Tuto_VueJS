<template>
  <div id="app">
    <h1>Jeu de Réaction</h1>
    <div class="stats">
      <p>Tentatives : <span>{{ store.tentatives }}</span></p>
      <p>Meilleur temps : <span>{{ store.bestTime ? store.bestTime + ' ms' : 'Aucun' }}</span></p>
    </div>
    <JeuReaction />
  </div>
</template>

<script>
import { useReactionGameStore } from './stores/reactionGame';
import JeuReaction from './components/JeuReaction.vue';

export default {
  name: 'App',
  components: {
    JeuReaction
  },
  setup() {
    const store = useReactionGameStore();
    return { store };
  }
};
</script>

<style>
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  text-align: center;
  color: #1a2b3c;
  max-width: 800px;
  margin: 40px auto;
  padding: 5px;
  background: linear-gradient(135deg, #f5f7fa, #c3cfe2);
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 20px;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
}

.stats p {
  font-size: 1.2rem;
  background: white;
  padding: 10px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.stats span {
  font-weight: bold;
  color: #e74c3c;
}
</style>
