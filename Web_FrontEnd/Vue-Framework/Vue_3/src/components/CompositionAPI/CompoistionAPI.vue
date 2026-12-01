<template>
    <div>
        <h1>Composition API</h1>
        <h2>Name: {{ name }}</h2>
        <h2>Is: {{ empty }}</h2>
        <h3>Counter: {{ counter }}</h3>
        <h3>DoubleCounter: {{ doubleCount }}</h3>

        <button @click="increase">Increase +</button>
        <button @click="restart">Restart</button>
    </div>
</template>

<script setup>
    import { computed, onMounted, ref, watch } from 'vue';

    // declare state
    const counter = ref(0);
    const name = ref("SENG SOMALEN");
    const isBoolean = ref(true);
    const empty = ref("");

    const increase = ()=> {
        counter.value++;
    };
    const restart = ()=> {
        counter.value = 0;
    }

    if ( isBoolean.value ) {
        empty.value = "Developer"
    }else {
        empty.value = "Student"
    }

    // computed property
    const doubleCount = computed(()=>counter.value * 2);

    // watch(counter, (function is counter)=>{})
    watch(counter, (newValue)=>{
        console.log(`counter ${newValue}`);
        
    })

    // onMounted
    onMounted(()=>alert("Hello Component is Rander...")
    )


</script>

<style scoped>
    div {
        font-family: sans-serif;
    }
    button {
        margin-right: 5px;
        padding: 10px 20px;
        cursor: pointer;
        border-radius: 10px;
        border: none;
        background: rgb(75, 222, 75);
    }
</style>