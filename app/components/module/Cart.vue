<script setup lang="ts">
import type { Room } from '@/types/room'

const props = defineProps<{
  rooms?: Room[]
  startDate?: string | null
  endDate?: string | null
}>()

const open = ref(false)
const { totalRooms } = useCartSummary(() => props.rooms)
</script>

<template>
  <div>
    <!-- Desktop -->
    <FragmentCard class="hidden md:flex">
      <div class="flex w-full flex-col">
        <h4 class="mb-3 text-lg font-bold text-slate-800">Booking Details</h4>
        <ModuleCartBody :rooms="rooms" :start-date="startDate" :end-date="endDate" />
      </div>
    </FragmentCard>

    <!-- Mobile: tombol + drawer -->
    <button
      v-if="!open"
      type="button"
      aria-label="View Cart"
      class="bg_theme fixed bottom-6 right-6 z-100 flex h-13 w-13 animate-bounce cursor-pointer items-center justify-center rounded-full text-white shadow-xl transition-all duration-300 hover:opacity-95 focus:outline-none active:scale-95 md:hidden"
      @click="open = true"
    >
      <UIcon name="material-symbols:shopping-cart-rounded" class="size-6" />
      <span
        v-if="totalRooms > 0"
        class="absolute -right-1 -top-1.5 inline-flex size-6 items-center justify-center rounded-full border-2 border-white bg-red-500 text-xs font-bold text-white shadow-sm"
      >
        {{ totalRooms }}
      </span>
    </button>

    <FragmentDrawer v-model="open" title="Booking Details">
      <ModuleCartBody :rooms="rooms" :start-date="startDate" :end-date="endDate" @close="open = false" />
    </FragmentDrawer>
  </div>
</template>
