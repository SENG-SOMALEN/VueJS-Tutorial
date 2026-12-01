<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import axios from 'axios'

import ProductCard from '../components/ProductCard.vue'
import FilterSidebar from '../components/FilterSidebar.vue'
import SearchBar from '../components/SearchBar.vue'
import Pagination from '../components/Pagination.vue'

const products = ref([])
const categories = ref([])
const loading = ref(false)

const selectedCategory = ref(null)
const search = ref('')
const debouncedSearch = ref('')
const sortBy = ref('newest')

const currentPage = ref(1)
const limit = ref(12)

const priceRange = ref({
  min: 0,
  max: 1000,
})

const mobileFilterOpen = ref(false)

let debounceTimeout = null

watch(search, (value) => {
  clearTimeout(debounceTimeout)

  debounceTimeout = setTimeout(() => {
    debouncedSearch.value = value
    currentPage.value = 1
  }, 300)
})

watch([selectedCategory, priceRange, sortBy], () => {
  currentPage.value = 1
})

const fetchProducts = async () => {
  try {
    loading.value = true

    const res = await axios.get(
      'https://api.escuelajs.co/api/v1/products'
    )

    products.value = res.data
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const res = await axios.get(
      'https://api.escuelajs.co/api/v1/categories'
    )

    categories.value = res.data
  } catch (error) {
    console.error(error)
  }
}

onMounted(async () => {
  await Promise.all([
    fetchProducts(),
    fetchCategories(),
  ])
})

const filteredProducts = computed(() => {
  let data = [...products.value]

  // category
  if (selectedCategory.value) {
    data = data.filter(
      (p) => p.category?.id === selectedCategory.value
    )
  }

  // search
  if (debouncedSearch.value) {
    data = data.filter((p) =>
      p.title
        .toLowerCase()
        .includes(debouncedSearch.value.toLowerCase())
    )
  }

  // price range
  data = data.filter(
    (p) =>
      p.price >= priceRange.value.min &&
      p.price <= priceRange.value.max
  )

  // sorting
  switch (sortBy.value) {
    case 'price-low':
      data.sort((a, b) => a.price - b.price)
      break

    case 'price-high':
      data.sort((a, b) => b.price - a.price)
      break

    case 'name':
      data.sort((a, b) => a.title.localeCompare(b.title))
      break

    default:
      data.reverse()
  }

  return data
})

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / limit.value)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * limit.value
  const end = start + limit.value

  return filteredProducts.value.slice(start, end)
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="sticky top-0 z-30 bg-white border-b">
      <div
        class="max-w-7xl mx-auto px-4 py-4 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between"
      >
        <h1 class="text-2xl font-bold">
          Modern Shop
        </h1>

        <SearchBar v-model="search" />

        <div class="flex gap-3">
          <select
            v-model="sortBy"
            class="border rounded-xl px-4 py-2 bg-white shadow-sm"
          >
            <option value="newest">Newest</option>
            <option value="price-low">
              Price: Low to High
            </option>
            <option value="price-high">
              Price: High to Low
            </option>
            <option value="name">Name</option>
          </select>

          <!-- Mobile filter button -->
          <button
            class="lg:hidden bg-black text-white px-4 rounded-xl"
            @click="mobileFilterOpen = true"
          >
            Filters
          </button>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-6">
      <div class="flex gap-6">
        <!-- Desktop Sidebar -->
        <aside class="hidden lg:block w-72">
          <FilterSidebar
            :categories="categories"
            v-model:selectedCategory="selectedCategory"
            v-model:priceRange="priceRange"
          />
        </aside>

        <!-- Mobile Drawer -->
        <transition name="fade">
          <div
            v-if="mobileFilterOpen"
            class="fixed inset-0 z-50 bg-black/40 lg:hidden"
          >
            <div
              class="absolute left-0 top-0 h-full w-72 bg-white p-5 overflow-y-auto"
            >
              <div class="flex justify-between items-center mb-4">
                <h2 class="font-bold text-lg">
                  Filters
                </h2>

                <button
                  @click="mobileFilterOpen = false"
                >
                  ✕
                </button>
              </div>

              <FilterSidebar
                :categories="categories"
                v-model:selectedCategory="selectedCategory"
                v-model:priceRange="priceRange"
              />
            </div>
          </div>
        </transition>

        <!-- Products -->
        <main class="flex-1">
          <!-- Loading -->
          <div
            v-if="loading"
            class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <div
              v-for="n in 8"
              :key="n"
              class="animate-pulse bg-white rounded-2xl p-4 shadow"
            >
              <div class="bg-gray-200 h-48 rounded-xl"></div>

              <div class="mt-4 h-4 bg-gray-200 rounded"></div>
              <div class="mt-2 h-4 w-1/2 bg-gray-200 rounded"></div>
            </div>
          </div>

          <!-- Empty -->
          <div
            v-else-if="paginatedProducts.length === 0"
            class="bg-white rounded-2xl p-12 text-center shadow"
          >
            <h2 class="text-2xl font-bold mb-2">
              No products found
            </h2>

            <p class="text-gray-500">
              Try adjusting your search or filters.
            </p>
          </div>

          <!-- Product Grid -->
          <div
            v-else
            class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <ProductCard
              v-for="product in paginatedProducts"
              :key="product.id"
              :product="product"
            />
          </div>

          <!-- Pagination -->
          <div class="mt-10">
            <Pagination
              :currentPage="currentPage"
              :totalPages="totalPages"
              @change-page="currentPage = $event"
            />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>