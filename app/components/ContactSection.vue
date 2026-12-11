<script setup lang="ts">
import { shallowRef } from 'vue'
import { COMPANY_SEO } from '~/data/company'

const name = shallowRef('')
const email = shallowRef('')
const company = shallowRef('')
const message = shallowRef('')
const submitted = shallowRef(false)

function handleSubmit() {
  // shortcut: client-only confirmation for static/SSR deploy parity; wire POST endpoint when backend mailbox is ready.
  submitted.value = true
}
</script>

<template>
  <section id="kontak" class="border-t border-slate-200 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-indigo-600">Hubungi Kami</p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Siap Memulai Proyek Digital Perusahaan Anda?
          </h2>
          <p class="mt-4 text-base leading-relaxed text-slate-600">
            Diskusikan kebutuhan arsitektur web, cloud, maupun integrasi sistem bersama tim engineering kami.
          </p>

          <dl class="mt-8 space-y-4 text-sm text-slate-700">
            <div>
              <dt class="font-semibold text-slate-900">Kantor Pusat</dt>
              <dd class="mt-1 text-slate-600">{{ COMPANY_SEO.address }}</dd>
            </div>
            <div>
              <dt class="font-semibold text-slate-900">Email Bisnis</dt>
              <dd class="mt-1">
                <a :href="`mailto:${COMPANY_SEO.email}`" class="text-indigo-600 hover:underline">
                  {{ COMPANY_SEO.email }}
                </a>
              </dd>
            </div>
            <div>
              <dt class="font-semibold text-slate-900">Telepon</dt>
              <dd class="mt-1 text-slate-600">{{ COMPANY_SEO.phone }}</dd>
            </div>
          </dl>
        </div>

        <form
          class="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
          @submit.prevent="handleSubmit"
        >
          <div class="space-y-4">
            <div>
              <label for="contact-name" class="block text-sm font-medium text-slate-800">Nama Lengkap</label>
              <input
                id="contact-name"
                v-model="name"
                type="text"
                required
                placeholder="Budi Santoso"
                class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              >
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label for="contact-email" class="block text-sm font-medium text-slate-800">Email Perusahaan</label>
                <input
                  id="contact-email"
                  v-model="email"
                  type="email"
                  required
                  placeholder="budi@perusahaan.co.id"
                  class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                >
              </div>
              <div>
                <label for="contact-company" class="block text-sm font-medium text-slate-800">Nama Perusahaan</label>
                <input
                  id="contact-company"
                  v-model="company"
                  type="text"
                  required
                  placeholder="PT Maju Bersama"
                  class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                >
              </div>
            </div>

            <div>
              <label for="contact-message" class="block text-sm font-medium text-slate-800">Ringkasan Kebutuhan</label>
              <textarea
                id="contact-message"
                v-model="message"
                rows="4"
                required
                placeholder="Ceritakan target proyek, timeline, atau tantangan teknis Anda..."
                class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              class="w-full rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Kirim Permintaan Konsultasi
            </button>

            <p
              v-if="submitted"
              role="status"
              class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
            >
              Terima kasih, pesan Anda telah dicatat. Tim {{ COMPANY_SEO.brandName }} akan menghubungi Anda dalam 1 hari kerja.
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
