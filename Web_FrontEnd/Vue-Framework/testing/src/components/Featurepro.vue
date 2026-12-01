<template>
  <!-- Feature Products -->
  <section class="relative bg-[#0f0f0f] overflow-hidden min-h-screen">
    <!-- Decorative background grid -->
    <div class="absolute inset-0 opacity-[0.04]"
      style="background-image: linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px); background-size: 60px 60px;">
    </div>

    <!-- Accent glow -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-[120px] opacity-20"
      style="background: radial-gradient(ellipse, #e8c97a 0%, transparent 70%);">
    </div>

    <div class="relative px-6 max-w-7xl mx-auto py-24">

      <!-- Section Header -->
      <div class="flex items-end justify-between mb-16">
        <div>
          <p class="text-[#e8c97a] text-xs tracking-[0.35em] uppercase font-medium mb-3">
            Curated Collection
          </p>
          <h2 class="text-white font-serif text-5xl md:text-6xl leading-[1.1] tracking-tight">
            Featured<br />
            <span class="italic text-[#e8c97a]">Products</span>
          </h2>
        </div>
        <BaseButton
          label="View All"
          class="hidden md:flex py-4 px-10 border border-[#e8c97a]/40 text-[#e8c97a] text-sm tracking-[0.2em] uppercase hover:bg-[#e8c97a] hover:text-[#0f0f0f] transition-all duration-300"
        />
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
        <article
          v-for="(product, i) in products"
          :key="product.id"
          class="group relative bg-[#0f0f0f] cursor-pointer overflow-hidden"
          :class="i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''"
        >
          <!-- Product Image -->
          <div class="relative overflow-hidden"
            :class="i === 0 ? 'aspect-[4/3]' : 'aspect-square'">
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 grayscale group-hover:grayscale-0"
            />
            <!-- Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent opacity-80"></div>

            <!-- Badge -->
            <span v-if="product.badge"
              class="absolute top-4 left-4 bg-[#e8c97a] text-[#0f0f0f] text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1">
              {{ product.badge }}
            </span>

            <!-- Quick action -->
            <button
              class="absolute top-4 right-4 w-9 h-9 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-white hover:text-[#0f0f0f] transition-all duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </button>
          </div>

          <!-- Product Info -->
          <div class="p-6 flex items-end justify-between">
            <div>
              <p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-1">
                {{ product.category }}
              </p>
              <h3 class="text-white font-serif text-lg leading-tight group-hover:text-[#e8c97a] transition-colors duration-200">
                {{ product.name }}
              </h3>
            </div>
            <div class="text-right">
              <p v-if="product.originalPrice" class="text-white/30 text-xs line-through mb-0.5">
                ${{ product.originalPrice }}
              </p>
              <p class="text-[#e8c97a] font-medium text-lg">${{ product.price }}</p>
            </div>
          </div>

          <!-- Add to cart bar (hover reveal) -->
          <div
            class="absolute bottom-0 left-0 right-0 bg-[#e8c97a] text-[#0f0f0f] text-[11px] font-bold tracking-[0.3em] uppercase py-3 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            Add to Cart
          </div>
        </article>
      </div>

      <!-- Mobile CTA -->
      <div class="text-center mt-10 md:hidden">
        <BaseButton
          label="View All Products"
          class="w-full py-4 border border-[#e8c97a]/40 text-[#e8c97a] text-sm tracking-[0.2em] uppercase hover:bg-[#e8c97a] hover:text-[#0f0f0f] transition-all duration-300"
        />
      </div>

    </div>
  </section>
</template>

<script setup>
// import BaseButton from '../ui/BaseButton.vue';

const products = [
  {
    id: 1,
    name: 'Meridian Leather Tote',
    category: 'Bags',
    price: '289',
    originalPrice: null,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
  },
  {
    id: 2,
    name: 'Obsidian Watch',
    category: 'Accessories',
    price: '540',
    originalPrice: '680',
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
  },
  {
    id: 3,
    name: 'Cord Linen Shirt',
    category: 'Apparel',
    price: '145',
    originalPrice: null,
    badge: null,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
  },
  {
    id: 4,
    name: 'Arcadia Sneakers',
    category: 'Footwear',
    price: '195',
    originalPrice: '240',
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  },
];
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');

h2, h3 {
  font-family: 'Playfair Display', serif;
}
</style>