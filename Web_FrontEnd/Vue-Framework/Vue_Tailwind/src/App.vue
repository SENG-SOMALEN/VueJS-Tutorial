<script setup>
import Navbar from './components/testing/Navbar.vue';
import MainCard from './components/Card/MainCard.vue';
import Layout from './components/testing/Layout.vue';
import Responsive from './components/testing/Responsive.vue';
import Navbars from './components/testing/Navbar02.vue';
import Card from './components/Card/Card.vue';
import Home from './components/PageComponent/Home.vue';



</script>

<template>
    <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/about">About</router-link>
    </nav>

    <router-view />
</template>
