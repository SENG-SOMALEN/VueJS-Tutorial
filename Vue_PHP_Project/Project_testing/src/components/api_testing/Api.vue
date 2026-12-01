<script setup>
    import { ref, onMounted } from 'vue';
    import axios from 'axios';

    const users = ref([]);

    const fetchData = async () => {
        try{
            const response = await axios.get("https://jsonplaceholder.typicode.com/users");
            // ទិន្នន័យបានមកពី API គឺស្ថិតក្នុង response.data
            users.value = response.data 
            
        }
        catch(error){
            console.log("There was a problem retrieving data: ", error);
        }
    }

    onMounted(()=>{
        fetchData();
    })
</script>

<template>
    <ul>
        <li v-for="item in users" :key="item.id">
            {{ item.name }}
        </li>
    </ul>
</template>