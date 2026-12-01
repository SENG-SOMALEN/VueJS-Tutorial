<template>
  <!-- ============================================================
       HomePage.vue — Full Single-File Component
       Vue 3 Composition API + Tailwind CSS
       Aesthetic: Editorial Luxury · Deep Navy + Warm Gold
  ============================================================ -->
  <div class="hp-root" style="font-family: 'Cormorant Garamond', Georgia, serif; background: #0a0e1a; color: #f0ece2;">

    <!-- ─────────────────────────────────────────────────────────
         1. HERO BANNER
    ───────────────────────────────────────────────────────────── -->
    <section class="hero relative overflow-hidden min-h-screen flex items-center">
      <!-- Animated gradient mesh background -->
      <div class="absolute inset-0 hero-bg"></div>
      <!-- Decorative grid overlay -->
      <div class="absolute inset-0 grid-overlay pointer-events-none"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 w-full py-24 flex flex-col lg:flex-row items-center gap-16">

        <!-- Left: Copy -->
        <div class="flex-1 space-y-8 text-center lg:text-left">
          <p class="eyebrow tracking-[0.3em] text-xs uppercase" style="color:#c9a84c; font-family:'DM Mono',monospace;">
            New Season Collection
          </p>
          <h1 class="hero-title text-6xl md:text-7xl xl:text-8xl font-light leading-none" style="color:#f0ece2;">
            Curated<br>
            <em class="italic" style="color:#c9a84c;">Luxury</em><br>
            Awaits You
          </h1>
          <p class="text-base md:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed" style="color:#9a9580; font-family:'DM Sans',sans-serif;">
            Discover handpicked products that define modern elegance. From timeless classics to bold statements — every piece tells a story.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button class="hp-btn-primary px-10 py-4 text-sm tracking-widest uppercase transition-all duration-300"
                    style="font-family:'DM Mono',monospace; background:#c9a84c; color:#0a0e1a;">
              Shop Now
            </button>
            <button class="hp-btn-ghost px-10 py-4 text-sm tracking-widest uppercase border transition-all duration-300"
                    style="font-family:'DM Mono',monospace; border-color:#c9a84c; color:#c9a84c;">
              View Lookbook
            </button>
          </div>
          <!-- Stats bar -->
          <div class="flex gap-8 justify-center lg:justify-start pt-4">
            <div v-for="stat in heroStats" :key="stat.label" class="text-center lg:text-left">
              <p class="text-2xl font-light" style="color:#c9a84c;">{{ stat.value }}</p>
              <p class="text-xs tracking-widest uppercase mt-1" style="color:#9a9580; font-family:'DM Mono',monospace;">{{ stat.label }}</p>
            </div>
          </div>
        </div>

        <!-- Right: Hero image mosaic -->
        <div class="flex-1 relative hero-mosaic">
          <div class="mosaic-frame">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80"
              alt="Featured collection"
              class="mosaic-main rounded-sm object-cover w-full h-[480px] lg:h-[560px]"
              style="filter: saturate(0.85) contrast(1.05);"
            />
            <!-- Floating accent card -->
            <div class="accent-card absolute bottom-8 -left-8 p-4 rounded-sm shadow-2xl"
                 style="background:#0d1225; border:1px solid #c9a84c33; backdrop-filter:blur(12px);">
              <p class="text-xs tracking-widest uppercase mb-1" style="color:#c9a84c; font-family:'DM Mono',monospace;">Today's Pick</p>
              <p class="text-sm font-light" style="color:#f0ece2;">Premium Lifestyle Goods</p>
              <div class="flex gap-1 mt-2">
                <span v-for="i in 5" :key="i" style="color:#c9a84c; font-size:10px;">★</span>
              </div>
            </div>
            <!-- Decorative ring -->
            <div class="absolute -top-4 -right-4 w-24 h-24 rounded-full border-2 opacity-30" style="border-color:#c9a84c;"></div>
          </div>
        </div>
      </div>

      <!-- Scroll cue -->
      <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span class="text-xs tracking-widest uppercase" style="font-family:'DM Mono',monospace; color:#9a9580;">Scroll</span>
        <div class="scroll-line w-px h-12" style="background: linear-gradient(to bottom, #c9a84c, transparent);"></div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         2. FEATURED PRODUCTS
    ───────────────────────────────────────────────────────────── -->
    <section class="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
      <SectionHeader label="Handpicked Selection" title="Featured Products" />

      <!-- Loading State -->
      <div v-if="loadingProducts" class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        <div v-for="i in 4" :key="i" class="skeleton-card rounded-sm h-80 animate-pulse" style="background:#141828;"></div>
      </div>

      <!-- Error State -->
      <div v-else-if="errorProducts" class="mt-12 text-center py-16 rounded-sm" style="background:#141828; color:#c9a84c;">
        <p style="font-family:'DM Mono',monospace; font-size:0.75rem; letter-spacing:0.2em;">⚠ UNABLE TO LOAD PRODUCTS</p>
        <p class="mt-2 text-sm" style="color:#9a9580; font-family:'DM Sans',sans-serif;">{{ errorProducts }}</p>
        <button @click="fetchProducts" class="mt-4 px-6 py-2 text-xs tracking-widest uppercase border transition-all"
                style="border-color:#c9a84c; color:#c9a84c; font-family:'DM Mono',monospace;">Retry</button>
      </div>

      <!-- Products Grid -->
      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <div class="text-center mt-14">
        <button class="hp-btn-ghost px-12 py-4 text-xs tracking-widest uppercase border transition-all duration-300"
                style="font-family:'DM Mono',monospace; border-color:#c9a84c33; color:#9a9580;">
          View All Products →
        </button>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         3. CATEGORIES
    ───────────────────────────────────────────────────────────── -->
    <section class="py-24 px-6 lg:px-16" style="background:#07091200;">
      <div class="max-w-7xl mx-auto">
        <SectionHeader label="Browse By" title="Shop Categories" />

        <div v-if="loadingCategories" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
          <div v-for="i in 5" :key="i" class="animate-pulse rounded-sm h-48" style="background:#141828;"></div>
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
          <div
            v-for="(cat, idx) in displayCategories"
            :key="cat.id"
            class="category-block relative overflow-hidden rounded-sm cursor-pointer group"
            :class="idx === 0 ? 'col-span-2 md:col-span-1 lg:col-span-2' : ''"
            style="height:220px;"
          >
            <img
              :src="getCategoryImage(cat)"
              :alt="cat.name"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              style="filter:saturate(0.7) brightness(0.5);"
            />
            <div class="absolute inset-0 category-overlay transition-opacity duration-300"></div>
            <div class="absolute inset-0 flex flex-col justify-end p-5">
              <p class="text-xs tracking-widest uppercase mb-1" style="color:#c9a84c; font-family:'DM Mono',monospace;">
                Shop
              </p>
              <h3 class="text-lg font-light text-white leading-tight">{{ cat.name }}</h3>
            </div>
            <!-- Hover border accent -->
            <div class="absolute inset-0 border border-transparent group-hover:border-yellow-600/40 transition-all duration-300 rounded-sm pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         4. FLASH SALE
    ───────────────────────────────────────────────────────────── -->
    <section class="py-24 px-6 lg:px-16" style="background: linear-gradient(135deg, #0d1225 0%, #0a0e1a 60%, #120e06 100%);">
      <div class="max-w-7xl mx-auto">
        <!-- Header + Countdown -->
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <p class="eyebrow tracking-[0.3em] text-xs uppercase mb-2" style="color:#c9a84c; font-family:'DM Mono',monospace;">
              Limited Time
            </p>
            <h2 class="text-4xl md:text-5xl font-light" style="color:#f0ece2;">Flash Sale</h2>
          </div>
          <!-- Countdown Timer -->
          <div class="flex gap-3">
            <CountdownUnit :value="countdown.hours" label="Hours" />
            <span class="text-3xl font-light self-center" style="color:#c9a84c;">:</span>
            <CountdownUnit :value="countdown.minutes" label="Mins" />
            <span class="text-3xl font-light self-center" style="color:#c9a84c;">:</span>
            <CountdownUnit :value="countdown.seconds" label="Secs" />
          </div>
        </div>

        <!-- Horizontal scrollable products -->
        <div class="flash-scroll-track overflow-x-auto pb-6 -mx-6 px-6">
          <div class="flex gap-5" style="width: max-content;">
            <div
              v-for="product in flashSaleProducts"
              :key="product.id"
              class="flash-card relative rounded-sm overflow-hidden flex-shrink-0 group cursor-pointer"
              style="width: 220px; background:#141828; border:1px solid #1e2440;"
            >
              <div class="relative overflow-hidden" style="height:200px;">
                <img
                  :src="getProductImage(product)"
                  :alt="product.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style="filter:saturate(0.8);"
                />
                <!-- Discount badge -->
                <div class="absolute top-3 left-3 px-2 py-1 text-xs font-bold"
                     style="background:#c9a84c; color:#0a0e1a; font-family:'DM Mono',monospace;">
                  -{{ getDiscount() }}%
                </div>
              </div>
              <div class="p-4">
                <p class="text-xs truncate mb-1" style="color:#9a9580; font-family:'DM Sans',sans-serif;">{{ product.category?.name || 'General' }}</p>
                <h4 class="text-sm font-light truncate" style="color:#f0ece2;">{{ product.title }}</h4>
                <div class="flex items-center gap-2 mt-2">
                  <span class="text-base font-medium" style="color:#c9a84c;">${{ discountedPrice(product.price) }}</span>
                  <span class="text-xs line-through" style="color:#9a9580;">${{ product.price }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         5. NEW ARRIVALS
    ───────────────────────────────────────────────────────────── -->
    <section class="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
      <SectionHeader label="Just In" title="New Arrivals" />

      <div v-if="loadingProducts" class="mt-12 flex gap-6 overflow-hidden">
        <div v-for="i in 4" :key="i" class="animate-pulse rounded-sm h-72 flex-1" style="background:#141828; min-width:200px;"></div>
      </div>

      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        <div
          v-for="(product, idx) in newArrivals"
          :key="product.id"
          class="arrival-card relative overflow-hidden rounded-sm group cursor-pointer"
          :class="idx === 0 ? 'col-span-2 row-span-2' : ''"
          :style="idx === 0 ? 'height:400px' : 'height:190px'"
          style="background:#141828;"
        >
          <img
            :src="getProductImage(product)"
            :alt="product.title"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style="filter:saturate(0.8) brightness(0.7);"
          />
          <div class="absolute inset-0 flex flex-col justify-end p-5"
               style="background: linear-gradient(to top, rgba(10,14,26,0.9) 0%, transparent 60%);">
            <span class="text-xs tracking-widest uppercase mb-1" style="color:#c9a84c; font-family:'DM Mono',monospace;">New</span>
            <h3 class="font-light truncate" :class="idx === 0 ? 'text-lg' : 'text-sm'" style="color:#f0ece2;">{{ product.title }}</h3>
            <p class="text-sm mt-1" style="color:#c9a84c;">${{ product.price }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         6. TESTIMONIALS  
    ───────────────────────────────────────────────────────────── -->
    <section class="py-24 px-6 lg:px-16" style="background:#07091a; border-top:1px solid #1e2440; border-bottom:1px solid #1e2440;">
      <div class="max-w-7xl mx-auto">
        <SectionHeader label="What They Say" title="Client Stories" />

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div
            v-for="(review, idx) in testimonials"
            :key="idx"
            class="testimonial-card p-8 rounded-sm relative overflow-hidden"
            style="background:#0d1225; border:1px solid #1e2440;"
          >
            <!-- Decorative quote mark -->
            <div class="absolute top-4 right-6 text-6xl font-serif leading-none pointer-events-none" style="color:#c9a84c18;">"</div>
            <!-- Stars -->
            <div class="flex gap-1 mb-5">
              <span v-for="s in 5" :key="s" :style="{ color: s <= review.rating ? '#c9a84c' : '#2a2e45' }">★</span>
            </div>
            <p class="text-sm leading-relaxed mb-6 italic" style="color:#9a9580; font-family:'DM Sans',sans-serif;">"{{ review.text }}"</p>
            <div class="flex items-center gap-3">
              <img :src="review.avatar" :alt="review.name" class="w-10 h-10 rounded-full object-cover" class="w-10 h-10 rounded-full object-cover"" />
              <div>
                <p class="text-sm font-medium" style="color:#f0ece2;">{{ review.name }}</p>
                <p class="text-xs" style="color:#9a9580; font-family:'DM Mono',monospace;">{{ review.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         7. NEWSLETTER
    ───────────────────────────────────────────────────────────── -->
    <section class="py-28 px-6 lg:px-16 relative overflow-hidden" style="background:linear-gradient(135deg,#0d1225,#0a0e1a);">
      <!-- Background decoration -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-0 left-0 w-96 h-96 rounded-full opacity-5" style="background:#c9a84c; filter:blur(80px); transform:translate(-30%,-30%);"></div>
        <div class="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-5" style="background:#c9a84c; filter:blur(80px); transform:translate(30%,30%);"></div>
      </div>

      <div class="relative z-10 max-w-2xl mx-auto text-center">
        <p class="tracking-[0.3em] text-xs uppercase mb-4" style="color:#c9a84c; font-family:'DM Mono',monospace;">Stay Connected</p>
        <h2 class="text-4xl md:text-5xl font-light mb-4" style="color:#f0ece2;">Exclusive Access,<br><em class="italic">Delivered Daily</em></h2>
        <p class="text-sm mb-10 leading-relaxed" style="color:#9a9580; font-family:'DM Sans',sans-serif;">
          Subscribe for curated drops, early access to new collections, and member-only offers. No spam — only the good stuff.
        </p>

        <form @submit.prevent="handleSubscribe" class="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            v-model="emailInput"
            type="email"
            required
            placeholder="your@email.com"
            class="flex-1 px-6 py-4 text-sm outline-none bg-transparent border"
            style="border-color:#1e2440; color:#f0ece2; font-family:'DM Sans',sans-serif; background:#0d1225;"
          />
          <button
            type="submit"
            class="px-8 py-4 text-xs tracking-widest uppercase font-medium whitespace-nowrap transition-all duration-300 hp-subscribe-btn"
            style="background:#c9a84c; color:#0a0e1a; font-family:'DM Mono',monospace;"
          >
            {{ subscribeSuccess ? '✓ Subscribed!' : 'Subscribe' }}
          </button>
        </form>
        <p class="mt-4 text-xs" style="color:#4a4e65; font-family:'DM Mono',monospace;">Unsubscribe at any time · No spam guaranteed</p>
      </div>
    </section>

    <!-- ─────────────────────────────────────────────────────────
         8. FOOTER
    ───────────────────────────────────────────────────────────── -->
    <footer class="pt-20 pb-10 px-6 lg:px-16" style="background:#050710; border-top:1px solid #1e2440;">
      <div class="max-w-7xl mx-auto">
        <!-- Top grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <!-- Brand -->
          <div class="col-span-2 md:col-span-1">
            <p class="text-2xl font-light mb-4" style="color:#f0ece2; letter-spacing:0.1em;">
              ÆST<span style="color:#c9a84c;">HÉ</span>
            </p>
            <p class="text-xs leading-relaxed mb-6" style="color:#9a9580; font-family:'DM Sans',sans-serif;">
              Curating exceptional products for discerning tastes since 2021.
            </p>
            <!-- Social icons -->
            <div class="flex gap-4">
              <a v-for="social in socials" :key="social.name" href="#"
                 class="w-9 h-9 flex items-center justify-center border transition-all duration-300 hover:border-yellow-600 hover:text-yellow-500 text-xs"
                 style="border-color:#1e2440; color:#9a9580; font-family:'DM Mono',monospace;">
                {{ social.icon }}
              </a>
            </div>
          </div>

          <!-- Nav columns -->
          <div v-for="col in footerLinks" :key="col.title">
            <h4 class="text-xs tracking-[0.3em] uppercase mb-5" style="color:#c9a84c; font-family:'DM Mono',monospace;">{{ col.title }}</h4>
            <ul class="space-y-3">
              <li v-for="link in col.links" :key="link">
                <a href="#" class="text-sm transition-colors duration-200 hover:text-yellow-500"
                   style="color:#9a9580; font-family:'DM Sans',sans-serif;">{{ link }}</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t mb-8" style="border-color:#1e2440;"></div>

        <!-- Bottom bar -->
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-xs" style="color:#4a4e65; font-family:'DM Mono',monospace;">
            © {{ new Date().getFullYear() }} ÆSTHÉ. All rights reserved.
          </p>
          <div class="flex gap-6">
            <a v-for="legal in ['Privacy Policy','Terms of Use','Cookie Settings']" :key="legal" href="#"
               class="text-xs transition-colors duration-200 hover:text-yellow-500"
               style="color:#4a4e65; font-family:'DM Mono',monospace;">{{ legal }}</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
/**
 * HomePage.vue
 * Vue 3 Composition API · Tailwind CSS · Fetch API
 *
 * Sections:
 *  1. Hero Banner
 *  2. Featured Products
 *  3. Categories
 *  4. Flash Sale (countdown timer)
 *  5. New Arrivals
 *  6. Testimonials
 *  7. Newsletter
 *  8. Footer
 */

import { ref, computed, onMounted, onUnmounted } from 'vue'

// ── API ──────────────────────────────────────────────────────────
const API_URL = 'https://api.escuelajs.co/api/v1/products'
const CATEGORIES_URL = 'https://api.escuelajs.co/api/v1/categories'
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=60'

// ── PRODUCTS state ────────────────────────────────────────────────
const allProducts     = ref([])
const loadingProducts = ref(true)
const errorProducts   = ref(null)

// ── CATEGORIES state ──────────────────────────────────────────────
const categories       = ref([])
const loadingCategories = ref(true)

// ── NEWSLETTER ────────────────────────────────────────────────────
const emailInput      = ref('')
const subscribeSuccess = ref(false)

// ── COUNTDOWN ─────────────────────────────────────────────────────
const countdown = ref({ hours: 5, minutes: 42, seconds: 17 })
let countdownTimer = null

// ─────────────────────────────────────────────────────────────────
// FETCH PRODUCTS
// ─────────────────────────────────────────────────────────────────
async function fetchProducts() {
  loadingProducts.value = true
  errorProducts.value   = null
  try {
    const res  = await fetch(`${API_URL}?limit=20&offset=0`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    allProducts.value = data
  } catch (err) {
    errorProducts.value = err.message || 'Failed to fetch products.'
  } finally {
    loadingProducts.value = false
  }
}

// ─────────────────────────────────────────────────────────────────
// FETCH CATEGORIES
// ─────────────────────────────────────────────────────────────────
async function fetchCategories() {
  loadingCategories.value = true
  try {
    const res  = await fetch(`${CATEGORIES_URL}?limit=5`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    categories.value = data.slice(0, 5)
  } catch {
    // Fallback: derive categories from products
    const seen = new Map()
    allProducts.value.forEach(p => {
      if (p.category && !seen.has(p.category.id)) seen.set(p.category.id, p.category)
    })
    categories.value = [...seen.values()].slice(0, 5)
  } finally {
    loadingCategories.value = false
  }
}

// ─────────────────────────────────────────────────────────────────
// COMPUTED SLICES
// ─────────────────────────────────────────────────────────────────

/** First 8 products for "Featured" */
const featuredProducts = computed(() => allProducts.value.slice(0, 8))

/** Last 5 products for "New Arrivals" */
const newArrivals = computed(() => [...allProducts.value].reverse().slice(0, 5))

/** Middle 10 products for "Flash Sale" scroll */
const flashSaleProducts = computed(() => allProducts.value.slice(4, 14))

/** Categories display (up to 5) */
const displayCategories = computed(() => categories.value.slice(0, 5))

// ─────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────

/** Safely return the first valid product image URL */
function getProductImage(product) {
  const img = product?.images?.[0]
  if (!img) return FALLBACK_IMG
  // The API sometimes returns JSON stringified arrays inside image strings
  const clean = img.replace(/["[\]]/g, '').trim()
  return clean.startsWith('http') ? clean : FALLBACK_IMG
}

/** Safely return a category image */
function getCategoryImage(cat) {
  const img = cat?.image
  if (!img) return FALLBACK_IMG
  const clean = typeof img === 'string' ? img.replace(/["[\]]/g, '').trim() : FALLBACK_IMG
  return clean.startsWith('http') ? clean : FALLBACK_IMG
}

/** Simulate a random discount % for flash sale */
function getDiscount() {
  return [10, 15, 20, 25, 30][Math.floor(Math.random() * 5)]
}

/** Return price after a 20% discount */
function discountedPrice(price) {
  return (price * 0.8).toFixed(0)
}

// ─────────────────────────────────────────────────────────────────
// COUNTDOWN TIMER
// ─────────────────────────────────────────────────────────────────
function startCountdown() {
  countdownTimer = setInterval(() => {
    let { hours, minutes, seconds } = countdown.value
    if (seconds > 0) {
      seconds--
    } else if (minutes > 0) {
      minutes--; seconds = 59
    } else if (hours > 0) {
      hours--; minutes = 59; seconds = 59
    } else {
      // Reset
      hours = 5; minutes = 0; seconds = 0
    }
    countdown.value = { hours, minutes, seconds }
  }, 1000)
}

// ─────────────────────────────────────────────────────────────────
// NEWSLETTER HANDLER
// ─────────────────────────────────────────────────────────────────
function handleSubscribe() {
  if (!emailInput.value) return
  subscribeSuccess.value = true
  emailInput.value = ''
  setTimeout(() => { subscribeSuccess.value = false }, 4000)
}

// ─────────────────────────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────────────────────────
const heroStats = [
  { value: '12K+', label: 'Products' },
  { value: '98%',  label: 'Satisfaction' },
  { value: '150+', label: 'Brands' },
]

const testimonials = [
  {
    name: 'Amara Osei',
    role: 'Interior Designer',
    rating: 5,
    text: 'The curation here is absolutely unmatched. Every product feels intentional, and the quality never disappoints. My go-to for premium finds.',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    name: 'Luca Ferretti',
    role: 'Creative Director',
    rating: 5,
    text: 'Fast shipping, beautiful packaging, and products that genuinely live up to the imagery. Rare to find this level of care in an online store.',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    name: 'Yuki Tanaka',
    role: 'Architect',
    rating: 4,
    text: 'Impeccable taste. I discovered items here I had not found anywhere else — exactly the kind of quiet luxury I love in my daily objects.',
    avatar: 'https://i.pravatar.cc/80?img=33',
  },
]

const socials = [
  { name: 'IG', icon: 'IG' },
  { name: 'TW', icon: 'TW' },
  { name: 'PI', icon: 'PI' },
  { name: 'YT', icon: 'YT' },
]

const footerLinks = [
  {
    title: 'Shop',
    links: ['New Arrivals', 'Best Sellers', 'Flash Sale', 'Gift Cards', 'All Products'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press Kit', 'Sustainability'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Shipping Info', 'Returns', 'Contact Us', 'Track Order'],
  },
]

// ─────────────────────────────────────────────────────────────────
// LIFECYCLE
// ─────────────────────────────────────────────────────────────────
onMounted(async () => {
  await fetchProducts()
  await fetchCategories()
  startCountdown()
})

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
})
</script>

<!-- ─────────────────────────────────────────────────────────────
     SUB-COMPONENTS (defined in the same file for portability)
     In a real project these would live in separate files.
───────────────────────────────────────────────────────────────── -->

<!--
  ProductCard — reusable product card with hover effects
-->
<script>
// ProductCard component definition (local to this SFC, registered globally below)
export const ProductCard = {
  name: 'ProductCard',
  props: { product: Object },
  setup(props) {
    const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=60'
    function getImg(p) {
      const img = p?.images?.[0]
      if (!img) return FALLBACK
      const clean = img.replace(/["[\]]/g, '').trim()
      return clean.startsWith('http') ? clean : FALLBACK
    }
    return { getImg }
  },
  template: `
    <div class="product-card group cursor-pointer rounded-sm overflow-hidden" style="background:#0d1225; border:1px solid #1e2440;">
      <div class="relative overflow-hidden" style="height:240px;">
        <img :src="getImg(product)" :alt="product.title"
             class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             style="filter:saturate(0.85);" />
        <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
             style="background:rgba(10,14,26,0.6);">
          <button class="px-5 py-2 text-xs tracking-widest uppercase"
                  style="background:#c9a84c; color:#0a0e1a; font-family:'DM Mono',monospace;">
            Quick View
          </button>
        </div>
        <div class="absolute top-3 right-3 text-xs px-2 py-1"
             style="background:#0d1225cc; color:#c9a84c; font-family:'DM Mono',monospace; border:1px solid #c9a84c44;">
          {{ product.category?.name || 'General' }}
        </div>
      </div>
      <div class="p-4">
        <h3 class="text-sm font-light truncate mb-2" style="color:#f0ece2;">{{ product.title }}</h3>
        <div class="flex items-center justify-between">
          <span class="text-base" style="color:#c9a84c;">\${{ product.price }}</span>
          <div class="flex gap-0.5">
            <span v-for="s in 5" :key="s" style="color:#c9a84c; font-size:9px;">★</span>
          </div>
        </div>
      </div>
    </div>
  `
}

// SectionHeader — reusable eyebrow + title block
export const SectionHeader = {
  name: 'SectionHeader',
  props: { label: String, title: String },
  template: `
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p class="tracking-[0.3em] text-xs uppercase mb-2" style="color:#c9a84c; font-family:'DM Mono',monospace;">{{ label }}</p>
        <h2 class="text-4xl md:text-5xl font-light" style="color:#f0ece2;">{{ title }}</h2>
      </div>
      <div class="hidden sm:block h-px flex-1 max-w-xs ml-8 mb-3" style="background:linear-gradient(to right, #c9a84c44, transparent);"></div>
    </div>
  `
}

// CountdownUnit — single countdown block
export const CountdownUnit = {
  name: 'CountdownUnit',
  props: { value: Number, label: String },
  computed: {
    padded() { return String(this.value).padStart(2, '0') }
  },
  template: `
    <div class="flex flex-col items-center px-4 py-3 rounded-sm min-w-[60px]"
         style="background:#0d1225; border:1px solid #c9a84c44;">
      <span class="text-3xl font-light tabular-nums" style="color:#c9a84c;">{{ padded }}</span>
      <span class="text-xs tracking-widest uppercase mt-1" style="color:#9a9580; font-family:'DM Mono',monospace;">{{ label }}</span>
    </div>
  `
}

export default {}
</script>

<style scoped>
/* ── Google Fonts (import in your index.html or main.css) ─────────
   <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
────────────────────────────────────────────────────────────────── */

/* ── Hero ──────────────────────────────────────────────────────── */
.hero-bg {
  background: radial-gradient(ellipse 80% 60% at 60% 40%, #0d1835 0%, #0a0e1a 60%, #050710 100%);
}

.grid-overlay {
  background-image:
    linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

.hero-title {
  letter-spacing: -0.02em;
  line-height: 0.95;
}

/* ── Buttons ───────────────────────────────────────────────────── */
.hp-btn-primary:hover {
  background: #b8922e !important;
  transform: translateY(-2px);
  box-shadow: 0 12px 40px rgba(201,168,76,0.25);
}
.hp-btn-ghost:hover {
  background: rgba(201,168,76,0.08);
  transform: translateY(-2px);
}
.hp-subscribe-btn:hover {
  background: #b8922e !important;
  transform: translateY(-1px);
}

/* ── Category overlay ──────────────────────────────────────────── */
.category-overlay {
  background: linear-gradient(to top, rgba(10,14,26,0.85) 0%, rgba(10,14,26,0.2) 60%, transparent 100%);
}
.category-block:hover .category-overlay {
  opacity: 0.7;
}

/* ── Flash sale scrollbar ──────────────────────────────────────── */
.flash-scroll-track::-webkit-scrollbar        { height: 3px; }
.flash-scroll-track::-webkit-scrollbar-track  { background: #141828; }
.flash-scroll-track::-webkit-scrollbar-thumb  { background: #c9a84c44; border-radius: 2px; }

/* ── Scroll animation ──────────────────────────────────────────── */
@keyframes scrollLine {
  0%   { transform: scaleY(0); transform-origin: top; }
  50%  { transform: scaleY(1); transform-origin: top; }
  50.1%{ transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
}
.scroll-line {
  animation: scrollLine 1.8s ease-in-out infinite;
}

/* ── Testimonial card hover ────────────────────────────────────── */
.testimonial-card {
  transition: border-color 0.3s, transform 0.3s;
}
.testimonial-card:hover {
  border-color: #c9a84c44 !important;
  transform: translateY(-4px);
}

/* ── Product card hover ────────────────────────────────────────── */
.product-card {
  transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
}
.product-card:hover {
  border-color: #c9a84c44 !important;
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(10,14,26,0.8);
}
</style>