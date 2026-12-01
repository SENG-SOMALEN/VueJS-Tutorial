<template>
    <h1>{{ price }} * {{ qty }} = {{ total }}</h1>
</template>

<script setup>
    import { ref, computed } from 'vue';

    const price = ref(30);
    const qty = ref(3);

    const total = computed(() => {
        return price.value * qty.value;
    })

</script>