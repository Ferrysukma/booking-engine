<script setup lang="ts">
import type { Room } from '@/types/room'
import { useStayDates } from '~/composables/checkout/useStayDates';

const props = defineProps<{
  rooms?: Room[]
  startDate?: string | null
  endDate?: string | null
}>()
const emit = defineEmits<{ close: [] }>()

const { slug } = useHotel()
const { setStay } = useStayDates()
const { groupedCart, totalPrice, totalRooms } = useCartSummary(() => props.rooms)

async function checkout() {
  if (totalRooms.value <= 0) {
    emit('close')
    return
  }
  setStay(props.startDate, props.endDate)
  await navigateTo(`/${slug.value}/room/checkout`)
}
</script>

<template>
  <div class="flex w-full flex-col">
    <ModuleCartDates :start-date="startDate" :end-date="endDate" />

    <div class="max-h-96 overflow-y-auto pr-1">
      <ModuleCartRoomList :groups="groupedCart" editable />
    </div>

    <div class="mt-2 flex items-center justify-between border-t border-slate-100 pt-3">
      <span class="text-sm font-medium text-slate-600">Total</span>
      <span class="font-mono text-sm font-bold text-slate-900">IDR {{ formatPrice(totalPrice) }}</span>
    </div>

    <UiButton class="mt-4 w-full transition-transform active:scale-95" variant="theme" @click="checkout">
      {{ totalRooms > 0 ? 'Complete Booking' : 'Close' }}
    </UiButton>
  </div>
</template>
