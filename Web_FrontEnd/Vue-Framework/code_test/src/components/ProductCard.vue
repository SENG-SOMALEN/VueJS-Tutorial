<template>
  <article class="rounded-[28px] border border-slate-200 bg-white p-5 shadow-soft card-hover hover:border-transparent">
    <div class="relative overflow-hidden rounded-3xl bg-slate-100">
      <img
        :src="product.images?.[0] || placeholder"
        :alt="product.title"
        class="h-64 w-full object-cover transition duration-300 ease-in-out hover:scale-105"
      />
      <div class="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow">
        {{ product.category?.name || 'Product' }}
      </div>
    </div>

    <div class="mt-5 space-y-4">
      <div class="flex items-center justify-between gap-3">
        <h3 class="text-lg font-semibold text-slate-900">{{ product.title }}</h3>
        <span class="rounded-full bg-blue-500 px-3 py-1 text-sm font-semibold text-white">${{ product.price.toFixed(2) }}</span>
      </div>
      <p class="mt-4 text-sm leading-6 text-slate-600 line-clamp-2">{{ product.description }}</p>
      <div class="flex items-center gap-2 text-amber-500">
        <template v-for="star in 5" :key="star">
          <span v-if="star <= Math.round(product.rating?.rate || 0)">★</span>
          <span v-else>☆</span>
        </template>
        <span class="text-sm text-slate-500">({{ product.rating?.count || 0 }})</span>
      </div>
      <button class="w-full rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
        Add to cart
      </button>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})
const placeholder = 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'
</script>
