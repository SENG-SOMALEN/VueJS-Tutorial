<template>
    <header class="sticky inset-0 z-50 bg-white shadow-sm">
        <nav class="max-w-6xl mx-auto py-4 px-4 flex justify-between items-center lg:px-8">
            <div><a href="#" class="flex items-center space-x-1">
                <img  src="https://www.svgrepo.com/show/499831/target.svg" loading="lazy" style="color:transparent" width="32" height="32">
                <span class="text-xl md:text-2xl font-semibold">Gam</span>
            </a></div>
            <ul class="hidden md:flex space-x-4 font-medium">
                <li v-for="menus in menu" :key="menus.link">
                    <a :href="menus.link"
                        class="text-slate-700 hover:text-sky-500 transition duration-300 ease-in-out">{{ menus.name
                        }}</a>
                </li>
            </ul>
            <div class="hidden md:block">
                <button
                    class="bg-sky-500 text-white hover:bg-sky-600 transition duration-300 ease-in-out rounded-md py-2 px-4 cursor-pointer">Get
                    Started</button>
            </div>
            <div class="relative flex items-center justify-center md:hidden">
                <button type="button" class="cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" aria-hidden="true" class="h-6 w-auto text-slate-900">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path>
                    </svg>
                </button>
            </div>
        </nav>
    </header>
</template>

<script setup>
const menu = [
    { link: "/home", name: "Home" },
    { link: "/about", name: "About" },
    { link: "/contact", name: "Contact" },
]
</script>