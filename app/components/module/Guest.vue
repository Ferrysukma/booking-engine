<script setup lang="ts">
import type { BookingDetail } from '@/types/booking'

const props = defineProps<{
  cartRows: any[]
  errors?: Record<string, string>
}>()
const bookingDetail = defineModel<any[]>({ required: true })

const rowOf = (d: BookingDetail) =>
  props.cartRows.find((r) => String(r.roomId) === d.roomId && String(r.packageId) === d.paketId)
</script>

<template>
  <FragmentCard>
    <div class="flex w-full flex-col gap-3">
      <div class="flex items-center gap-2 border-b border-slate-100 pb-2">
        <UIcon name="material-symbols:person-outline" class="size-5 text-slate-400" />
        <h3 class="text-base font-bold tracking-tight text-slate-800">Guest Information</h3>
      </div>

      <ModuleGuestRoom
        v-for="(detail, i) in bookingDetail"
        :key="`${detail.roomId}-${detail.paketId}`"
        v-model="bookingDetail[i]" :row="rowOf(detail)" :index="i" :errors="errors" />
    </div>
  </FragmentCard>
</template>
