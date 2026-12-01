<template>
    <div>
        <div class="flex space-x-5 bg-gray-200 shadow-2xl w-full rounded-2xl p-4 mt-10">
            <div>
                <img class="w-50 rounded-xl" :src="product.image" alt="Product Image">
            </div>
            <div class="relative">
                <h1 class="text-2xl">{{ product.name }}</h1>
                <p class="mt-2 tracking-wide text-gray-500 line-clamp-2">{{ product.description }}</p>
                <p class="absolute bottom-0  text-2xl font-bold text-gray-800">${{ product.price }}</p>
                <div class="absolute bottom-0 right-0">
                    <button @click="$emit('close')" class="bg-blue-600 py-1 px-2 text-white rounded-md cursor-pointer">Add to Card</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    const { product } = defineProps(['product']);
    const emit = defineEmits(['close']);
</script>