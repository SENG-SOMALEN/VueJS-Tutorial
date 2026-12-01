<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: Object,
})

const rating = computed(() => {
  return Math.floor(Math.random() * 5) + 1
})
</script>

<template>
  <div
    class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition duration-300 group"
  >
    <div class="relative overflow-hidden">
      <img
        :src="product.images?.[0]"
        :alt="product.title"
        class="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
      />

      <div
        class="absolute top-3 left-3 bg-black text-white text-sm px-3 py-1 rounded-full"
      >
        ${{ product.price }}
      </div>
    </div>

    <div class="p-4">
      <p class="text-sm text-gray-500 mb-1">
        {{ product.category?.name }}
      </p>

      <h3 class="font-semibold line-clamp-2 min-h-[48px]">
        {{ product.title }}
      </h3>

      <!-- Rating -->
      <div class="flex items-center gap-1 mt-3">
        <span
          v-for="star in 5"
          :key="star"
          class="text-yellow-400"
        >
          {{ star <= rating ? '★' : '☆' }}
        </span>
      </div>
    </div>
  </div>
</template>