<template>
    <h1>{{ counter.name }}</h1><br>
    <h2>Counter: {{ counter.count }}</h2>
    <h2>DoubleCounter: {{ counter.doubleCount }}</h2>

    <button style="margin-left: 10px;" @click="counter.increame">+</button>
    <button style="margin-left: 10px;" @click="counter.decreame">-</button>
    <button style="margin-left: 10px;" @click="counter.reset">0</button>
</template>

<script setup>
    import { userCount } from '../store/counter';
    // ទាញយក store មកប្រើ
    const counter = userCount();
</script>