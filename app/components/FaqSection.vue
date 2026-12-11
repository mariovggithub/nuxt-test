<script setup lang="ts">
import { shallowRef } from 'vue'
import type { FaqItem } from '~/data/company'

defineProps<{
  items: readonly FaqItem[]
}>()

const openIndex = shallowRef<number | null>(0)

function toggleItem(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-sm font-semibold uppercase tracking-wider text-indigo-600">FAQ</p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Pertanyaan yang Sering Diajukan
        </h2>
        <p class="mt-3 text-base text-slate-600">
          Informasi singkat mengenai proses kerja, standar teknis, dan layanan purna jual kami.
        </p>
      </div>

      <div class="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        <div v-for="(faq, index) in items" :key="faq.question" class="p-6">
          <h3>
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-slate-900"
              :aria-expanded="openIndex === index"
              :aria-controls="`faq-panel-${index}`"
              @click="toggleItem(index)"
            >
              <span>{{ faq.question }}</span>
              <span class="shrink-0 text-xl font-normal text-indigo-600" aria-hidden="true">
                {{ openIndex === index ? '−' : '+' }}
              </span>
            </button>
          </h3>
          <div
            v-show="openIndex === index"
            :id="`faq-panel-${index}`"
            class="mt-3 text-sm leading-relaxed text-slate-600"
          >
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
