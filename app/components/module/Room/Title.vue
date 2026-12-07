<script setup lang="ts">
import type { Room } from '@/types/room'

defineProps<{ room: Room }>()
</script>

<template>
  <div>
    <h3 class="text-left text-lg font-bold text-slate-800 md:text-xl md:tracking-tight">{{ room.room }}</h3>
    <p class="mt-0.5 flex items-center text-xs font-normal text-slate-500">
      <UIcon name="ic:baseline-person" class="mr-1 size-4 text-slate-400" />
      Max {{ room.kapasitas }} Guest/Room
      <span class="mx-2 text-slate-300">•</span>
      <UIcon name="material-symbols-light:king-bed-outline" class="mr-1 size-4 text-slate-400" />
      {{ room.stock }} Rooms
    </p>
  </div>
</template>