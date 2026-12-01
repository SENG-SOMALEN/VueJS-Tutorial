<template>
    <div class="m-10">
        <button class="bg-blue-400 text-white cursor-pointer px-5 rounded-md py-1 hover:bg-blue-500 transition duration-300 ease-in-out">
            hover
        </button>
    </div>

    <div class="m-10">
        <button class="bg-blue-400 text-white cursor-pointer px-5 rounded-md py-1 active:bg-yellow-600 active:px-7 active:py-2 transition duration-300 ease-in-out">
            active (click)
        </button>
    </div>

    <div class="m-10">
        <button class="bg-blue-400 text-white cursor-pointer px-5 rounded-md py-1 focus:bg-red-500 transition duration-300 ease-in-out">
            focus (click)
        </button>
    </div>
    
    <div class="m-10">
        <button class="bg-blue-400 text-white cursor-pointer px-5 rounded-md py-1 
                    hover:bg-blue-500 
                    focus:outline-2 focus:outline-offset-2 focus:outline-blue-500
                    focus:bg-blue-500
                    active:bg-blue-700 
                    transition duration-300 ease-in-out">
            hover
        </button>
    </div>
</template>