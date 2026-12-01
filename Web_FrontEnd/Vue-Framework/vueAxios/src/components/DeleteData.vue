<template>
    <button @click="deleteMethod">delete</button>
</template>

<script setup>
import axios from 'axios';

const deleteMethod = async () => {
    try {

        const response = await axios.delete('https://jsonplaceholder.typicode.com/posts/1');

        console.log(response.data);
        
    } catch (error) {
        console.log(error);
        
    }
}
</script>