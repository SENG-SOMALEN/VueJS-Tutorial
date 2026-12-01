<template>
    <h1>{{message}}</h1>

    <img :src="imageELe" width="300px">

    <button @click="changeImage">change image</button>

    <input @input="inputValue" type="text" placeholder="Search....">
    <p>{{ txt }}</p>

    <form @submit.prevent="submitForm">
        <input v-model="email"  type="text">
        <button type="submit">submit</button>
    </form>

    <!-- <h1 @mouseover="mouseover">hove on me</h1> -->

    <input @keydown="keydown" type="text"><br>

    
</template>

<script setup>
    import{ ref } from 'vue'

    const message = "Hello Bro!";
    const imageELe = "https://i.pinimg.com/736x/e7/c2/0c/e7c20caf3d7f54ca08fa1bfb97cff993.jpg"

    const changeImage = () => {
       alert("Successflly!")
    };

    const txt = ref("");
    const inputValue = (event) => {
        txt.value = event.target.value        
    };

    const email = ref("");
    const submitForm = () => {
        alert(`submit by ${email.value}`);
        console.log("Submit successflly!");
    };

    const mouseover = () => {
        alert("mouseover");
    };

    const keydown = (event) => {
        console.log(event.key);
    };


</script>