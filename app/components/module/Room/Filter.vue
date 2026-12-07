<script setup lang="ts">
import type { formFilterType } from '@/types/formfilter'
import { usePackages } from '~/composables/room/usePackages';

defineProps<{ loading?: boolean }>()
const emit = defineEmits<{ search: [] }>()
const form = defineModel<formFilterType>({ required: true })

const { packages, loading: packagesLoading } = usePackages()
const showAll = ref(false)

const roomsGuestsLabel = computed(() => `${form.value.totalRoom} Rooms, ${form.value.guest} Guest`)
</script>

<template>
  <div
    class="grid grid-cols-1 items-start justify-center gap-4 rounded-b-2xl border-t border-slate-100 bg-white/95 p-5 backdrop-blur-xs sm:p-6 md:grid-cols-2">
    <!-- Tanggal, kamar & tamu -->
    <div class="flex w-full flex-col items-start justify-end gap-3 sm:gap-4 md:flex-row">
      <div class="w-full md:w-auto">
        <UiDatepickerRange v-model:start-date="form.startDate" v-model:end-date="form.endDate" label-start="CHECK-IN"
          label-end="CHECK-OUT" />
      </div>
      <div class="w-full md:w-auto">
        <FragmentDropdown label="ROOMS & GUESTS" :button-label="roomsGuestsLabel" color="theme_outline">
          <UiInputNumber id="rooms-quantity-input" v-model="form.totalRoom" label="Rooms" name="totalRoom" :min="1" />
          <UiInputNumber id="guest-quantity-input" v-model="form.guest" label="Guest" name="guest" :min="1" />
        </FragmentDropdown>
      </div>
    </div>

    <!-- Paket + tombol Apply -->
    <div class="w-full md:w-auto">
      <label class="mb-1.5 block px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
        Room &amp; Package
      </label>

      <div class="flex w-auto flex-wrap items-start gap-2">
        <div class="block md:max-w-2/3">
          <UiSkeleton v-if="packagesLoading" type="list" />

          <template v-else>
            <div :class="[
              'flex flex-wrap items-end gap-1.5 transition-all duration-300',
              !showAll && 'max-h-12 overflow-hidden',
            ]">
              <div v-for="paket in packages" :key="paket.id">
                <UiRadioBox :id="`packages${paket.id}`" name="packages[]" :value="paket.id"
                  :checked="form.packages.includes(paket.id)" @change="toggleItem(form.packages, paket.id)">
                  {{ paket.packageName }}
                </UiRadioBox>
              </div>
            </div>

            <button type="button"
              class="mt-1 inline-block cursor-pointer select-none text-xs font-semibold transition-colors text_secondary hover:underline"
              @click="showAll = !showAll">
              {{ showAll ? 'Hide packages' : 'More Packages...' }}
            </button>
          </template>
        </div>

        <div class="ml-auto items-start md:max-w-1/3">
          <UiButton class="px-8 py-2.5 font-bold shadow-sm transition-transform active:scale-95" variant="theme"
            :loading="loading" @click="emit('search')">
            Apply
          </UiButton>
        </div>
      </div>
    </div>
  </div>
</template>