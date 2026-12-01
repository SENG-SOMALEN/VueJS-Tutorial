<template>
    <form @submit.prevent="handleCreate">
        <input type="text" placeholder="naem" v-model="formData.name" required><br>
        <textarea  placeholder="decscription" v-model="formData.description" required></textarea><br>
        <label>
            <input type="checkbox" v-model="formData.is_active">
            Acitve
        </label>
        <button type="submit">submit</button>
    </form>
</template>

<script setup>
    import { ref } from 'vue';
    import apiClient from '../services/mini';

    const formData = ref({
        name: '',
        description: '',
        is_active: false
    })

    const createdItem = ref([]);

    const handleCreate = async () => {
        try {
            const response = await apiCliend.post("/categories", formData.value);
            
            createdItem.value.push(response.data);
            console.log("Category Created:", response.data);

            // clear form
            formData.value = {name: '', description: '', is_active: false};

        } catch (err) {
            console.log(err);
            
        }
    }
</script>