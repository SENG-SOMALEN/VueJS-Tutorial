<script setup>
import { ref, onMounted, watch } from 'vue'

// 1. ទិន្នន័យផលិតផលគំរូ (Mock Products)
const products = ref([
  { id: 1, name: 'Wireless Headphones', price: 99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
  { id: 2, name: 'Smart Watch Series 9', price: 299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: 3, name: 'Mechanical Keyboard', price: 129, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
  { id: 4, name: 'Leather Backpack', price: 79, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500' },
])

// បញ្ជី Wishlist
const wishlist = ref([])

// 2. ទាញយកទិន្នន័យពី LocalStorage ពេល Component ចាប់ផ្តើមដំណើរការ
onMounted(() => {
  const savedWishlist = localStorage.getItem('user_wishlist')
  if (savedWishlist) {
    wishlist.value = JSON.parse(savedWishlist)
  }
})

// 3. រក្សាទុកក្នុង LocalStorage រាល់ពេលមានការផ្លាស់ប្តូរក្នុង Wishlist
watch(wishlist, (newWishlist) => {
  localStorage.setItem('user_wishlist', JSON.stringify(newWishlist))
}, { deep: true })

// 4. Function សម្រាប់ឆែកថាផលិតផលហ្នឹងមានក្នុង Wishlist ហើយឬនៅ
const isInWishlist = (productId) => {
  return wishlist.value.some(item => item.id === productId)
}

// 5. Function សម្រាប់បន្ថែម ឬលុបចេញពី Wishlist (Toggle)
const toggleWishlist = (product) => {
  const index = wishlist.value.findIndex(item => item.id === product.id)
  if (index === -1) {
    // បើមិនទាន់មាន -> បន្ថែមចូល (Add Favorite)
    wishlist.value.push(product)
  } else {
    // បើមានហើយ -> លុបចេញ (Remove Favorite)
    wishlist.value.splice(index, 1)
  }
}

// 6. Function សម្រាប់លុបចេញពីទំព័រ Wishlist ដោយផ្ទាល់
const removeFromWishlist = (productId) => {
  wishlist.value = wishlist.value.filter(item => item.id !== productId)
}
</script>


<template>
  <div class="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-6xl mx-auto">
      
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Our Products</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div v-for="product in products" :key="product.id" class="bg-white rounded-xl shadow-sm overflow-hidden relative group border border-gray-100">
          <img :source="product.image" :alt="product.name" class="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
          
          <button @click="toggleWishlist(product)" class="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition">
            <svg xmlns="http://www.w3.org/2000/svg" :class="isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-400'" class="h-6 w-6 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <div class="p-4">
            <h3 class="font-semibold text-gray-700 truncate">{{ product.name }}</h3>
            <p class="text-gray-900 font-bold mt-1">${{ product.price }}</p>
          </div>
        </div>
      </div>

      <hr class="border-gray-200 my-10" />

      <div class="flex items-center gap-2 mb-6">
        <span class="text-2xl">❤️</span>
        <h2 class="text-2xl font-bold text-gray-800">My Wishlist ({{ wishlist.length }})</h2>
      </div>

      <div v-if="wishlist.length === 0" class="bg-white text-center py-12 rounded-xl shadow-sm border border-dashed border-gray-300">
        <span class="text-5xl block mb-4">🛒</span>
        <p class="text-gray-500 text-lg">Your wishlist is empty.</p>
        <p class="text-gray-400 text-sm mt-1">Tap the heart icon on products to save them here.</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="item in wishlist" :key="item.id" class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col justify-between">
          <div>
            <img :source="item.image" :alt="item.name" class="w-full h-40 object-cover" />
            <div class="p-4">
              <h3 class="font-semibold text-gray-700 truncate">{{ item.name }}</h3>
              <p class="text-red-500 font-bold mt-1">${{ item.price }}</p>
            </div>
          </div>
          
          <div class="p-4 pt-0">
            <button @click="removeFromWishlist(item.id)" class="w-full text-center text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 py-2 rounded-lg transition">
              Remove Item
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>