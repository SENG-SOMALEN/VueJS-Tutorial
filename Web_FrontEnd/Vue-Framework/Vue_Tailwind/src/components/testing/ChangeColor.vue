<template>
    <h1 class="text-4xl">Change Color</h1>

    <input v-model="changeColor" type="text" placeholder="Color..." class="p-1 bg-gray-100 border-2 border-gray-300 rounded-md">

    <div :style="{ backgroundColor: changeColor }" class="w-32 h-32 mt-4 border-2 border-gray-300 rounded-md">Color Here?</div>
</template>

<script setup>
    import { ref } from  'vue';

    const changeColor = ref('');
</script>