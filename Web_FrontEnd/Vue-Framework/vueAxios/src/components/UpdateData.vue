<template>
    <button @click="updatePut">post</button>
</template>

<script setup>
import axios from 'axios';

const updatePut = async ()=> {
    const updateData = {
        id: 1,
        title: 'Update title',
        body: 'Descrption',
        userID: 1
    }

    try {

        const response = await axios.put(
            'https://jsonplaceholder.typicode.com/posts/1',
            updateData
        );

        console.log(response.data);
        
    } catch(error) {
        console.log(error);
        
    }
}
</script>