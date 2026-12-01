<template>
    <h1 v-show="isShow">show data</h1>
    <button @click="button">click</button>
</template>

<script setup>
    import { ref } from 'vue';

    const isShow = ref(false);

    const button = () => {
        isShow.value = true;
    };

</script>