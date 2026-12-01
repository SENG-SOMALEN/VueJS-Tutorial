<template>
    <div>
        <h1>Reactive State</h1>
        <h3>Name: {{ user.name }}</h3>
        <h3>Position: {{ user.position }}</h3>
        <button @click="changeName">change position</button>

        <ul>
            <li v-for="(user, index) in users" :key="user.id">
                {{ user.name }} - {{ user.position }}
                <button @click="deleteUser(index)">delete</button>
            </li>
        </ul>
        <button @click="addUser">Add</button>
    </div>
</template>

<script setup>
    import { reactive } from 'vue';

    // object
    const user = reactive({
        name: "Seng Somalen",
        age: 21,
        position: "Developer"
    })
    function changeName(){
        user.position = "Frontend" 
    };

    // array of object
    const users = reactive([
        { id: 1, name: "Dara", age: 19, position: "nekwork" },
        { id: 2, name: "John", age: 29, position: "software" }
    ])

    function addUser(){
        users.push({
            id: 3,
            name: "nana",
            age: 20,
            position: "Office"
        })
    };
    function deleteUser(index){
        users.splice(index, 1)
    }

</script>

<style>
    div {
        font-family: sans-serif;
    }
</style>