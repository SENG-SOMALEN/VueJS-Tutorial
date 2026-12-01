<template>
    <div class="mainCard">
        <div class="images"></div>
        <h3>{{ name }}</h3>
        <p>{{ age }}</p>
    </div>
</template>

<script setup>
    const { name, age} = defineProps(["name", "age"]);
</script>

<style>
    .mainCard {
        width: 300px;
        height: 150px;
        background-color: #f0f0f0;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
</style>