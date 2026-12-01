<template>
    <div v-for="item in items" :key="item.id">
        <h3>{{ item.title }}</h3>
    </div>
</template>

<script setup>
    import { onMounted, ref } from 'vue';
    
    import { getAll } from '../services/api';

    const items = ref([]);

    const fetchAllData = async () => {
        try {
            items.value = await getAll();
            
        } catch (err) {
            console.log(err);
            
        }
    }

    onMounted(()=> {
        fetchAllData();
    })
</script>
