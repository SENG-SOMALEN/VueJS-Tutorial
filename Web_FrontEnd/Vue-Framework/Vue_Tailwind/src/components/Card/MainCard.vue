<template>
    <div class="max-w-6xl mx-auto px-4 py-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProductCard 
            @close="messageEmit"
            v-for="product in prodcuts"
            :key="product.name"  
            :product="product"/>
        </div>
    </div>
</template>

<script setup>
    import { ref } from 'vue';
    import ProductCard from './ProductCard.vue';

    const prodcuts = ref([
        {
            "name": "Product Name",
            "price": 4.99,
            "description": "Lorem ipsum dolor sit adipisicing elit.",
            "stock": 10,
            "image": "https://i.pinimg.com/736x/52/b9/dd/52b9dd43c687cd3e1670c66832f16cf5.jpg"
        },
        {
            "name": "Product Name",
            "price": 3.69,
            "description": "Lorem ipsum dolor sit adipisicing elit.",
            "stock": 5,
            "image": "https://i.pinimg.com/1200x/c6/99/c9/c699c918cf736e8efeaa6c55b031ef6d.jpg"
        },
        {
            "name": "Product Name",
            "price": 3.69,
            "description": "Lorem ipsum dolor sit adipisicing elit.",
            "stock": 5,
            "image": "https://i.pinimg.com/1200x/bb/b9/a7/bbb9a7865c0f6c6cd91eabecb0a3f816.jpg"
        }
    ])

    const messageEmit = ()=> {
        alert("Add to cart successfully!")
    };
</script>