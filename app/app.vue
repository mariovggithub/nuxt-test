<script setup lang="ts">
import {
  ABOUT_HIGHLIGHTS,
  CASE_STUDIES,
  COMPANY_SEO,
  FAQS,
  NAV_ITEMS,
  SERVICES,
  TRUST_STATS,
} from '~/data/company'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const canonicalUrl = `${siteOrigin}/`
const ogImageUrl = `${siteOrigin}${COMPANY_SEO.ogImagePath}`

useSeoMeta({
  title: COMPANY_SEO.title,
  description: COMPANY_SEO.description,
  robots: 'index, follow',
  ogType: 'website',
  ogLocale: 'id_ID',
  ogSiteName: COMPANY_SEO.brandName,
  ogTitle: COMPANY_SEO.title,
  ogDescription: COMPANY_SEO.description,
  ogUrl: canonicalUrl,
  ogImage: ogImageUrl,
  twitterCard: 'summary_large_image',
  twitterTitle: COMPANY_SEO.title,
  twitterDescription: COMPANY_SEO.description,
  twitterImage: ogImageUrl,
})

useHead({
  htmlAttrs: {
    lang: 'id',
  },
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: COMPANY_SEO.legalName,
        alternateName: COMPANY_SEO.brandName,
        url: canonicalUrl,
        logo: ogImageUrl,
        email: COMPANY_SEO.email,
        telephone: COMPANY_SEO.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY_SEO.address,
          addressLocality: 'Jakarta Selatan',
          addressCountry: 'ID',
        },
      }),
    },
  ],
})
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 antialiased">
    <SiteHeader />

    <main>
      <section id="beranda" class="bg-slate-50 py-14 sm:py-20">
        <div class="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p class="inline-flex rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              Solusi Teknologi Enterprise Terpercaya
            </p>
            <h1 class="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Bangun Infrastruktur Digital yang Andal untuk Pertumbuhan Bisnis Anda
            </h1>
            <p class="mt-5 text-lg leading-relaxed text-slate-600">
              {{ COMPANY_SEO.legalName }} merancang aplikasi web berkinerja tinggi, arsitektur cloud modern, dan integrasi sistem yang siap mendukung ekspansi perusahaan Anda.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#kontak"
                class="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Konsultasi Gratis
              </a>
              <a
                href="#layanan"
                class="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Lihat Layanan
              </a>
            </div>

            <dl class="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              <div v-for="stat in TRUST_STATS" :key="stat.label">
                <dt class="text-xs font-medium text-slate-500">{{ stat.label }}</dt>
                <dd class="mt-1 text-2xl font-bold text-slate-900">{{ stat.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img
              src="/images/hero-office.jpg"
              alt="Tim insinyur perangkat lunak NusaTech Digital berkolaborasi di ruang kerja modern"
              width="1344"
              height="756"
              class="h-auto w-full object-cover"
            >
          </div>
        </div>
      </section>

      <section id="tentang" class="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div class="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <img
              src="/images/about-team.jpg"
              alt="Jajaran tim pimpinan teknologi NusaTech Digital berdiskusi tentang arsitektur digital"
              width="1152"
              height="864"
              class="h-auto w-full object-cover"
            >
          </div>

          <div>
            <p class="text-sm font-semibold uppercase tracking-wider text-indigo-600">Tentang Kami</p>
            <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Mitra Transformasi Digital bagi Perusahaan Modern
            </h2>
            <p class="mt-4 text-base leading-relaxed text-slate-600">
              Sejak 2018, kami mendampingi perusahaan finansial, logistik, dan ritel di Indonesia dalam membangun fondasi teknologi yang stabil, terukur, dan ramah mesin pencari.
            </p>
            <p class="mt-3 text-base leading-relaxed text-slate-600">
              Pendekatan kami mengutamakan kesederhanaan arsitektur, kecepatan akses halaman, serta kemudahan pemeliharaan jangka panjang oleh tim Anda.
            </p>

            <ul class="mt-6 space-y-3 text-sm text-slate-700">
              <li v-for="point in ABOUT_HIGHLIGHTS" :key="point" class="flex items-start gap-3">
                <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-600" aria-hidden="true" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="layanan" class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold uppercase tracking-wider text-indigo-600">Layanan Kami</p>
            <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Kapabilitas Rekayasa untuk Kebutuhan Enterprise
            </h2>
            <p class="mt-3 text-base text-slate-600">
              Setiap layanan dirancang untuk menghasilkan sistem yang cepat diakses pengguna dan mudah diindeks mesin pencari.
            </p>
          </div>

          <div class="mt-10 grid gap-6 sm:grid-cols-2">
            <article
              v-for="service in SERVICES"
              :key="service.title"
              class="rounded-2xl border border-slate-200 bg-white p-7"
            >
              <p class="text-xs font-semibold uppercase tracking-wider text-indigo-600">{{ service.tag }}</p>
              <h3 class="mt-2 text-xl font-bold text-slate-900">{{ service.title }}</h3>
              <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ service.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="portofolio" class="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="grid items-center gap-10 lg:grid-cols-5">
            <div class="lg:col-span-2">
              <p class="text-sm font-semibold uppercase tracking-wider text-indigo-600">Portofolio</p>
              <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Studi Kasus Pilihan
              </h2>
              <p class="mt-4 text-base leading-relaxed text-slate-600">
                Dampak terukur yang kami hadirkan melalui modernisasi web, optimasi jalur data, dan penguatan infrastruktur produksi.
              </p>
            </div>

            <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-3">
              <img
                src="/images/portfolio-dashboard.jpg"
                alt="Tampilan dashboard analitik perusahaan pada perangkat laptop di meja kerja"
                width="1344"
                height="756"
                class="h-auto w-full object-cover"
              >
            </div>
          </div>

          <div class="mt-10 grid gap-6 md:grid-cols-3">
            <article
              v-for="study in CASE_STUDIES"
              :key="study.client"
              class="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">{{ study.sector }}</p>
              <h3 class="mt-1 text-lg font-bold text-slate-900">{{ study.client }}</h3>
              <p class="mt-2 text-sm font-semibold text-indigo-600">{{ study.result }}</p>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ study.summary }}</p>
            </article>
          </div>
        </div>
      </section>

      <FaqSection :items="FAQS" />
      <ContactSection />
    </main>

    <footer class="border-t border-slate-200 bg-slate-900 py-12 text-slate-300">
      <div class="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div class="md:col-span-2">
          <p class="text-lg font-bold text-white">{{ COMPANY_SEO.brandName }}</p>
          <p class="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            {{ COMPANY_SEO.description }}
          </p>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-white">Navigasi</p>
          <ul class="mt-4 space-y-2 text-sm">
            <li v-for="item in NAV_ITEMS" :key="item.href">
              <a :href="item.href" class="transition hover:text-white">{{ item.label }}</a>
            </li>
          </ul>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-white">Kontak</p>
          <ul class="mt-4 space-y-2 text-sm text-slate-400">
            <li>Jakarta Selatan, Indonesia</li>
            <li>
              <a :href="`mailto:${COMPANY_SEO.email}`" class="transition hover:text-white">
                {{ COMPANY_SEO.email }}
              </a>
            </li>
            <li>{{ COMPANY_SEO.phone }}</li>
          </ul>
        </div>
      </div>

      <div class="mx-auto mt-10 max-w-6xl border-t border-slate-800 px-4 pt-6 text-xs text-slate-500 sm:px-6 lg:px-8">
        &copy; 2026 {{ COMPANY_SEO.legalName }}. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  </div>
</template>
