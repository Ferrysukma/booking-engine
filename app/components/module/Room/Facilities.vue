<script setup lang="ts">
import type { Room } from '@/types/room'

defineProps<{ facilities?: Room['facility'] }>()
</script>

<template>
  <div>
    <h5 class="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Room Facilities</h5>
    <ul role="list" class="flex flex-row flex-wrap gap-x-2 gap-y-1 p-1 md:flex-col">
      <li v-for="(facility, i) in facilities" :key="i" class="flex items-center text-slate-600">
        <UIcon name="material-symbols:check" class="mr-1.5 size-3.5 shrink-0 text_primary" />
        <span class="text-xs font-normal">{{ facility.facilityName }}</span>
      </li>
    </ul>
  </div>
</template>