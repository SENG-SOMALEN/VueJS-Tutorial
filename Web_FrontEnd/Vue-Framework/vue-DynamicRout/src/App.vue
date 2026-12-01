<template>
    <nav class="flex justify-center items-center space-x-2">
        <router-link to="/">Home</router-link>
        <router-link to="/about">About</router-link>
    </nav>
    <router-view></router-view>
</template>

<script setup>
    import UserList from './pages/UserList.vue';
</script>