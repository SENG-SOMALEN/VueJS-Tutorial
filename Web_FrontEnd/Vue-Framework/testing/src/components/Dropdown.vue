<template>
    <header class="bg-white text-gray-800 sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <nav class="font-sans relative flex items-center">
            <div class="flex justify-between w-full max-w-6xl mx-auto h-14 px-6 relative">

                <div class="flex items-center">

                    <a href="/" class="flex items-center text-gray-900">
                        <div>
                            <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
                                <rect x="0" y="0" width="13" height="13" fill="currentColor" />
                                <rect x="15" y="0" width="13" height="13" fill="currentColor" opacity="0.4" />
                                <rect x="0" y="15" width="13" height="13" fill="currentColor" opacity="0.4" />
                                <rect x="15" y="15" width="13" height="13" fill="currentColor" />
                            </svg>
                        </div>
                        <span class="ml-2 text-xl font-semibold">E-Com</span>
                    </a>

                    <ul class="flex items-center ml-5 space-x-5 font-sans text-sm font-semibold text-gray-600 h-full">
                        <li class="hover:text-black cursor-pointer transition-colors flex items-center h-full">Home</li>
                        
                        <div class="hover:text-black cursor-pointer transition-colors relative flex items-center h-full" 
                             @mouseenter="isDroodownShop = true" 
                             @mouseleave="isDroodownShop = false">
                            
                            <button class="hover__dropdown flex items-center bg-transparent border-0 outline-none text-gray-600 hover:text-black font-semibold">
                                Shop
                                <svg class="ml-1 transition-transform duration-200" :class="{ 'rotate-180': isDroodownShop }" width="10" height="10" viewBox="0 0 12 12" fill="none">
                                    <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                                </svg>
                            </button>

                            <transition name="dropdown-shop">
                                <div v-if="isDroodownShop" class="dropdown__shop-wrapper absolute left-0 z-40">
                                    <div class="bg-white text-gray-800 w-44 rounded-b-md shadow-xl border border-gray-100 p-3">
                                        <ul class="space-y-2 font-normal normal-case text-sm text-gray-500">
                                            <li><a href="#" class="block hover:text-black hover:font-medium transition-colors py-1">All Products</a></li>
                                            <li><a href="#" class="block hover:text-black hover:font-medium transition-colors py-1">Electronics</a></li>
                                            <li><a href="#" class="block hover:text-black hover:font-medium transition-colors py-1">Clothes</a></li>
                                            <li><a href="#" class="block hover:text-black hover:font-medium transition-colors py-1">Shoes</a></li>
                                            <li><a href="#" class="block hover:text-black hover:font-medium transition-colors py-1">Furniture</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </transition>
                        </div>
                        
                        <li class="hover:text-black cursor-pointer transition-colors flex items-center h-full">About</li>
                        <li class="hover:text-black cursor-pointer transition-colors flex items-center h-full">Contact</li>
                    </ul>
                </div>

                <div class="flex items-center space-x-5 text-gray-600">
                    <button @click="toggleSearch" class="hover:text-black transition-colors " aria-label="Search">
                        <svg width="19" height="19" viewBox="0 0 18 18" fill="none">
                            <circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5" />
                            <path d="M12.5 12.5L16 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                        </svg>
                    </button>

                    <a href="/wishlist" class="hover:text-black transition-colors" aria-label="Wishlist">
                        <svg width="19" height="19" viewBox="0 0 18 18" fill="none">
                            <path d="M9 15S2 10.5 2 6a4 4 0 017-2.65A4 4 0 0116 6c0 4.5-7 9-7 9z" stroke="currentColor"
                                stroke-width="1.5" stroke-linejoin="round" />
                        </svg>
                    </a>

                    <a href="/cart" class="hover:text-black transition-colors" aria-label="Cart">
                        <svg width="19" height="19" viewBox="0 0 18 18" fill="none">
                            <path d="M1 1h2.5l1.8 9h8.4l1.8-5H4.5" stroke="currentColor" stroke-width="1.5"
                                stroke-linecap="round" stroke-linejoin="round" />
                            <circle cx="7.5" cy="14.5" r="1" fill="currentColor" />
                            <circle cx="13.5" cy="14.5" r="1" fill="currentColor" />
                        </svg>
                    </a>

                    <div class="flex items-center space-x-3">
                        <button class="flex hover:text-black transition-colors" aria-label="Account">
                            <svg width="19" height="19" viewBox="0 0 18 18" fill="none">
                                <circle cx="9" cy="6" r="3.5" stroke="currentColor" stroke-width="1.5" />
                                <path d="M2 16c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" stroke-width="1.5"
                                    stroke-linecap="round" />
                            </svg>
                        </button>

                        <a href="/login"
                            class="flex items-center space-x-1 uppercase text-xs font-semibold text-white bg-blue-500 py-2 px-4 hover:bg-blue-600 transition duration-300 ease-in-out shadow-sm rounded-sm">
                            <span>Sign In</span>
                            <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" stroke-width="1.5"
                                    stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <transition name="search-slide">
                <div v-if="isSearchOpen" class="navbar__search-wrapper absolute left-0 right-0 z-40">
                    <div class="navbar__search-bar bg-white border-t border-b border-gray-200 flex items-center shadow-md w-full">
                        <div class="w-full max-w-6xl mx-auto flex items-center justify-between px-6 h-14">
                            <div class="flex items-center space-x-4 w-full">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" class="text-gray-500 flex-shrink-0">
                                    <circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5" />
                                    <path d="M12.5 12.5L16 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                                </svg>
                                
                                <input ref="searchInput"
                                    class="border-0 outline-none bg-transparent text-base text-gray-800 placeholder-gray-400 font-light w-full"
                                    type="text" placeholder="Search products, categories..." maxlength="100">
                            </div>

                            <button @click="isSearchOpen = false"
                                class="text-gray-400 hover:text-black transition-colors text-sm pl-4 flex-shrink-0">
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            </transition>
        </nav>
    </header>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';

const isSearchOpen = ref(false);
const isDroodownShop = ref(false);

const toggleSearch = () => {
    isSearchOpen.value = !isSearchOpen.value;
};

watch(isSearchOpen, async (val) => {
    if (val) {
        await nextTick();
        document.querySelector('input[type="text"]')?.focus();
    }
});
</script>

<style scoped>
/* =========== search style =============  */
.navbar__search-wrapper {
    top: 100%;
}

.search-slide-enter-active,
.search-slide-leave-active {
    transition: opacity 0.2s ease, max-height 0.25s ease;
    max-height: 56px;
    overflow: hidden;
}

.search-slide-enter-from,
.search-slide-leave-to {
    opacity: 0;
    max-height: 0;
}


/* =========== dropdown shop style =============  */
.dropdown__shop-wrapper {
    top: 100%;
    padding-top: 12px; 
}

.dropdown-shop-enter-active {
    transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.dropdown-shop-leave-active {
    transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-shop-enter-from,
.dropdown-shop-leave-to {
    opacity: 0;
    transform: translateY(10px);
}
</style>