<template>
  <nav class="navbar" :class="{ 'navbar--scrolled': isScrolled, 'navbar--open': isMobileOpen }">
    <!-- Top accent line -->
    <div class="navbar__accent" />

    <div class="navbar__container">
      <!-- Logo -->
      <a href="/" class="navbar__logo">
        <div class="navbar__logo-mark">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="0" y="0" width="13" height="13" fill="currentColor" />
            <rect x="15" y="0" width="13" height="13" fill="currentColor" opacity="0.4" />
            <rect x="0" y="15" width="13" height="13" fill="currentColor" opacity="0.4" />
            <rect x="15" y="15" width="13" height="13" fill="currentColor" />
          </svg>
        </div>
        <span class="navbar__logo-text">BLOC<em>K</em></span>
      </a>

      <!-- Desktop Nav Links -->
      <ul class="navbar__links">
        <li v-for="link in navLinks" :key="link.label">
          <a :href="link.href" class="navbar__link" :class="{ 'navbar__link--active': link.active }">
            {{ link.label }}
            <span class="navbar__link-dot" />
          </a>
        </li>

        <!-- Categories Dropdown -->
        <li class="navbar__dropdown-wrap" @mouseenter="isCatOpen = true" @mouseleave="isCatOpen = false">
          <button class="navbar__link navbar__link--cat">
            Categories
            <svg class="navbar__chevron" :class="{ 'rotated': isCatOpen }" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
            <span class="navbar__link-dot" />
          </button>
          <Transition name="dropdown">
            <div v-if="isCatOpen" class="navbar__dropdown">
              <a v-for="cat in categories" :key="cat" :href="`/categories/${cat.toLowerCase()}`" class="navbar__dropdown-item">
                {{ cat }}
              </a>
            </div>
          </Transition>
        </li>
      </ul>

      <!-- Desktop Actions -->
      <div class="navbar__actions">
        <!-- Search -->
        <button class="navbar__icon-btn" aria-label="Search" @click="isSearchOpen = !isSearchOpen">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5" />
            <path d="M12.5 12.5L16 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </button>

        <!-- Wishlist -->
        <a href="/wishlist" class="navbar__icon-btn" aria-label="Wishlist">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 15S2 10.5 2 6a4 4 0 017-2.65A4 4 0 0116 6c0 4.5-7 9-7 9z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          </svg>
          <span v-if="wishlistCount" class="navbar__badge">{{ wishlistCount }}</span>
        </a>

        <!-- Cart -->
        <a href="/cart" class="navbar__icon-btn navbar__icon-btn--cart" aria-label="Cart">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M1 1h2.5l1.8 9h8.4l1.8-5H4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="7.5" cy="14.5" r="1" fill="currentColor" />
            <circle cx="13.5" cy="14.5" r="1" fill="currentColor" />
          </svg>
          <span v-if="cartCount" class="navbar__badge navbar__badge--cart">{{ cartCount }}</span>
        </a>

        <!-- Profile Dropdown -->
        <div class="navbar__profile-wrap" @mouseenter="isProfileOpen = true" @mouseleave="isProfileOpen = false">
          <button class="navbar__icon-btn" aria-label="Account">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="6" r="3.5" stroke="currentColor" stroke-width="1.5" />
              <path d="M2 16c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
          </button>
          <Transition name="dropdown">
            <div v-if="isProfileOpen" class="navbar__dropdown navbar__dropdown--right">
              <div class="navbar__dropdown-header">My Account</div>
              <a href="/profile" class="navbar__dropdown-item">Profile</a>
              <a href="/orders" class="navbar__dropdown-item">Orders</a>
              <a href="/settings" class="navbar__dropdown-item">Settings</a>
              <div class="navbar__dropdown-divider" />
              <a href="/login" class="navbar__dropdown-item navbar__dropdown-item--accent">Login / Register</a>
            </div>
          </Transition>
        </div>

        <!-- Login CTA -->
        <a href="/login" class="navbar__cta">
          <span>Sign In</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>

      <!-- Mobile Hamburger -->
      <button class="navbar__hamburger" @click="isMobileOpen = !isMobileOpen" aria-label="Menu">
        <span /><span /><span />
      </button>
    </div>

    <!-- Search Bar (expands) -->
    <Transition name="search">
      <div v-if="isSearchOpen" class="navbar__search-bar">
        <div class="navbar__search-inner">
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5" />
            <path d="M12.5 12.5L16 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <input ref="searchInput" type="text" placeholder="Search products, categories…" class="navbar__search-input" @keyup.escape="isSearchOpen = false" />
          <button @click="isSearchOpen = false" class="navbar__search-close">✕</button>
        </div>
      </div>
    </Transition>

    <!-- Mobile Menu -->
    <Transition name="mobile">
      <div v-if="isMobileOpen" class="navbar__mobile">
        <ul class="navbar__mobile-links">
          <li v-for="link in navLinks" :key="link.label">
            <a :href="link.href" class="navbar__mobile-link" :class="{ 'active': link.active }">{{ link.label }}</a>
          </li>
          <li>
            <button class="navbar__mobile-link navbar__mobile-cat" @click="isMobileCatOpen = !isMobileCatOpen">
              Categories
              <svg :class="{ 'rotated': isMobileCatOpen }" width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </button>
            <div v-if="isMobileCatOpen" class="navbar__mobile-sub">
              <a v-for="cat in categories" :key="cat" :href="`/categories/${cat.toLowerCase()}`" class="navbar__mobile-sub-link">{{ cat }}</a>
            </div>
          </li>
        </ul>
        <div class="navbar__mobile-actions">
          <a href="/wishlist" class="navbar__mobile-action">♡ Wishlist <span v-if="wishlistCount" class="navbar__badge">{{ wishlistCount }}</span></a>
          <a href="/cart" class="navbar__mobile-action">⊡ Cart <span v-if="cartCount" class="navbar__badge navbar__badge--cart">{{ cartCount }}</span></a>
          <a href="/profile" class="navbar__mobile-action">⊙ Profile</a>
          <a href="/login" class="navbar__mobile-cta">Login / Register →</a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

