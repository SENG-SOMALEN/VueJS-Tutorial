<template>
    <div>
        <hr>
        <h1 class="">This is Child Component</h1>
        <hr>

        <div>
            <button @click="sendMessage">Click</button>
        </div>
    </div>
</template>

<script setup>

    const emitEvent = defineEmits(["clicked"]);

    const sendMessage = () => {
        emitEvent("clicked", "Hello from Child Component");
    };

</script>

<style>

</style>