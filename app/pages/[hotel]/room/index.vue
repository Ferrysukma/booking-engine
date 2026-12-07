<script setup lang="ts">
import { useRooms } from '~/composables/room/useRooms'

definePageMeta({
  middleware: ['key'],
})

const { totalItems } = useCart()
const { hotel } = useHotel()
const { form, applied, rooms, selisih, loading, apply } = useRooms()

useSeoMeta({
  title: () => (hotel.value?.namaHotel ? `${hotel.value.namaHotel} | Booking` : 'Booking'),
})
</script>

<template>
  <div class="pb-10">
    <section id="hero-section" class="mb-6">
     <div class="block w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div class="group relative overflow-hidden bg-slate-100">
          <NuxtImg
:src="hotel?.bookingTheme?.headerImage"
            :alt="hotel?.namaHotel"
            format="webp"
           class="max-h-85 w-full object-cover transition-transform duration-700 group-hover:scale-[1.01] md:max-h-105"
            loading="lazy"
          />
        </div>
       <ModuleRoomFilter v-model="form" :loading="loading" @search="apply" />
      </div>
    </section>

    <section id="room-section" class="space-y-4">
     <div v-if="loading" class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div class="space-y-4 md:col-span-2">
          <UiSkeleton type="card" />
          <UiSkeleton type="card" />
        </div>
        <UiSkeleton type="card" />
      </div>

      <div v-else class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <ModuleRoom :rooms="rooms" :has-cart="totalItems > 0" :selisih="selisih" />

      <!-- Cart sidebar -->
        <div
v-if="totalItems > 0"
          class="md:sticky md:top-24 md:max-h-[calc(100dvh-7rem)] md:self-start md:overflow-y-auto"
        >
         <ModuleCart :rooms="rooms" :start-date="applied.startDate" :end-date="applied.endDate" />
        </div>
      </div>
    </section>
  </div>
</template>