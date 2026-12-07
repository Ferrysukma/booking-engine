<script setup lang="ts">
import type { ExtraProduct } from '@/types/extra'

const props = defineProps<{ item: ExtraProduct }>()

const { extraList, addService } = useExtra()

const qty = computed<number>(() => extraList.value.find((e: any) => e.id === props.item.id)?.qtyEkstra ?? 0)
const soldOut = computed(() => props.item.maxQtyEkstra <= 0)
const lowStock = computed(() => !soldOut.value && props.item.maxQtyEkstra <= 5)
const atLimit = computed(() => qty.value >= props.item.maxQtyEkstra)

const imageFailed = ref(false)
</script>

<template>
  <article
    :class="[
      'group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300',
      qty > 0
        ? 'border-(--btn-bg) shadow-md ring-1 ring-(--btn-bg)'
        : 'border-slate-200 shadow-xs hover:-translate-y-0.5 hover:shadow-lg',
      soldOut && 'opacity-70',
    ]"
  >
    <!-- Gambar -->
    <div class="relative aspect-4/3 overflow-hidden bg-slate-100">
      <img
        v-if="item.gambarEkstra && !imageFailed"
        :src="item.gambarEkstra"
        :alt="item.namaEkstra"
        loading="lazy"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        @error="imageFailed = true"
      />
      <div v-else class="flex size-full items-center justify-center text-slate-300">
        <UIcon name="ic:outline-room-service" class="size-10" />
      </div>

      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/40 to-transparent" />

      <!-- Harga -->
      <span
        class="absolute bottom-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur-xs"
      >
        IDR {{ formatPrice(item.hargaEkstra) }}
      </span>

      <!-- Status stok -->
      <span
        v-if="soldOut"
        class="absolute right-2 top-2 rounded-full bg-slate-800/90 px-2 py-0.5 text-2xs font-bold uppercase tracking-wide text-white"
      >
        Sold out
      </span>
      <span
        v-else-if="lowStock"
        class="absolute right-2 top-2 rounded-full bg-amber-500 px-2 py-0.5 text-2xs font-bold text-white shadow-sm"
      >
        Only {{ item.maxQtyEkstra }} left
      </span>

      <!-- Penanda sudah dipilih -->
      <span
        v-if="qty > 0"
        class="absolute left-2 top-2 flex size-6 items-center justify-center rounded-full bg-(--btn-bg) text-(--btn-text) shadow-sm"
      >
        <UIcon name="material-symbols:check" class="size-4" />
      </span>
    </div>

    <!-- Isi -->
    <div class="flex flex-1 flex-col gap-1 p-3">
      <h4 class="line-clamp-1 text-sm font-bold text-slate-800">{{ item.namaEkstra }}</h4>
      <p class="line-clamp-2 min-h-8 text-xs leading-4 text-slate-500">{{ item.description }}</p>

      <div class="mt-auto pt-2">
        <p v-if="soldOut" class="py-1.5 text-center text-xs font-medium text-slate-400">Currently unavailable</p>

        <div v-else-if="qty > 0" class="flex items-center justify-between gap-2">
          <UiQtyStepper
            :value="qty"
            size="md"
            tone="theme"
            :can-increase="!atLimit"
            @decrease="addService(item, 'remove')"
            @increase="addService(item, 'add')"
          />
          <span class="font-mono text-xs font-bold text-slate-700">IDR {{ formatPrice(item.hargaEkstra * qty) }}</span>
        </div>

        <UiButton
          v-else
          type="button"
          class-name="w-full hover:scale-105"
          rounded="full"
          variant="theme"
          size="xs"
          @clicked="addService(item, 'add')"
        >
          <UIcon name="andrsrxn:shopping-cart-plus" class="mr-2 size-4" /> Add
        </UiButton>
      </div>
    </div>
  </article>
</template>
