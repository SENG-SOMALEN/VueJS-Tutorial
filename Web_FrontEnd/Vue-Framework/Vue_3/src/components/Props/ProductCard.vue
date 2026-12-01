<template>
    <div class="product">
        <div>
            <img :src="imageUrl" alt="coca image" width="100%">
        </div>
        <h1>{{ product.title }}</h1>
        <p>Price: ${{ product.price }}</p>
        <p>Stock: {{ product.stock }}</p>
    </div>
</template>

<script setup>
    const { product, imageUrl } = defineProps({
        product: Object,
        imageUrl: String
    });
</script>

<style>
    .product {
        width: 200px;
        border: 1px solid black;
        padding: 10px;
        margin: 10px;
    }

    .product h1 {
        font-size: 20px;
        margin: 0;
    }

    .product p {
        margin: 5px 0;
    }


</style>