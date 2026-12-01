<template>
    <header class=" bg-gray-800 text-white">
        <nav class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <div>
                <a href="" class="flex items-center space-x-2">
                    <img class="w-10" :src="logo" alt="">
                    <h1>My App</h1>
                </a>
            </div>
            <ul class="space-x-4 hidden md:flex">
                <li><a href="" class="hover:text-blue-300">Products</a></li>
                <li><a href="" class="hover:text-blue-300">Solutions</a></li>
                <li><a href="" class="hover:text-blue-300">Resources</a></li>
                <li><a href="" class="hover:text-blue-300">About</a></li>
            </ul>
            <div class="hidden md:block">
                <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Get Started
                </button>
            </div>
            <div class="relative flex items-center justify-center md:hidden ">
                <button type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" class="h-6 w-auto text-slate-900"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg>
                </button>
            </div>
        </nav>
    </header>
</template>

<script setup>
import logo from '../../assets/hero.png';
</script>