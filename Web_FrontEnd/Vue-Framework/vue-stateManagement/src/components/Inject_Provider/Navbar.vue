<template>
    <h1>Na</h1>
    <span>{{ counter }}</span>
    <hr>
    <button @click="toggle">{{ dark?"Dark" : "Light" }}</button>
    <button @click="handleCounter">Counter</button>
</template>

<script setup>
import { inject } from 'vue';

    const dark = inject("dark");

    const toggle = inject("toggle");

    const counter = inject("Counter");

    const handleCounter = inject("handlCounter");
</script>