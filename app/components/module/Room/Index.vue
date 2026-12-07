<script setup lang="ts">
import type { Room } from '@/types/room'

defineProps<{
  rooms?: Room[]
  hasCart: boolean // true = ada sidebar cart, layout jadi lebih sempit
  selisih?: number
}>()

const MAX_VISIBLE = 3

// id ruangan yang daftar paketnya sedang dibuka semua
const expanded = ref<number[]>([])
const isExpanded = (id: number) => expanded.value.includes(id)

const visiblePackages = (room: Room) => {
  const all = room.paket ?? []
  return isExpanded(room.roomId) ? all : all.slice(0, MAX_VISIBLE)
}
</script>

<template>
  <div :class="['flex flex-col space-y-4', hasCart ? 'md:col-span-2' : 'md:col-span-3']">
    <FragmentCard v-for="room in rooms" :key="room.roomId">
      <!-- Nama (mobile) -->
      <ModuleRoomTitle :room="room" class="mb-2 md:hidden" />

      <FragmentCarousel id="rooms-carousel" :images="room.listImage" :is-cart="hasCart" indicators />

      <div :class="['md:ml-6 md:grid md:grid-cols-3 md:gap-2', hasCart ? 'md:w-1/2' : 'md:w-2/3']">
        <!-- Nama (desktop) -->
        <div class="col-span-3 border-b border-slate-100">
          <ModuleRoomTitle :room="room" class="hidden md:block" />
          <UiPopover v-if="hasCart" class="w-25">
            <div class="p-2">
              <ModuleRoomFacilities :facilities="room.facility" />
            </div>
          </UiPopover>
        </div>

        <!-- Fasilitas -->
        <div :class="['pt-2 md:border-r md:border-slate-100', hasCart && 'md:hidden']">
          <ModuleRoomFacilities :facilities="room.facility" />
        </div>

        <!-- Daftar paket -->
        <div :class="['flex w-full flex-col', hasCart ? 'md:col-span-3' : 'md:col-span-2']">
          <ModuleRoomPackageRow v-for="pkg in visiblePackages(room)" :key="pkg.paketId" :room="room" :pkg="pkg"
            :nights="selisih ?? 1" />

          <button v-if="(room.paket?.length ?? 0) > MAX_VISIBLE" type="button"
            class="mt-2 inline-flex cursor-pointer select-none items-center p-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-800"
            @click="toggleItem(expanded, room.roomId)">
            {{ isExpanded(room.roomId) ? 'Hide Packages' : 'More Packages' }}
            <UIcon name="material-symbols:keyboard-arrow-down"
              :class="['ml-1 size-4 transition-transform duration-200', isExpanded(room.roomId) && 'rotate-180']" />
          </button>
        </div>
      </div>
    </FragmentCard>
  </div>
</template>