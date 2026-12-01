<template>
    <h1>Array</h1>
    <ul>
        <!-- <li v-for="item in fruitsArray" :key="item.id">{{ item }}</li> -->
        <li v-for="(item, index) in fruitsArray" :key="item.id">{{ index }} - {{ item }}</li>
    </ul>
    <br>

    <h1>Array of Object</h1>
    <ul>
        <!-- <li v-for="data in user" :key="data.id">{{ data. }}</li> -->
        <li v-for="names in user" :key="names.id">{{ names.name }}</li>
    </ul>
</template>

<script setup>
    const fruitsArray = ["apple", "banana", "cherry"];

    const user = [
        {id: 1, name: "malen", gender: "Male", age: 21},
        {id: 2, name: "John", gender: "Male", age: 30}
    ]
</script>