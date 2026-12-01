<script setup>
const props = defineProps({
  categories: Array,
  selectedCategory: String,
  priceRange: Object,
})

const emit = defineEmits([
  'update:selectedCategory',
  'update:priceRange',
])

const updateMin = (e) => {
  emit('update:priceRange', {
    ...props.priceRange,
    min: Number(e.target.value),
  })
}

const updateMax = (e) => {
  emit('update:priceRange', {
    ...props.priceRange,
    max: Number(e.target.value),
  })
}
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm p-5">
    <h2 class="font-bold text-lg mb-4">
      Filters
    </h2>

    <!-- Categories -->
    <div class="mb-6">
      <h3 class="font-semibold mb-3">
        Categories
      </h3>

      <div class="space-y-2 max-h-64 overflow-y-auto">

        <!-- ALL -->
        <button
          class="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          :class="{
            'bg-black text-white': selectedCategory === null,
          }"
          @click="$emit('update:selectedCategory', null)"
        >
          All
        </button>

        <!-- CATEGORY -->
        <button
          v-for="category in categories"
          :key="category.id"
          class="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          :class="{
            'bg-black text-white':
              selectedCategory === category.name,
          }"
          @click="$emit('update:selectedCategory', category.name)"
        >
          {{ category.name }}
        </button>

      </div>
    </div>

    <!-- Price -->
    <div>
      <h3 class="font-semibold mb-3">
        Price Range
      </h3>

      <div class="space-y-3">
        <input
          type="number"
          placeholder="Min"
          :value="priceRange.min"
          @input="updateMin"
          class="w-full border rounded-xl px-3 py-2"
        />

        <input
          type="number"
          placeholder="Max"
          :value="priceRange.max"
          @input="updateMax"
          class="w-full border rounded-xl px-3 py-2"
        />
      </div>
    </div>
  </div>
</template>