// State
const isScrolled = ref(false)
const isMobileOpen = ref(false)
const isCatOpen = ref(false)
const isProfileOpen = ref(false)
const isSearchOpen = ref(false)
const isMobileCatOpen = ref(false)
const searchInput = ref(null)

// Data
const cartCount = ref(3)
const wishlistCount = ref(5)

const navLinks = ref([
  { label: 'Home', href: '/', active: true },
  { label: 'Shop', href: '/shop', active: false },
  { label: 'About', href: '/about', active: false },
  { label: 'Contact', href: '/contact', active: false },
])

const categories = ref(['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Beauty', 'Books'])

// Scroll handler
const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

// Focus search input when opened
watch(isSearchOpen, async (val) => {
  if (val) {
    await nextTick()
    searchInput.value?.focus()
  }
})
</script>

<style scoped>
/* ── Variables ── */
.navbar {
  --nav-bg: #0f0e0d;
  --nav-bg-scrolled: rgba(15, 14, 13, 0.96);
  --nav-text: #e8e2d9;
  --nav-muted: #7a7470;
  --nav-accent: #d4a853;
  --nav-accent-light: #f0c878;
  --nav-border: rgba(255,255,255,0.07);
  --nav-dropdown-bg: #1a1917;
  --nav-height: 64px;
  --nav-font: 'DM Sans', sans-serif;
  --nav-display-font: 'Bebas Neue', sans-serif;

  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  background: var(--nav-bg);
  font-family: var(--nav-font);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

.navbar--scrolled {
  background: var(--nav-bg-scrolled);
  box-shadow: 0 1px 0 var(--nav-border), 0 8px 32px rgba(0,0,0,0.4);
  backdrop-filter: blur(16px);
}

/* ── Accent line ── */
.navbar__accent {
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, var(--nav-accent) 40%, var(--nav-accent-light) 60%, transparent 100%);
}

/* ── Container ── */
.navbar__container {
  display: flex;
  align-items: center;
  height: var(--nav-height);
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  gap: 32px;
}

/* ── Logo ── */
.navbar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--nav-text);
  flex-shrink: 0;
}

.navbar__logo-mark {
  color: var(--nav-accent);
  display: flex;
}

.navbar__logo-text {
  font-family: var(--nav-display-font);
  font-size: 22px;
  letter-spacing: 0.08em;
  color: var(--nav-text);
}

.navbar__logo-text em {
  font-style: normal;
  color: var(--nav-accent);
}

/* ── Nav Links ── */
.navbar__links {
  display: flex;
  align-items: center;
  gap: 2px;
  list-style: none;
  margin: 0;
  padding: 0;
  flex: 1;
}

.navbar__link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--nav-muted);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.navbar__link:hover,
.navbar__link--active {
  color: var(--nav-text);
}

.navbar__link-dot {
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%) scale(0);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--nav-accent);
  transition: transform 0.2s ease;
}

.navbar__link:hover .navbar__link-dot,
.navbar__link--active .navbar__link-dot {
  transform: translateX(-50%) scale(1);
}

/* ── Chevron ── */
.navbar__chevron {
  transition: transform 0.25s ease;
}
.navbar__chevron.rotated {
  transform: rotate(180deg);
}

/* ── Dropdown ── */
.navbar__dropdown-wrap {
  position: relative;
}

.navbar__dropdown {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  min-width: 180px;
  background: var(--nav-dropdown-bg);
  border: 1px solid var(--nav-border);
  border-top: 2px solid var(--nav-accent);
  padding: 8px 0;
  box-shadow: 0 16px 40px rgba(0,0,0,0.5);
}

.navbar__dropdown--right {
  left: auto;
  right: 0;
}

.navbar__dropdown-header {
  padding: 6px 16px 10px;
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--nav-muted);
  border-bottom: 1px solid var(--nav-border);
  margin-bottom: 4px;
}

.navbar__dropdown-divider {
  height: 1px;
  background: var(--nav-border);
  margin: 6px 0;
}

