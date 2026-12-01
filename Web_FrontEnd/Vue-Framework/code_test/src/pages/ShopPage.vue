<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start">
      <FilterSidebar
        :categories="categories"
        :selectedCategory="selectedCategory"
        :minPrice="minPrice"
        :maxPrice="maxPrice"
        :currentPrice="priceFilter"
        @selectCategory="handleCategorySelect"
        @updatePrice="handlePriceUpdate"
      />

      <section class="flex-1">
        <div class="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-sm text-slate-500">Shop our latest curated collection</p>
            <h1 class="text-3xl font-semibold text-slate-900">Ecommerce Shop</h1>
          </div>
          <SearchBar :modelValue="searchQuery" @update:modelValue="handleSearch" />
        </div>

        <div class="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div class="space-y-2">
            <p class="text-sm text-slate-500">Showing</p>
            <h2 class="text-xl font-semibold text-slate-900">{{ filteredProducts.length }} products</h2>
          </div>
          
          <div class="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <div class="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 border border-slate-200">
              <label for="sortSelect" class="font-medium text-slate-500">Sort:</label>
              <select 
                id="sortSelect"
                :value="sortOrder" 
                @change="handleSortChange($event.target.value)"
                class="bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer pr-2"
              >
                <option value="default">Recommended</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
            
            <span class="rounded-full bg-slate-100 px-4 py-2 border border-slate-200">
              Category: <span class="font-semibold text-slate-900">{{ categoryLabel }}</span>
            </span>
          </div>
        </div>

        <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <ProductCard
            v-for="product in paginatedProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <div class="mt-8">
          <Pagination
            :currentPage="currentPage"
            :totalPages="totalPages"
            @pageChange="currentPage = $event"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import FilterSidebar from '../components/FilterSidebar.vue'
import SearchBar from '../components/SearchBar.vue'
import Pagination from '../components/Pagination.vue'
import { sampleProducts } from '../data/sampleProducts.js'

const products = ref([])
const categories = ref([])
const selectedCategory = ref(null)
const searchQuery = ref('')
const sortOrder = ref('default')
const currentPage = ref(1)
const pageSize = ref(9)
const priceFilter = ref(100) // កម្រិតត្រឹម $100
const isLoading = ref(true)
const errorMessage = ref('')

const fetchProducts = async () => {
  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/products')
    const data = await response.json()
    products.value = Array.isArray(data) ? data : sampleProducts
  } catch (error) {
    products.value = sampleProducts
    errorMessage.value = 'Unable to load API data. Showing sample products.'
  } finally {
    isLoading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/categories')
    const data = await response.json()
    categories.value = Array.isArray(data) ? data : []
  } catch {
    categories.value = []
  }
}

onMounted(async () => {
  await Promise.all([fetchProducts(), fetchCategories()])
})

const filteredProducts = computed(() => {
  let result = [...products.value]
  if (selectedCategory.value) {
    result = result.filter((product) => product.category?.name === selectedCategory.value)
  }
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter((product) =>
      product.title.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category?.name.toLowerCase().includes(query)
    )
  }
  
  // Filter តាមតម្លៃ $100
  result = result.filter((product) => product.price <= priceFilter.value)

  if (sortOrder.value === 'low') {
    result.sort((a, b) => a.price - b.price)
  }
  if (sortOrder.value === 'high') {
    result.sort((a, b) => b.price - a.price)
  }
  return result
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize.value)))

const minPrice = computed(() => {
  const prices = products.value.map((product) => product.price)
  const realMin = prices.length ? Math.min(...prices) : 1
  return realMin <= 0 ? 1 : realMin 
})

const maxPrice = computed(() => {
  return 100 // បង្ខំត្រឹម $100 ជានិច្ច
})

watch(products, () => {
  if (products.value.length > 0) {
    priceFilter.value = 40
  }
}, { immediate: true })

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredProducts.value.slice(start, start + pageSize.value)
})

watch(searchQuery, () => { currentPage.value = 1 })
watch(selectedCategory, () => { currentPage.value = 1 })
watch(sortOrder, () => { currentPage.value = 1 })

const handleCategorySelect = (category) => {
  selectedCategory.value = category
}

const handlePriceUpdate = (value) => {
  priceFilter.value = value
  currentPage.value = 1
}

const handleSortChange = (order) => {
  sortOrder.value = order
}

const handleSearch = (value) => {
  searchQuery.value = value
}

const categoryLabel = computed(() => selectedCategory.value || 'All')
</script>