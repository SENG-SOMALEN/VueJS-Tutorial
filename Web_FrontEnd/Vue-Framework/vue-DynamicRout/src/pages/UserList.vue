<template>
    <div class="m-5 w-50">
        <ul>
            <li v-for="user in users" :key="user.id" class="m-2 bg-gray-100 ">
                {{ user.name }}
                <span class="ml-5 space-x-1.5">
                    <router-link :to="`/user/${user.id}`">
                        <button class="py-1 px-2 bg-sky-700 rounded-md border-0 text-white cursor-pointer">detail</button>
                    </router-link>
                    <button class="bg-red-600 py-1 px-2 rounded-md text-white cursor-pointer">delete</button>
                </span>
            </li>
        </ul>
    </div>
</template>

<script setup>
    import users from '../components/data';
</script>