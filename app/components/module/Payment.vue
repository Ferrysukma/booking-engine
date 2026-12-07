<script setup lang="ts">
import { PAYMENT_MODAL_ID, usePaymentMethod } from '~/composables/usePaymentMethod';

const props = defineProps<{ totalPrice: number }>()

const modalId = PAYMENT_MODAL_ID
const { list, loading, selected, select } = usePaymentMethod()

// Metode dengan minimal transaksi hanya tampil jika total mencukupi
const available = computed(() => list.value.filter((p) => props.totalPrice > (p.minAmount ?? 0)))
</script>

<template>
  <FragmentModal :id="modalId" size="md" title="Select Payment Method">
    <div class="max-h-[65vh] overflow-y-auto pr-1">
      <div v-if="loading" class="space-y-3 py-2">
        <div v-for="i in 3" :key="i" class="h-16 animate-pulse rounded-xl bg-slate-100" />
      </div>

      <ul v-else-if="available.length" class="my-2 space-y-2.5">
        <li v-for="method in available" :key="method.code">
          <UiOptionCard :selected="selected?.code === method.code" @click="select(method)">
            <span
              class="flex h-9 w-24 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white p-1.5 shadow-2xs">
              <NuxtImg :src="method.logo" :alt="method.name" class="max-h-6 max-w-full object-contain" />
            </span>
            <span class="ms-3 flex-1 text-xs font-semibold text-slate-800 sm:text-sm">{{ method.name }}</span>
          </UiOptionCard>
        </li>
      </ul>

      <p v-else class="py-8 text-center text-xs text-slate-400">Tidak ada metode pembayaran yang tersedia.</p>
    </div>
  </FragmentModal>
</template>
