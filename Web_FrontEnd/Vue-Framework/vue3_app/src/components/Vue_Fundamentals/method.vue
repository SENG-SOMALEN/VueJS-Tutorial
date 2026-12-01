<template>
    <form>
        <input v-model="name" type="text">
        <button @click="displayData">show data</button>
    </form>
</template>

<script setup>
    import { ref } from 'vue';

    const name = ref('');

    const displayData = () => {
        alert(name.value)
    };
</script>