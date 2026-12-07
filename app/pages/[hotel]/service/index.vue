<script setup lang="ts">
import type { HotelType } from '@/types/hotel'

definePageMeta({
  layout: {
    props: {
      isSearchService: true,
    },
  },
  middleware: ['key'],
})

const hotel = useState<HotelType | null>('hotel')

useSeoMeta({
  title: computed(() => (hotel.value?.namaHotel ? `${hotel.value.namaHotel} | Service` : 'Service')),
})
</script>

<template>
  <div class="pb-10">
    <section id="hero-section" class="mb-6">
      <div class="bg-white block w-full border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-hidden bg-slate-100 relative group">
          <NuxtImg
            :src="hotel?.bookingTheme.headerImage"
            :alt="hotel?.namaHotel"
            format="webp"
            class="w-full h-35 md:h-70 object-cover transition-transform duration-700 group-hover:scale-[1.01]"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <section id="service-section" class="space-y-4">
      <ModuleService/>
    </section>
  </div>
</template>