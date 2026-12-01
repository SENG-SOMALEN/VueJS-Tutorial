<template>
    <div>
        <button @click="toggle">toggle</button>
        <p v-if="isShow">show txt</p>
    </div>
</template>

<script setup>
    import { ref } from 'vue'

    const isShow = ref(true);

    const toggle = () => {
        isShow.value = !isShow.value
    };
</script>