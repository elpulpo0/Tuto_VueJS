import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useReactionGameStore = defineStore('reactionGame', () => {
    const tentatives = ref(0);
    const bestTime = ref(null);

    function incrementtentatives() {
        tentatives.value++;
    }

    function updateBestTime(time) {
        if (bestTime.value === null || time < bestTime.value) {
            bestTime.value = time;
        }
    }

    return { tentatives, bestTime, incrementtentatives, updateBestTime };
});