<template>
    <div>
        <section v-for="item in posts" :key="item.id">
            {{ item.title }}
        </section>
    </div>
</template>


<script setup>
import { onMounted, ref } from 'vue';
/* 
axios it is javascript library for sending to HTTP into API Server
*/ 
import axios from 'axios';
/*
===========
GET DATA 
===========
*/ 


const posts = ref([]);

const getPosts = async () => {
    try {
        
        // base url api => method = posts
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');

        console.log(response.data);
        
        posts.value = response.data

    } catch (error) {
        console.log("Error", error);
    }
}

onMounted(()=>{
    getPosts();
})
</script>