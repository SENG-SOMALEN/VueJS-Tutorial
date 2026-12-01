<template>
    <div>
        <input type="number"
                v-model="searchID"
                @keyup.enter="fetchByID"
                placeholder="search id">

        <div v-if="item">
            <h1>{{ item.title }}</h1>
            <p>{{ item.body }}</p>
        </div>
    </div>
</template>

<script setup>
    import { onMounted, ref } from 'vue';
    import { getByID } from '../services/api';

    const item = ref([]);  
    
    const searchID = ref(1)

    const fetchByID = async () => {
        try {
            item.value = await getByID(searchID.value);
        } catch (err) {
            console.log(err);
            
        }
    }

    onMounted(()=> {
        fetchByID();
    })
</script>