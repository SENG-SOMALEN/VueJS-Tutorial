<template>
    <h1>Content</h1>
    <hr>
    <button @click="toggle">{{ dark?"Dark" : "Light" }}</button>
</template>

<script setup>
import { inject } from 'vue';

    const dark = inject("dark");

    const toggle = inject("toggle");

</script>