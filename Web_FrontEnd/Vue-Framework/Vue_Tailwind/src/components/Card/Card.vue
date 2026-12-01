<template>
    <div class="bg-gray-300 max-w-6xl mx-auto px-4 py-4">
        <div class="rounded-3xl p-[7px] bg-gray-900 w-fit">
            <div class="bg-white w-full rounded-2xl px-5">
                <img class="w-[150px] rounded-2xl" :src="nike1" alt="image">
            </div>
            <!-- body Card -->
            <div class="text-white p-2">
                <h1 class="text-xl">Air Force 1</h1>
                <p class="text-gray-400">nike</p>
                <div class="flex justify-between items-center">
                    <p class="text-3xl font-bold">59$</p>
                    <div>
                        <button class="bg-amber-50 rounded-[14px] p-2 cursor-pointer">
                            <img :src="iconlove" alt="" width="28">
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import nike1 from '../../assets/productImg/nike-air1.png';
    import iconlove from '../../assets/icons8-shopping-cart-48.png'
</script>
