<template>
    <form class="w-96 bg-gray-100 shadow-2xl p-5 m-5">
        <h3 class="text-4xl text-center">Register</h3>
        <div class="mt-4"><label>FullName</label></div>
        <input type="name" placeholder="name" class="border-2 w-full rounded-md p-1">

        <div class="mt-2"><label>Email</label></div>
        <input type="email" placeholder="email" class="border-2 w-full rounded-md p-1">

        <div class="mt-2"><label>Password</label></div>
        <input type="password" placeholder="password" class="border-2 w-full rounded-md p-1">
        <div class="mt-2">
            <input type="checkbox">
            <span>I agree to the..</span>
        </div>
        <div class="mt-5">
        <button class="bg-blue-600 text-white py-3 px-5 w-full rounded-md">
            Creat Account
        </button>
        </div>
        <div class="mt-5 text-center">
            <a href="#" class="underline text-blue-500">Login</a>
        </div>
        
    </form>
</template>