<template>
    <div>
        <hr>
        <h1>This is Paren Props Component</h1>
        <hr>

        <!-- <hr>
        <ChilProp id="1" name="malen" age="21"/>
        <ChilProp id="2" name="john" age="22"/>
        <hr> -->

        <hr>
    <!-- <UserCard name="Seng Somalen" age="19"/> -->

    <ProductCard :product="products" :image-url="imageUrl"/>
    </div>
</template>

<script setup>
    import { ref } from 'vue';
    // import ChilProp from './ChilProp.vue';
    // import UserCard from './UserCard.vue';
    import ProductCard from './ProductCard.vue';

    const products = {
        id: 1,
        title: "coca",
        price: 1.5,
        stock: 10
    }
    const imageUrl = ref("https://i.pinimg.com/736x/ee/a4/e3/eea4e32700bb701a03fc214952d04229.jpg")
</script>

<style>

</style>