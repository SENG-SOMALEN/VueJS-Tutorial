<template>
    <form @submit.prevent="addTask">
        <input v-model="getValueUser" type="text" placeholder="please your tasks">
        <button type="submit">add</button>

        <ul>
            <li v-for="(item, index) in dataUser" :key="index">
                {{ item }}
                <button type="button" @click="deleteData(index)">delete</button>
            </li>
        </ul>
        <div v-show="isDisplay">
            <h1>delete?</h1>
            <button type="button" @click="cancelDelate">Cancel</button>
            <button type="button" @click="confirmDelete">Ok</button>
        </div>
    </form>
</template>


<script setup>
import { ref } from 'vue';

const getValueUser = ref('');

const selectedDelate = ref(null);

const isDisplay = ref(false)

// create object for store
const dataUser = ref([]);

// function add task
const addTask = () => {
    if (getValueUser.value !== '') {
        dataUser.value.push(getValueUser.value)
        getValueUser.value = '';
    }
    else {
        alert("please your task");
    }
};

// function delete task and condition 
const deleteData = (index) => {
    selectDelate.value = index
    isDisplay.value = true;
}

const confirmDelete = ()  => {
    if ( selectedDelate.value !== null ) {
        dataUser.value.splice(selectedDelate.value, 1);
    }
    isDisplay.value = false;
    selectedjDelate.value = null;
};

const cancelDelate = () => {
    isDisplay.value = false;
};


</script>