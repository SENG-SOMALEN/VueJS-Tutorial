<template>
    <div class="min-h-screen bg-gray-100 p-8">
        <div class="max-w-6xl mx-auto">

            <!-- ផ្នែកបញ្ជីផលិតផលទាំងអស់ (Product Grid) -->
            <header class="mb-8 flex justify-between items-center">
                <h1 class="text-2xl font-bold text-gray-800">All Products</h1>
                <span class="text-gray-500">{{ products.length }} items found</span>
            </header>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="product in products" :key="product.id"
                    class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-200">

                    <!-- រូបភាពផលិតផល -->
                    <!-- <router-link :to="`/product/${product.id}`">

                    </router-link> -->
                    <div class="relative group">
                        <img :src="product.images[0]" :alt="product.title"
                            class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div
                            class="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-semibold shadow-sm">
                            {{ product.category.name }}
                        </div>
                    </div>

                    <!-- ព័ត៌មានផលិតផល -->
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 truncate mb-1">{{ product.title }}</h3>
                        <!-- <p class="text-gray-500 text-sm line-clamp-2 h-10 mb-4">{{ product.description }}</p> -->

                        <div class="flex items-center justify-between mt-auto">
                            <span class="text-lg font-bold text-blue-600">${{ product.price }}</span>
                            <button
                                class="p-2 bg-gray-50 hover:bg-blue-50 text-blue-600 rounded-full transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M12 4v16m8-8H4" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- បង្ហាញ Loading នៅពេលកំពុងទាញទិន្នន័យ -->
            <div v-if="products.length === 0" class="text-center py-20">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p class="mt-4 text-gray-500">Loading products...</p>
            </div>

        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { getData } from '../../server/axiosApi.js';

const products = ref([]);
const loading = ref(true);

onMounted(async () => {
    try {
        const getProduct = await getData();
        products.value = getProduct;
    }
    catch (error) {
        console.log("status: ", error);

    } finally {
        loading.value = false
    }
})
</script>