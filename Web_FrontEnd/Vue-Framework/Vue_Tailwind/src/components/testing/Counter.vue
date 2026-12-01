<template>
    <div class="bg-gray-100 w-80 shadow-amber-50 rounded-[10px] p-3">
        <h1 class="text-4xl text-center">Counter</h1>
        <h1 class="mt-2 text-5xl text-center">{{ count }}</h1>
        <div class="flex justify-center gap-2 mt-4">
            <button @click="incrementBtn" class="p-2 text-white bg-blue-600 cursor-pointer rounded-xl">Increment</button>
            <button @click="decrementBtn" class="p-2 text-white bg-blue-600 cursor-pointer rounded-xl">Decrement</button>
            <button @click="resetBtn" class="p-2 text-white bg-blue-600 cursor-pointer rounded-xl">Reset</button>
        </div>
    </div>
</template>

<script setup>
    import { ref } from 'vue';
    
    // count variable
    const count = ref(0);   
    
    // function incrementBtn()
    const incrementBtn = () => {
        count.value++;
    }

    // function decrementBtn()
    const decrementBtn = () => {
        count.value--;
    }

    // function resetBtn()
    const resetBtn = () => {
        count.value = 0;
    }
    
</script>