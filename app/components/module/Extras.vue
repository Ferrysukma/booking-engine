<script setup lang="ts">
import { useExtraProducts } from '~/composables/checkout/useExtraProducts'

const { extraList } = useExtra()
const { products, loading } = useExtraProducts()

const selected = computed(() => extraList.value.filter((e: any) => e.qtyEkstra > 0))
const selectedCount = computed(() => selected.value.reduce((sum: number, e: any) => sum + e.qtyEkstra, 0))
const selectedTotal = computed(() => sumExtras(selected.value))
</script>

<template>
  <!-- Sembunyikan seluruh kartu jika hotel tidak punya layanan ekstra -->
  <FragmentCard v-if="loading || products.length" class="mb-5">
    <div class="flex w-full flex-col gap-4">
      <!-- Header -->
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <span
            class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--btn-bg) text-(--btn-text) shadow-sm">
            <UIcon name="ic:outline-room-service" class="size-5" />
          </span>
          <div>
            <h3 class="text-base font-bold tracking-tight text-slate-800">Extra Services</h3>
            <p class="text-xs text-slate-500">Make your stay even better</p>
          </div>
        </div>

        <Transition name="fade-slide">
          <div v-if="selectedCount > 0" class="text-end">
            <p class="text-2xs font-semibold uppercase tracking-wider text-slate-400">{{ selectedCount }} selected</p>
            <p class="text_primary font-mono text-sm font-bold">IDR {{ formatPrice(selectedTotal) }}</p>
          </div>
        </Transition>
      </div>

      <!-- Skeleton -->
      <div v-if="loading" class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div v-for="i in 4" :key="i" class="overflow-hidden rounded-2xl border border-slate-100">
          <div class="aspect-4/3 animate-pulse bg-slate-100" />
          <div class="space-y-2 p-3">
            <div class="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
            <div class="h-3 w-full animate-pulse rounded bg-slate-100" />
            <div class="h-8 animate-pulse rounded-full bg-slate-100" />
          </div>
        </div>
      </div>

      <!-- Carousel -->
      <UCarousel v-else :items="products" arrows dots
        :ui="{ item: 'basis-1/2 md:basis-1/4 min-w-0 ps-2', container: 'ms-0 mb-2' }" class="w-full">
        <template #default="{ item }">
          <ModuleExtrasCard :item="item" />
        </template>
      </UCarousel>
    </div>
  </FragmentCard>
</template>
