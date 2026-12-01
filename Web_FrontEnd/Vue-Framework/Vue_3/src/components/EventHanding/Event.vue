<template>
    <div style="font-family: sans-serif;">
        <hr>
        <h1 style="text-align: center;">Event Handling</h1>
        <hr>

        <!-- click event -->
        <hr>
        <button @click="funClick" style="cursor: pointer;">{{ clickfun }}</button>
        <p>event click</p>
        <hr>

        <!-- @event submit -->
        <hr>
        <form @submit.prevent="funSubmit">
            <button type="submit" style="cursor: pointer;">submit</button>
            <p>event submit</p>
        </form>
        <hr>

        <!-- @event input -->
        <hr>
        <form @submit.prevent="">
            <input @input="typing" type="text" placeholder="console...">
            <p>event input</p>
        </form>
        <hr>

        <!-- @event keyup -->
        <hr>
        <input @keyup.enter="funKeyup" type="text" placeholder="console...">
        <p>event keyup</p>
        <hr>

        <!-- @event keydown -->
        <hr>
        <input @keydown="funKeydown" type="text" placeholder="console...">
        <p>event keydown</p>
        <hr>


        <!-- @event mouseenter and mouseleave -->
        <hr>
        <img @mouseover="funMouseover" @mouseleave="funMouseleave" :src="imagesUrl" alt="images" width="200px">
        <p>event mouseover and mouseleave</p>
        <hr>
    </div>
</template>

<script setup>
    import { ref } from 'vue';

    const clickfun = ref("click button");
    function funClick() {
        clickfun.value = "button clicked ✅";
    }

    function funSubmit() {
        alert("form submitted ✅");
    }

    function typing(event) {
        console.log(event.target.value);
    }

    function funKeyup(event) {
        console.log("key up: " + event.target.value);
    }

    function funKeydown(event) {
        console.log("key down: " + event.target.value);
    }

    const imagesUrl = ref("https://i.pinimg.com/736x/ba/36/6a/ba366a1384c77d8399890b5d1df41a9e.jpg")
    function funMouseover() {
        imagesUrl.value = "https://i.pinimg.com/736x/3c/18/d3/3c18d3fa485a3b181f17e2f248d99eec.jpg";
        console.log("mouseover");
        
    }
    function funMouseleave() {
        imagesUrl.value = "https://i.pinimg.com/736x/ba/36/6a/ba366a1384c77d8399890b5d1df41a9e.jpg";
        console.log("mouseleave");
    }

</script>

<style>

</style>