<template>
  <aside class="w-full rounded-3xl bg-white p-5 shadow-soft lg:w-72 lg:sticky lg:top-6 lg:self-start">
    <div class="mb-6">
      <h2 class="text-base font-semibold text-slate-900">Filters</h2>
      <p class="mt-2 text-sm text-slate-500">Search or filter products by category and price.</p>
    </div>

    <div class="space-y-6">
      <div>
        <h3 class="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Category</h3>
        <div class="max-h-72 overflow-y-auto pr-1">
          <ul class="space-y-2">
            <li>
              <button
                type="button"
                class="w-full rounded-3xl px-4 py-3 text-left text-sm font-medium transition hover:bg-slate-100"
                :class="{ 'bg-slate-100 text-slate-900': !selectedCategory }"
                @click="$emit('selectCategory', null)"
              >
                All categories
              </button>
            </li>
            <li v-for="category in categories" :key="category.id">
              <button
                type="button"
                class="w-full rounded-3xl px-4 py-3 text-left text-sm font-medium transition hover:bg-slate-100"
                :class="{ 'bg-slate-100 text-slate-900': selectedCategory === category.name }"
                @click="$emit('selectCategory', category.name)"
              >
                {{ category.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <h3 class="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Price range</h3>
        <div class="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          
          <div class="mb-4 flex flex-col items-center justify-center border-b border-slate-200 pb-3">
            <span class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Max Price Filter</span>
            <span class="text-2xl font-bold text-emerald-600">${{ currentPrice }}</span>
          </div>

          <div class="relative flex items-center mt-2">
            <input 
              type="range" 
              :min="minPrice" 
              :max="maxPrice" 
              :value="currentPrice"
              @input="$emit('updatePrice', Number($event.target.value))"
              class="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-emerald-500 focus:outline-none z-10 bg-transparent"
            />
            <div 
              class="absolute left-0 top-1/2 -translate-y-1/2 h-2 bg-emerald-500 rounded-full pointer-events-none"
              :style="{ width: `${priceProgress}%` }"
            ></div>
            <div class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-2 bg-slate-200 rounded-full pointer-events-none -z-10"></div>
          </div>

          <div class="mt-2 flex justify-between text-xs font-medium text-slate-400 px-1">
            <span>Min: ${{ minPrice }}</span>
            <span>Max: ${{ maxPrice }}</span>
          </div>
          
          <p class="mt-3 text-[11px] text-slate-400 text-center">Drag the slider to change maximum price.</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  categories: { type: Array, default: () => [] },
  selectedCategory: { type: String, default: null },
  minPrice: { type: Number, default: 1 },
  maxPrice: { type: Number, default: 100 },
  currentPrice: { type: Number, default: 40 }
})

const priceProgress = computed(() => {
  const range = props.maxPrice - props.minPrice
  if (range <= 0) return 100
  const value = ((props.currentPrice - props.minPrice) / range) * 100
  return Math.min(100, Math.max(0, Math.round(value)))
})
</script>