<template>
    <div>
        <h1>Ref State</h1>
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
    import { ref } from 'vue';

    // object
    const user = ref({
        name: "Seng Somalen",
        age: 21,
        position: "Developer"
    })
    function changeName(){
        user.value.position = "Frontend" 
    };

    // array of object
    const users = ref([
        { id: 1, name: "Dara", age: 19, position: "nekwork" },
        { id: 2, name: "John", age: 29, position: "software" }
    ])

    function addUser(){
        users.value.push({
            id: Date.now(),
            name: "nana",
            age: 20,
            position: "Office"
        })
    };
    function deleteUser(index){
        users.value.splice(index, 1)
    }

</script>

<style>
    div {
        font-family: sans-serif;
    }
</style>