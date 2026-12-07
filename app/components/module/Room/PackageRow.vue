<script setup lang="ts">
import type { Room } from '@/types/room'

type RoomPackage = NonNullable<Room['paket']>[number]

const props = defineProps<{ room: Room; pkg: RoomPackage; nights: number }>()

const { addToCart, getRemaining, getPackageQuantity } = useCart()

const inStock = computed(() => props.room.stock > 0)
const remaining = computed(() => getRemaining(props.room.roomId, props.room.stock))
const soldOutInCart = computed(() => remaining.value <= 0)
const selected = computed(() => getPackageQuantity(props.room.roomId, props.pkg.paketId))

// Jumlah yang diinginkan user, dibatasi sisa stok
const wanted = ref(1)
const qty = computed(() => Math.max(1, Math.min(wanted.value, remaining.value || 1)))

const buttonLabel = computed(() => {
  if (soldOutInCart.value) return 'Empty Stock'
  return selected.value > 0 ? 'Book More' : 'Book'
})

// Indikator "Added!" selama 1,2 detik
const added = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function book() {
  addToCart(props.room.roomId, props.pkg.paketId, qty.value, props.room.stock)
  added.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (added.value = false), 1200)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div
    class="rounded-xl border-t border-slate-100 p-3 transition-colors duration-150 first:border-t-0 hover:bg-slate-50/70">
    <div class="grid grid-cols-2 items-center gap-y-2.5 md:grid-cols-4">
      <!-- Info paket -->
      <div class="md:order-1">
        <h4 class="mb-1 text-sm font-bold text-slate-800">{{ pkg.category }}</h4>
        <p class="mb-0.5 flex items-center text-2xs text-slate-500">
          <UIcon name="material-symbols:vertical-shades-closed" class="mr-1 size-3 text-slate-400" />
          Cancellation Policy
        </p>
        <p class="flex items-center text-2xs text-slate-500">
          <UIcon name="streamline-block:drink-food-food" class="mr-1 size-3 text-slate-400" />
          Breakfast {{ pkg.breakfast ? 'Included' : 'Excluded' }}
        </p>
      </div>

      <!-- Harga -->
      <div class="text-right md:order-3">
        <p v-if="pkg.basePrice > pkg.priceAfterDisc" class="text-2xs font-normal text-red-500 line-through">
          IDR {{ formatPrice(pkg.basePrice) }}
        </p>
        <h4 class="text-base font-bold text-slate-900">IDR {{ formatPrice(pkg.priceAfterDisc) }}</h4>
        <p class="text-2xs font-normal text-slate-400">Rate For {{ nights }} Night</p>
      </div>

      <!-- Jumlah / stok habis -->
      <div v-if="inStock" class="w-16 md:order-2 md:justify-self-end">
        <UiInput :id="`quantity-${room.roomId}-${pkg.paketId}`" :model-value="qty" type="number" name="quantity[]"
          class-name="text-center font-bold text-slate-800 rounded-lg" min="1" :max="remaining"
          @update:model-value="wanted = Math.max(1, Number($event) || 1)" />
      </div>
      <div v-else class="md:order-2 md:flex md:items-center md:justify-self-end">
        <span class="inline-flex rounded bg-red-50 px-2 py-1 text-2xs font-semibold text-red-600">Out of Stock</span>
      </div>

      <!-- Tombol -->
      <div class="text-right md:order-4">
        <UiButton v-if="inStock" :disabled="soldOutInCart" class="ml-2 w-full transition-transform active:scale-95"
          :variant="soldOutInCart ? 'outline' : 'theme'" @clicked="book">
          <span v-if="added" class="inline-flex items-center gap-1 text-xs font-bold">
            <UIcon name="material-symbols:check-circle" class="size-4 animate-bounce" /> Added!
          </span>
          <span v-else>{{ buttonLabel }}</span>
        </UiButton>

        <Transition name="fade-slide">
          <p v-if="selected > 0"
            class="mt-1 flex items-center justify-end gap-1 text-right text-xs font-medium text_primary">
            <UIcon name="material-symbols:check" class="size-3.5" />
            {{ selected }} Room Selected
          </p>
        </Transition>
      </div>
    </div>
  </div>
</template>