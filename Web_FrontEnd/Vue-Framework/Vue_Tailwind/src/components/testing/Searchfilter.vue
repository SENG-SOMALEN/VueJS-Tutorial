<template>
    <div class="flex justify-center">
        <div class="bg-gray-100 shadow-2xl rounded-2xl w-fit h-[390px] p-3">
            <h1 class="text-4xl">Search Filter</h1>

            <div class="mt-10">
                <input v-model="search" type="text" placeholder="search..."
                    class="border-b-2 outline-0 border-gray-400 p-1 ">
            </div>

            <ul class="mt-4">
                <li v-for="fruite in filterFruites" :key="fruite" class="text-md">
                    {{ fruite }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const fruites = ["Apple", "Banana", "Grapes", "Orange", "Watermelon", "Kiwi", "Strawberry", "Blueberry", "Mango", "Pineapple"];

const search = ref("");

const filterFruites = computed(() => {
    return fruites.filter((item) => item.toLocaleLowerCase().includes(search.value.toLocaleLowerCase()));
})
</script>