.navbar__dropdown-item {
  display: block;
  padding: 9px 16px;
  font-size: 13px;
  font-weight: 400;
  color: var(--nav-muted);
  text-decoration: none;
  transition: color 0.15s, padding-left 0.15s;
}

.navbar__dropdown-item:hover {
  color: var(--nav-text);
  padding-left: 22px;
}

.navbar__dropdown-item--accent {
  color: var(--nav-accent);
  font-weight: 500;
}

/* ── Actions ── */
.navbar__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.navbar__icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: none;
  background: none;
  color: var(--nav-muted);
  cursor: pointer;
  border-radius: 4px;
  transition: color 0.2s, background 0.2s;
}

.navbar__icon-btn:hover {
  color: var(--nav-text);
  background: rgba(255,255,255,0.05);
}

.navbar__icon-btn--cart {
  color: var(--nav-accent);
}

/* ── Badge ── */
.navbar__badge {
  position: absolute;
  top: 4px;
  right: 4px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 99px;
  background: var(--nav-muted);
  color: var(--nav-bg);
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0;
}

.navbar__badge--cart {
  background: var(--nav-accent);
}

/* ── Profile dropdown wrap ── */
.navbar__profile-wrap {
  position: relative;
}

/* ── CTA Button ── */
.navbar__cta {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  margin-left: 8px;
  background: var(--nav-accent);
  color: #0f0e0d;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s, transform 0.15s;
}

.navbar__cta:hover {
  background: var(--nav-accent-light);
  transform: translateY(-1px);
}

/* ── Hamburger ── */
.navbar__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
  margin-left: auto;
}

.navbar__hamburger span {
  display: block;
  width: 22px;
  height: 1.5px;
  background: var(--nav-text);
  transition: transform 0.3s, opacity 0.3s, width 0.3s;
}

.navbar--open .navbar__hamburger span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.navbar--open .navbar__hamburger span:nth-child(2) { opacity: 0; width: 0; }
.navbar--open .navbar__hamburger span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

/* ── Search bar ── */
.navbar__search-bar {
  border-top: 1px solid var(--nav-border);
  background: var(--nav-bg);
}

.navbar__search-inner {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  height: 52px;
  color: var(--nav-muted);
}

.navbar__search-input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  font-family: var(--nav-font);
  font-size: 14px;
  color: var(--nav-text);
  caret-color: var(--nav-accent);
}

.navbar__search-input::placeholder { color: var(--nav-muted); }

.navbar__search-close {
  background: none;
  border: none;
  color: var(--nav-muted);
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  transition: color 0.2s;
}
.navbar__search-close:hover { color: var(--nav-text); }

/* ── Mobile menu ── */
.navbar__mobile {
  border-top: 1px solid var(--nav-border);
  background: var(--nav-bg);
  padding: 16px 0 24px;
}

.navbar__mobile-links {
  list-style: none;
  margin: 0;
  padding: 0 8px;
}

.navbar__mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--nav-muted);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: color 0.2s;
}

.navbar__mobile-link.active,
.navbar__mobile-link:hover { color: var(--nav-text); }

.navbar__mobile-link svg { transition: transform 0.25s; }
.navbar__mobile-link svg.rotated { transform: rotate(180deg); }

.navbar__mobile-sub { padding: 4px 0 8px 32px; }

.navbar__mobile-sub-link {
  display: block;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--nav-muted);
  text-decoration: none;
  transition: color 0.15s;
}
.navbar__mobile-sub-link:hover { color: var(--nav-accent); }

.navbar__mobile-actions {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 12px;
  padding: 12px 24px 0;
  border-top: 1px solid var(--nav-border);
}

.navbar__mobile-action {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
  font-size: 13px;
  color: var(--nav-muted);
  text-decoration: none;
  transition: color 0.2s;
}
.navbar__mobile-action:hover { color: var(--nav-text); }

.navbar__mobile-cta {
  display: block;
  margin-top: 12px;
  padding: 12px 16px;
  background: var(--nav-accent);
  color: #0f0e0d;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  text-align: center;
}

/* ── Transitions ── */
.dropdown-enter-active,
.dropdown-leave-active { transition: opacity 0.18s ease, transform 0.18s ease; }
.dropdown-enter-from,
.dropdown-leave-to { opacity: 0; transform: translateY(-6px); }

.search-enter-active,
.search-leave-active { transition: opacity 0.2s ease, max-height 0.25s ease; max-height: 60px; overflow: hidden; }
.search-enter-from,
.search-leave-to { opacity: 0; max-height: 0; }

.mobile-enter-active,
.mobile-leave-active { transition: opacity 0.25s ease, max-height 0.35s ease; max-height: 500px; overflow: hidden; }
.mobile-enter-from,
.mobile-leave-to { opacity: 0; max-height: 0; }

/* ── Responsive ── */
@media (max-width: 1024px) {
  .navbar__links { display: none; }
  .navbar__cta { display: none; }
  .navbar__hamburger { display: flex; }
}

@media (max-width: 640px) {
  .navbar__actions { gap: 0; }
  .navbar__icon-btn { width: 34px; height: 34px; }
}
</style>