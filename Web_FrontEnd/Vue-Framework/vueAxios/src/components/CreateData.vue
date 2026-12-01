<template>
    <button @click="createPost">post</button>
</template>

<script setup>

import axios from 'axios';

const createPost = async () => {

    const newData = {
        title: 'New product',
        body: 'Descrption',
        userID: 1
    }

    try {

        const response = await axios.post(
            'https://jsonplaceholder.typicode.com/posts',
            newData
        );
        
        console.log(response.data);
        
    } catch (error) {
        console.log(error);
        
    }
}
</script>