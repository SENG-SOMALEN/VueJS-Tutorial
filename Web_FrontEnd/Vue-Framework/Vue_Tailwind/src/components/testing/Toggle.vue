<template>
    <h1 class="text-4xl underline-offset-4">Toggle Show and Hide</h1>
    
    <form class="mt-6">
        <div class="flex p-1 border-2 border-gray-300 rounded-md ju w-fit justify-items-center align-items-center">
            
            <input :type="isShow? 'text' : 'password'" class="p-1 outline-0" placeholder="Password">
            
            <div class="flex">
                <button type="button" @click="showBtn">
                    <img v-if="isShow" width="18" class="cursor-pointer" src="https://img.icons8.com/ios/50/hide.png" alt="hide"/>
                    
                    <img v-else width="18" class="cursor-pointer" src="https://img.icons8.com/forma-light/24/visible.png" alt="visible"/>
                </button>
            </div>
        </div>
    </form>
</template>

<script setup>
    import { ref } from 'vue';

    const isShow = ref(false);

    const showBtn = ()=> {
        isShow.value = !isShow.value;
    }
</script>