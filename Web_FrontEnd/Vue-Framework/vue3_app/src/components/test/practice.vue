<template>

    <h1>couter App</h1>
    <h2>{{ number }}</h2>
    <button @click="Increme">Increme</button>
    <button @click="Decreme">Decreme</button>

</template>


<script setup>
    import { ref } from 'vue';

    const number = ref(0);

    const Increme = () => {
        number.value++;
    };
    const Decreme = () => {
        number.value--;
    };
</script>