<template>
  <div class="min-h-screen bg-[#0a0a0a] text-white font-body overflow-x-hidden">

    <!-- ═══════════════════════════════════════════════
         NAVBAR
    ═══════════════════════════════════════════════ -->
    <nav class="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-10">
          <a href="#" class="font-display text-2xl font-black tracking-tight">
            <span class="text-[#f0e040]">NX</span>STORE
          </a>
          <div class="hidden md:flex items-center gap-8 text-sm text-white/60">
            <a href="#" class="hover:text-white transition-colors">Shop</a>
            <a href="#" class="hover:text-white transition-colors">Categories</a>
            <a href="#" class="hover:text-white transition-colors">Deals</a>
            <a href="#" class="hover:text-white transition-colors">New</a>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <button class="text-white/60 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/></svg>
          </button>
          <button class="relative text-white/60 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 10-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            <span class="absolute -top-1.5 -right-1.5 bg-[#f0e040] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
          <button class="hidden md:flex items-center gap-2 bg-[#f0e040] text-black text-sm font-bold px-4 py-2 rounded-full hover:bg-white transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </nav>

    <!-- ═══════════════════════════════════════════════
         1. HERO BANNER
    ═══════════════════════════════════════════════ -->
    <section class="relative min-h-screen flex items-center overflow-hidden">
      <!-- Background grid -->
      <div class="absolute inset-0 bg-[linear-gradient(rgba(240,224,64,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(240,224,64,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      <!-- Glow orbs -->
      <div class="absolute top-20 right-10 w-[600px] h-[600px] rounded-full bg-[#f0e040]/5 blur-[120px] pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-purple-900/20 blur-[100px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-6 pt-32 pb-20 w-full grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-8">
          <div class="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/70">
            <span class="w-2 h-2 rounded-full bg-[#f0e040] animate-pulse"></span>
            Summer Collection 2025 — Now Live
          </div>
          <h1 class="font-display text-6xl md:text-8xl font-black leading-[0.9] tracking-tight">
            WEAR<br/>
            <span class="text-[#f0e040]">THE</span><br/>
            FUTURE
          </h1>
          <p class="text-white/50 text-lg max-w-md leading-relaxed">
            Curated fashion for those who lead. Explore our latest drops — minimal effort, maximum impact.
          </p>
          <div class="flex items-center gap-4">
            <button class="bg-[#f0e040] text-black font-bold text-sm px-8 py-4 rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(240,224,64,0.4)] transition-all duration-300">
              Shop Now
            </button>
            <button class="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors group">
              <span class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#f0e040] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </span>
              Watch Lookbook
            </button>
          </div>
          <div class="flex items-center gap-8 pt-4">
            <div><p class="font-display text-3xl font-black text-[#f0e040]">12K+</p><p class="text-white/40 text-sm mt-1">Happy Customers</p></div>
            <div class="w-px h-12 bg-white/10"></div>
            <div><p class="font-display text-3xl font-black text-[#f0e040]">500+</p><p class="text-white/40 text-sm mt-1">Products</p></div>
            <div class="w-px h-12 bg-white/10"></div>
            <div><p class="font-display text-3xl font-black text-[#f0e040]">4.9★</p><p class="text-white/40 text-sm mt-1">Avg. Rating</p></div>
          </div>
        </div>
        <!-- Hero visual -->
        <div class="relative hidden md:flex items-center justify-center">
          <div class="relative w-[420px] h-[560px]">
            <!-- Main product card -->
            <div class="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#111] rounded-3xl border border-white/10 overflow-hidden">
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center space-y-4">
                  <div class="w-48 h-48 mx-auto bg-gradient-to-br from-[#f0e040]/20 to-purple-500/20 rounded-full flex items-center justify-center">
                    <span class="text-8xl">👟</span>
                  </div>
                  <p class="font-display text-xl font-bold">Air Nexus Pro</p>
                  <p class="text-[#f0e040] font-bold text-2xl">$229</p>
                </div>
              </div>
            </div>
            <!-- Floating badge -->
            <div class="absolute -top-4 -right-4 bg-[#f0e040] text-black font-black text-sm px-4 py-2 rounded-2xl rotate-6">
              NEW DROP
            </div>
            <div class="absolute -bottom-4 -left-4 bg-[#1a1a1a] border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-3">
              <div class="flex -space-x-2">
                <div class="w-7 h-7 rounded-full bg-orange-400 border-2 border-[#0a0a0a]"></div>
                <div class="w-7 h-7 rounded-full bg-purple-400 border-2 border-[#0a0a0a]"></div>
                <div class="w-7 h-7 rounded-full bg-green-400 border-2 border-[#0a0a0a]"></div>
              </div>
              <div>
                <p class="text-xs font-bold">240 bought today</p>
                <p class="text-[10px] text-white/40">🔥 Trending</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         2. CATEGORIES
    ═══════════════════════════════════════════════ -->
    <section class="py-24 bg-[#0d0d0d]">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-end justify-between mb-12">
          <div>
            <p class="text-[#f0e040] text-sm font-bold tracking-widest uppercase mb-2">Browse By</p>
            <h2 class="font-display text-5xl font-black">CATEGORIES</h2>
          </div>
          <a href="#" class="text-sm text-white/50 hover:text-white border-b border-white/20 hover:border-white transition-colors pb-1">View All</a>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="cat in categories"
            :key="cat.name"
            class="group relative h-64 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-[#f0e040]/30 transition-all duration-500"
          >
            <div :class="`absolute inset-0 bg-gradient-to-br ${cat.gradient}`"></div>
            <div class="absolute inset-0 flex flex-col items-center justify-center space-y-3">
              <span class="text-5xl group-hover:scale-110 transition-transform duration-300">{{ cat.icon }}</span>
              <p class="font-display text-xl font-black">{{ cat.name }}</p>
              <p class="text-white/50 text-xs">{{ cat.count }} Products</p>
            </div>
            <div class="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <span class="bg-[#f0e040] text-black text-xs font-bold px-4 py-1.5 rounded-full">Explore →</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         3. FEATURED PRODUCTS
    ═══════════════════════════════════════════════ -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-end justify-between mb-12">
          <div>
            <p class="text-[#f0e040] text-sm font-bold tracking-widest uppercase mb-2">Hand-Picked</p>
            <h2 class="font-display text-5xl font-black">FEATURED<br/>PRODUCTS</h2>
          </div>
          <div class="hidden md:flex gap-2">
            <button v-for="tab in ['All','Trending','New']" :key="tab"
              :class="activeTab === tab ? 'bg-[#f0e040] text-black' : 'bg-white/5 text-white/60 hover:bg-white/10'"
              class="px-5 py-2 rounded-full text-sm font-bold transition-colors"
              @click="activeTab = tab">{{ tab }}</button>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div
            v-for="product in featuredProducts"
            :key="product.id"
            class="group relative bg-[#111] rounded-3xl overflow-hidden border border-white/5 hover:border-[#f0e040]/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          >
            <div class="relative h-56 overflow-hidden">
              <div :class="`absolute inset-0 bg-gradient-to-br ${product.bg} flex items-center justify-center`">
                <span class="text-7xl group-hover:scale-110 transition-transform duration-500">{{ product.emoji }}</span>
              </div>
              <div class="absolute top-3 left-3 flex gap-2">
                <span v-if="product.badge" :class="product.badgeColor" class="text-black text-[10px] font-black px-2.5 py-1 rounded-full uppercase">{{ product.badge }}</span>
              </div>
              <button class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#f0e040] hover:text-black text-white">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
              </button>
            </div>
            <div class="p-5 space-y-3">
              <div>
                <p class="text-white/40 text-xs uppercase tracking-widest">{{ product.category }}</p>
                <p class="font-display font-bold text-lg mt-1">{{ product.name }}</p>
              </div>
              <div class="flex items-center gap-1">
                <span v-for="s in 5" :key="s" class="text-[#f0e040] text-xs">★</span>
                <span class="text-white/40 text-xs ml-1">({{ product.reviews }})</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <span class="font-display font-black text-xl">${{ product.price }}</span>
                  <span v-if="product.original" class="text-white/30 text-sm line-through ml-2">${{ product.original }}</span>
                </div>
                <button class="bg-[#f0e040] text-black w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform font-bold text-lg">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         4. FLASH SALE
    ═══════════════════════════════════════════════ -->
    <section class="py-24 bg-[#f0e040] text-black relative overflow-hidden">
      <div class="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div class="max-w-7xl mx-auto px-6 relative">
        <div class="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <span class="text-3xl animate-bounce">⚡</span>
              <p class="font-black text-sm tracking-widest uppercase">Limited Time Only</p>
            </div>
            <h2 class="font-display text-6xl md:text-7xl font-black leading-none">FLASH<br/>SALE</h2>
          </div>
          <!-- Countdown Timer -->
          <div class="flex items-center gap-3">
            <div v-for="(unit, idx) in countdown" :key="idx" class="flex items-center gap-3">
              <div class="bg-black text-[#f0e040] rounded-2xl w-20 h-20 flex flex-col items-center justify-center shadow-lg">
                <span class="font-display text-3xl font-black leading-none">{{ unit.val }}</span>
                <span class="text-[10px] font-bold uppercase mt-1 opacity-60">{{ unit.label }}</span>
              </div>
              <span v-if="idx < 3" class="font-black text-3xl opacity-40">:</span>
            </div>
          </div>
        </div>
        <!-- Sale products -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="item in saleProducts" :key="item.id"
            class="bg-white rounded-2xl p-5 group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div class="relative h-40 bg-gray-50 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
              <span class="text-6xl group-hover:scale-110 transition-transform duration-300">{{ item.emoji }}</span>
              <div class="absolute top-2 right-2 bg-red-500 text-white text-xs font-black px-2 py-0.5 rounded-full">-{{ item.off }}%</div>
            </div>
            <p class="font-bold text-sm text-gray-800 mb-2">{{ item.name }}</p>
            <div class="flex items-center gap-2">
              <span class="font-display font-black text-xl">${{ item.price }}</span>
              <span class="text-gray-400 text-sm line-through">${{ item.original }}</span>
            </div>
            <button class="mt-3 w-full bg-black text-[#f0e040] text-xs font-black py-2.5 rounded-xl hover:bg-gray-900 transition-colors">
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         5. NEW ARRIVALS
    ═══════════════════════════════════════════════ -->
    <section class="py-24 bg-[#0d0d0d]">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <p class="text-[#f0e040] text-sm font-bold tracking-widest uppercase mb-3">Just Dropped</p>
          <h2 class="font-display text-5xl md:text-6xl font-black">NEW ARRIVALS</h2>
          <p class="text-white/40 mt-4 max-w-md mx-auto">Fresh off the runway and straight to your door. Be the first to own the latest pieces.</p>
        </div>
        <!-- Feature grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Big card -->
          <div class="md:col-span-2 md:row-span-2 group relative bg-[#111] rounded-3xl overflow-hidden border border-white/5 hover:border-[#f0e040]/20 transition-all duration-500 min-h-[400px] flex flex-col justify-end cursor-pointer">
            <div class="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-[#111] to-[#111] flex items-center justify-center">
              <span class="text-[12rem] opacity-60 group-hover:scale-110 transition-transform duration-700">🧥</span>
            </div>
            <div class="relative p-8 bg-gradient-to-t from-black/90 to-transparent">
              <span class="bg-[#f0e040] text-black text-xs font-black px-3 py-1 rounded-full">NEW</span>
              <h3 class="font-display text-3xl font-black mt-3">Obsidian Trench Coat</h3>
              <p class="text-white/50 text-sm mt-2">Premium wool blend, oversized silhouette</p>
              <div class="flex items-center justify-between mt-4">
                <span class="font-display text-2xl font-black text-[#f0e040]">$349</span>
                <button class="bg-white text-black text-sm font-bold px-6 py-2.5 rounded-full hover:bg-[#f0e040] transition-colors">Shop Now</button>
              </div>
            </div>
          </div>
          <!-- Small cards -->
          <div v-for="item in newArrivals" :key="item.id"
            class="group relative bg-[#111] rounded-3xl overflow-hidden border border-white/5 hover:border-[#f0e040]/20 transition-all duration-500 cursor-pointer p-6 flex items-center gap-5">
            <div :class="`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.bg} flex items-center justify-center flex-shrink-0`">
              <span class="text-3xl group-hover:scale-110 transition-transform">{{ item.emoji }}</span>
            </div>
            <div class="flex-1">
              <p class="text-white/40 text-xs uppercase tracking-wider">{{ item.category }}</p>
              <p class="font-display font-bold mt-1">{{ item.name }}</p>
              <div class="flex items-center justify-between mt-2">
                <span class="text-[#f0e040] font-bold">${{ item.price }}</span>
                <button class="text-xs text-white/40 hover:text-white transition-colors">Add →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         6. TESTIMONIALS
    ═══════════════════════════════════════════════ -->
    <section class="py-24 overflow-hidden">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <p class="text-[#f0e040] text-sm font-bold tracking-widest uppercase mb-3">Social Proof</p>
          <h2 class="font-display text-5xl md:text-6xl font-black">WHAT THEY<br/>SAY ABOUT US</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="(t, i) in testimonials" :key="i"
            :class="i === 1 ? 'bg-[#f0e040] text-black md:-translate-y-4' : 'bg-[#111] text-white'"
            class="rounded-3xl p-8 border border-white/5 transition-transform duration-300 hover:scale-[1.02] relative overflow-hidden">
            <div class="absolute top-4 right-6 font-display text-8xl font-black opacity-[0.06]">"</div>
            <div class="flex items-center gap-1 mb-6">
              <span v-for="s in 5" :key="s" :class="i===1?'text-black':'text-[#f0e040]'" class="text-sm">★</span>
            </div>
            <p :class="i===1 ? 'text-black/80' : 'text-white/70'" class="text-sm leading-relaxed mb-8">{{ t.text }}</p>
            <div class="flex items-center gap-3">
              <div :class="t.avatarColor" class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm">{{ t.initials }}</div>
              <div>
                <p class="font-bold text-sm">{{ t.name }}</p>
                <p :class="i===1?'text-black/50':'text-white/40'" class="text-xs">{{ t.role }}</p>
              </div>
            </div>
          </div>
        </div>
        <!-- Rating summary -->
        <div class="mt-12 bg-[#111] rounded-3xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div class="text-center">
            <p class="font-display text-7xl font-black text-[#f0e040]">4.9</p>
            <div class="flex justify-center gap-1 mt-2"><span v-for="s in 5" :key="s" class="text-[#f0e040]">★</span></div>
            <p class="text-white/40 text-sm mt-1">Average Rating</p>
          </div>
          <div class="w-px h-20 bg-white/10 hidden md:block"></div>
          <div class="flex-1 max-w-md space-y-3">
            <div v-for="bar in ratingBars" :key="bar.stars" class="flex items-center gap-3">
              <span class="text-sm text-white/50 w-4">{{ bar.stars }}★</span>
              <div class="flex-1 bg-white/5 rounded-full h-2">
                <div class="bg-[#f0e040] h-2 rounded-full transition-all duration-1000" :style="`width:${bar.pct}%`"></div>
              </div>
              <span class="text-sm text-white/30 w-8">{{ bar.pct }}%</span>
            </div>
          </div>
          <div class="w-px h-20 bg-white/10 hidden md:block"></div>
          <div class="text-center">
            <p class="font-display text-4xl font-black">12K+</p>
            <p class="text-white/40 text-sm mt-1">Verified Reviews</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         7. NEWSLETTER
    ═══════════════════════════════════════════════ -->
    <section class="py-24 bg-[#0d0d0d]">
      <div class="max-w-7xl mx-auto px-6">
        <div class="relative bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] rounded-3xl border border-white/10 p-12 md:p-20 overflow-hidden text-center">
          <!-- Deco -->
          <div class="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-[#f0e040] to-transparent"></div>
          <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#f0e040]/5 blur-[80px] pointer-events-none"></div>

          <div class="relative space-y-6 max-w-xl mx-auto">
            <span class="text-5xl">📬</span>
            <h2 class="font-display text-5xl md:text-6xl font-black leading-tight">
              JOIN THE<br/><span class="text-[#f0e040]">INNER CIRCLE</span>
            </h2>
            <p class="text-white/50 text-lg">Get early access to new drops, exclusive deals, and style guides delivered straight to your inbox.</p>

            <div class="flex flex-col sm:flex-row items-center gap-3 mt-8">
              <input
                v-model="email"
                type="email"
                placeholder="your@email.com"
                class="flex-1 w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#f0e040]/50 transition-colors text-sm"
              />
              <button
                @click="subscribe"
                class="w-full sm:w-auto bg-[#f0e040] text-black font-black px-8 py-4 rounded-full hover:bg-white hover:shadow-[0_0_40px_rgba(240,224,64,0.3)] transition-all duration-300 text-sm whitespace-nowrap"
              >
                {{ subscribed ? '✓ Subscribed!' : 'Get Access' }}
              </button>
            </div>
            <p class="text-white/20 text-xs">No spam. Unsubscribe anytime. We respect your inbox.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         8. FOOTER
    ═══════════════════════════════════════════════ -->
    <footer class="bg-[#080808] border-t border-white/5 pt-20 pb-10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <!-- Brand -->
          <div class="col-span-2 space-y-5">
            <a href="#" class="font-display text-3xl font-black"><span class="text-[#f0e040]">NX</span>STORE</a>
            <p class="text-white/40 text-sm leading-relaxed max-w-xs">
              Elevating everyday fashion since 2019. We curate the finest pieces for the modern wardrobe.
            </p>
            <div class="flex items-center gap-3">
              <a v-for="social in socials" :key="social.name" href="#"
                class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-[#f0e040] hover:text-black hover:border-[#f0e040] transition-all duration-200">
                <span class="text-sm">{{ social.icon }}</span>
              </a>
            </div>
          </div>
          <!-- Links -->
          <div v-for="col in footerLinks" :key="col.title">
            <p class="font-bold text-sm mb-5 text-white">{{ col.title }}</p>
            <ul class="space-y-3">
              <li v-for="link in col.links" :key="link">
                <a href="#" class="text-white/40 text-sm hover:text-white transition-colors">{{ link }}</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Trust badges -->
        <div class="flex flex-wrap items-center justify-center gap-6 py-8 border-y border-white/5 mb-8">
          <div v-for="badge in trustBadges" :key="badge.label" class="flex items-center gap-2 text-white/30">
            <span class="text-lg">{{ badge.icon }}</span>
            <span class="text-xs font-medium">{{ badge.label }}</span>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-white/30 text-xs">
          <p>© 2025 NXSTORE. All rights reserved.</p>
          <div class="flex items-center gap-6">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" class="hover:text-white transition-colors">Cookie Settings</a>
          </div>
          <div class="flex items-center gap-2">
            <span>We accept:</span>
            <span v-for="p in ['💳','🅿️','🏦','📱']" :key="p" class="text-base">{{ p }}</span>
          </div>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

// ----- STATE -----
const activeTab = ref('All')
const email = ref('')
const subscribed = ref(false)

const subscribe = () => {
  if (email.value) { subscribed.value = true; email.value = '' }
}

// ----- COUNTDOWN -----
const countdown = reactive([
  { val: '08', label: 'Hrs' },
  { val: '34', label: 'Min' },
  { val: '21', label: 'Sec' },
  { val: '00', label: 'ms' },
])

let timerInterval
const updateTimer = () => {
  let total = parseInt(countdown[0].val)*3600 + parseInt(countdown[1].val)*60 + parseInt(countdown[2].val)
  if (total > 0) total--
  const h = Math.floor(total/3600)
  const m = Math.floor((total%3600)/60)
  const s = total%60
  countdown[0].val = String(h).padStart(2,'0')
  countdown[1].val = String(m).padStart(2,'0')
  countdown[2].val = String(s).padStart(2,'0')
  countdown[3].val = String(Math.floor(Math.random()*100)).padStart(2,'0')
}

onMounted(() => { timerInterval = setInterval(updateTimer, 1000) })
onUnmounted(() => clearInterval(timerInterval))

// ----- DATA -----
const categories = [
  { name: 'Footwear', icon: '👟', count: 128, gradient: 'from-orange-900/40 to-[#111]' },
  { name: 'Apparel', icon: '👗', count: 214, gradient: 'from-purple-900/40 to-[#111]' },
  { name: 'Accessories', icon: '🕶', count: 96, gradient: 'from-blue-900/40 to-[#111]' },
  { name: 'Bags', icon: '👜', count: 73, gradient: 'from-emerald-900/40 to-[#111]' },
]

const featuredProducts = [
  { id:1, name:'Cloud Runner X', category:'Footwear', price:'189', original:'240', emoji:'👟', reviews:284, badge:'HOT', badgeColor:'bg-[#f0e040]', bg:'from-orange-900/30 to-[#0f0f0f]' },
  { id:2, name:'Noir Oversized Tee', category:'Apparel', price:'69', original:'', emoji:'👕', reviews:192, badge:'NEW', badgeColor:'bg-blue-400', bg:'from-blue-900/30 to-[#0f0f0f]' },
  { id:3, name:'Onyx Chronograph', category:'Watches', price:'449', original:'520', emoji:'⌚', reviews:97, badge:'SALE', badgeColor:'bg-red-400', bg:'from-slate-900/50 to-[#0f0f0f]' },
  { id:4, name:'Phantom Backpack', category:'Bags', price:'159', original:'', emoji:'🎒', reviews:155, badge:'', badgeColor:'', bg:'from-emerald-900/30 to-[#0f0f0f]' },
]

const saleProducts = [
  { id:1, name:'Retro Blazer', emoji:'🧥', price:'89', original:'160', off:44 },
  { id:2, name:'Canvas Sneakers', emoji:'👟', price:'59', original:'99', off:40 },
  { id:3, name:'Silk Scarf', emoji:'🧣', price:'29', original:'55', off:47 },
  { id:4, name:'Leather Belt', emoji:'👗', price:'35', original:'60', off:42 },
]

const newArrivals = [
  { id:1, name:'Slate Cargo Pants', category:'Bottoms', emoji:'👖', price:'119', bg:'from-slate-700 to-slate-900' },
  { id:2, name:'Woven Tote Bag', category:'Bags', emoji:'👜', price:'89', bg:'from-amber-700 to-amber-900' },
]

const testimonials = [
  { 
    text: "I've been shopping here for 2 years and every single order has been perfect. The quality is unreal for the price — basically my only fashion destination now.", 
    name: 'Mia Chen', 
    role: 'Fashion Blogger', 
    initials: 'MC', 
    avatarColor: 'bg-purple-500' 
  },
  { 
    text: "The flash sale section is dangerous — I always end up buying more than I planned! But honestly, zero regrets. Every piece I've bought is still a staple in my wardrobe.", 
    name: 'Jordan Lee', 
    role: 'Stylist', 
    initials: 'JL', 
    avatarColor: 'bg-blue-500' 
  },
  { 
    text: "Shipping was lightning fast and the packaging is premium. You can feel the love in every detail. The new arrivals section keeps me coming back every week.", 
    name: 'Alex Rivera', 
    role: 'UX Designer', 
    initials: 'AR', 
    avatarColor: 'bg-green-500' 
  },
];

const ratingBars = [
  { stars:5, pct:78 },
  { stars:4, pct:15 },
  { stars:3, pct:5 },
  { stars:2, pct:1 },
  { stars:1, pct:1 },
]

const socials = [
  { name:'Twitter', icon:'𝕏' },
  { name:'Instagram', icon:'◻' },
  { name:'TikTok', icon:'♪' },
  { name:'Pinterest', icon:'𝙋' },
]

const footerLinks = [
  { title:'Shop', links:['New Arrivals','Best Sellers','Flash Sale','Gift Cards','Brands'] },
  { title:'Help', links:['Size Guide','Shipping Info','Returns','Track Order','FAQ'] },
  { title:'Company', links:['About Us','Careers','Press','Sustainability','Affiliates'] },
]

const trustBadges = [
  { icon:'🔒', label:'Secure Checkout' },
  { icon:'🚚', label:'Free Shipping $50+' },
  { icon:'↩️', label:'30-Day Returns' },
  { icon:'🌿', label:'Carbon Neutral' },
  { icon:'⭐', label:'4.9 Rating' },
  { icon:'🛡️', label:'Buyer Protection' },
]
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;800;900&family=DM+Sans:wght@300;400;500;600&display=swap');

.font-display { font-family: 'Barlow Condensed', sans-serif; }
.font-body    { font-family: 'DM Sans', sans-serif; }
</style>