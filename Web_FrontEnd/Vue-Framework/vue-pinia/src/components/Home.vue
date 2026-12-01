<template>
    <div :class="theme.dark? 'bg-dark':'bg-light'">
        <h1>Home page</h1>
        <button @click="theme.toggleMode">
            {{ theme.dark? "Light" : "Dark" }}
        </button>
    </div>
</template>

<script setup>
    import { darkMode } from '../store/darkMode';

    const theme = darkMode();
</script>

<style>

.bg-dark {
    background-color: black;
    color: white;
    min-height: 100vh;
}

.bg-light {
    background-color: white;
    color: black;
    min-height: 100vh;
}
</style>