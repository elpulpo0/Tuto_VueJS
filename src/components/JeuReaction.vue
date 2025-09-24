<template>
    <div class="game-wrapper">
        <p class="message">{{ message }}</p>
        <div class="jeu-container">
            <button v-if="!showButton && message !== 'Attendez...'" @click="demarrer" class="bouton-demarrer">
                Démarrer
            </button>
            <button v-if="showButton" @click="cliquer" :style="{ left: positionX + 'px', top: positionY + 'px' }"
                class="bouton-jeu">
                Cliquez vite !
            </button>
        </div>
    </div>
</template>

<script>
import { useReactionGameStore } from '../stores/reactionGame';

export default {
    data() {
        return {
            showButton: false,
            startTime: 0,
            message: '',
            positionX: 0,
            positionY: 0
        };
    },
    setup() {
        const store = useReactionGameStore();
        return { store };
    },
    methods: {
        demarrer() {
            this.message = 'Attendez...';
            this.showButton = false;
            const delai = Math.floor(Math.random() * 3000) + 1000;
            setTimeout(() => {
                this.showButton = true;
                this.startTime = Date.now();
                this.positionX = Math.floor(Math.random() * 400);
                this.positionY = Math.floor(Math.random() * 300);
            }, delai);
        },
        cliquer() {
            const temps = Date.now() - this.startTime;
            this.message = `Temps de réaction : ${temps} ms !`;
            this.showButton = false;
            this.store.incrementtentatives();
            this.store.updateBestTime(temps);
        }
    }
};
</script>

<style scoped>
.game-wrapper {
    padding: 20px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

h2 {
    font-size: 1.8rem;
    color: #2c3e50;
    margin-bottom: 15px;
}

.message {
    font-size: 1.2rem;
    min-height: 24px;
    margin-bottom: 15px;
}

.jeu-container {
    position: relative;
    height: 400px;
    width: 500px;
    border: 2px solid #2c3e50;
    margin: 0 auto;
    border-radius: 10px;
    background: #ecf0f1;
}

.bouton-jeu {
    position: absolute;
    padding: 15px;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 50%;
    width: 80px;
    height: 80px;
    font-size: 1rem;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.bouton-jeu:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.bouton-demarrer {
    padding: 12px 24px;
    font-size: 1.1rem;
    background-color: #3498db;
    color: white;
    margin-top: 50px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.bouton-demarrer:hover {
    background-color: #2980b9;
}
</style>