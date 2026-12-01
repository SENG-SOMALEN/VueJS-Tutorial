<script setup>
    import { provide, ref } from 'vue'
    import Navbar from './components/Inject_Provider/Navbar.vue'
    import Content from './components/Inject_Provider/Content.vue'

    const isDark = ref(false)

    const toggleDarkMode = () => {
        isDark.value = !isDark.value
    }
    provide('dark', isDark)
    provide('toggle', toggleDarkMode)


    const count = ref(0)
    const handlCounter = ()=> {
      count.value++;
    }
    provide("Counter", count);
    provide("handlCounter", handlCounter)

</script>

<template>
    <div
        :class="isDark ? 'bg-dark text-light' : 'bg-light text-dark'"
        class="min-vh-100"
    >
        <Navbar />
        <Content />
    </div>
</template>