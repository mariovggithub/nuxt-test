<script setup lang="ts">
import { shallowRef } from 'vue'
import { COMPANY_SEO, NAV_ITEMS } from '~/data/company'

const mobileMenuOpen = shallowRef(false)

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <a href="#beranda" class="flex items-center gap-2.5 text-slate-900">
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white"
          aria-hidden="true"
        >
          NT
        </span>
        <span class="text-lg font-bold tracking-tight">{{ COMPANY_SEO.brandName }}</span>
      </a>

      <nav aria-label="Navigasi Utama" class="hidden items-center gap-7 md:flex">
        <a
          v-for="item in NAV_ITEMS"
          :key="item.href"
          :href="item.href"
          class="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-3">
        <a
          href="#kontak"
          class="hidden rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 md:inline-flex"
        >
          Konsultasi Gratis
        </a>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-navigation"
          aria-label="Buka atau tutup menu navigasi"
          @click="toggleMobileMenu"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <nav
      v-show="mobileMenuOpen"
      id="mobile-navigation"
      aria-label="Navigasi Seluler"
      class="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
    >
      <ul class="space-y-2">
        <li v-for="item in NAV_ITEMS" :key="item.href">
          <a
            :href="item.href"
            class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </a>
        </li>
        <li class="pt-2">
          <a
            href="#kontak"
            class="block rounded-lg bg-indigo-600 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700"
            @click="closeMobileMenu"
          >
            Konsultasi Gratis
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
