<template>
    <h1 class="text-4xl underline-offset-4">Toggle Show and Hide</h1>
    
    <form class="mt-6">
        <input v-model="password" :type="isShow? 'text' : 'password'" class="p-1 bg-gray-100 border-2 border-gray-300 rounded-md" type="text" placeholder="Password">
    </form>
    <div class="mt-4 space-x-2">
        <button @click="showBtn" class="px-5 py-2 text-white bg-blue-500 rounded-md">Show</button>
        <button @click="hideBtn" class="px-5 py-2 text-white bg-red-500 rounded-md">Hide</button>
    </div>
    <img width="24" height="24" src="https://img.icons8.com/ios/50/hide.png" alt="hide"/>   
    <img width="20" height="20" src="https://img.icons8.com/forma-light/24/visible.png" alt="visible"/>
</template>

<script setup>
    import { ref } from 'vue';
    
    // ref to​​ the state of show/hide
    const isShow = ref(false);

    // function to show the password
    const showBtn = () => {
        isShow.value = true;
    }

    // function to hide the password
    const hideBtn = () => {
        isShow.value = false;
    }
</script>