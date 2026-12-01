<template>
    <div>
        <hr>
        <h1 class="text-red-100">This is Parent Component</h1>
        <hr>

        <Child @clicked="handling"/>
        <p>{{ message }}</p>
    </div>
</template>

<script setup>
    import { ref } from 'vue';
    import Child from './child.vue';

    const message = ref("");
    const handling = (receivedMessage) => {
        message.value = receivedMessage;
    };
</script>

<style>

</style>