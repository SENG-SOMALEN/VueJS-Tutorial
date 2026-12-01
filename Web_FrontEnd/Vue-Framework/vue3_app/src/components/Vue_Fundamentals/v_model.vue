<template>
    <form>
        <input v-model.number="name" type="text" placeholder="Enter your name">
        <h1>Your name is: {{ name }}</h1>

        <!-- 👉 បម្លែងជា number -->
        <!-- <input v-model.number="number" type="text"> -->
         <!-- 👉 លុប space ខាងមុខ/ក្រោយ -->
        <!-- <input v-model.trim="text" type="text"> -->
         <!-- 👉 update នៅពេល change (មិនមែនពេលវាយភ្លាម) -->
        <!-- <input v-model.lazy="name" type="text"> -->
    </form>
</template>

<script setup>
    import { ref } from 'vue';

    const name = ref("");
</script>