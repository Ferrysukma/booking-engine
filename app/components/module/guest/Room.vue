<script setup lang="ts">
import type { BookingDetail } from '@/types/booking'

const props = defineProps<{
  row?: { name?: string; paket?: string; capacity: number; quantity: number }
  index: number
  errors?: Record<string, string>
}>()
const detail = defineModel<BookingDetail>({ required: true })

const maxGuests = computed(() => (props.row ? props.row.capacity * props.row.quantity : 1))

const range = (to: number, from = 1) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => i + from)

const counts = computed(
  () =>
    [
      { key: 'adult', label: 'Adult', options: range(maxGuests.value) },
      { key: 'child', label: 'Child', options: range(maxGuests.value - detail.value.adult, 0) },
    ] as const,
)

function setCount(key: 'adult' | 'child', value: unknown) {
  if (typeof value !== 'number') return
  detail.value[key] = value
  detail.value.child = Math.min(detail.value.child, maxGuests.value - detail.value.adult)
}

const addGuest = () => (detail.value.guestData = fitGuests(detail.value.guestData, false))
const removeGuest = (g: number) => detail.value.guestData.splice(g, 1)
</script>

<template>
  <div class="rounded-2xl border border-slate-100 bg-slate-50/40 p-4 transition-shadow hover:shadow-2xs sm:p-5">
    <!-- Header kamar + jumlah tamu -->
    <div class="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
      <div>
        <h4 class="text-sm font-bold text-slate-900 sm:text-base">{{ row?.name }}</h4>
        <div class="mt-0.5 flex items-center gap-2">
          <span class="inline-flex rounded-md bg-emerald-50 px-2 py-0.5 text-2xs font-semibold text-emerald-700">
            {{ row?.paket }}
          </span>
          <span v-if="detail.room > 1" class="text-2xs font-medium text-slate-500">· {{ detail.room }} rooms</span>
        </div>
      </div>

      <div class="my-3 flex flex-wrap items-center gap-4">
        <div v-for="c in counts" :key="c.key" class="flex items-center gap-2">
          <label :for="`${c.key}-${index}`" class="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {{ c.label }}
          </label>
          <div class="w-20">
            <UiSelect
              :id="`${c.key}-${index}`"
              :model-value="detail[c.key]"
              :options="c.options"
              padding="px-2.5 py-1.5"
              @update:model-value="setCount(c.key, $event)"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
      <!-- Nama tamu -->
      <div class="space-y-3">
        <div
          v-for="(guest, g) in detail.guestData"
          :key="g"
          class="relative grid grid-cols-1 gap-2.5 rounded-xl border border-slate-100 bg-white p-3 shadow-2xs md:grid-cols-2"
        >
          <div>
            <UiInput
              :id="`first-${index}-${g}`"
              v-model="guest.firstName"
              type="text"
              :name="`first_name_${index}_${g}`"
              label="First Name"
              placeholder="First Name"
              required
            />
            <UiFieldError :message="errors?.[`bookingDetail.${index}.guestData.${g}.firstName`]" />
          </div>

          <UiInput
            :id="`last-${index}-${g}`"
            v-model="guest.lastName"
            type="text"
            :name="`last_name_${index}_${g}`"
            label="Last Name"
            placeholder="Last Name"
          />

          <!-- Tamu pertama tidak bisa dihapus: datanya dipakai untuk jam tiba & permintaan khusus -->
          <button
            v-if="g > 0"
            type="button"
            aria-label="Remove guest"
            class="absolute -right-1 -top-1 flex size-7 cursor-pointer items-center justify-center rounded-full border bg-red-500 text-white shadow-sm"
            @click="removeGuest(g)"
          >
            <UIcon name="ant-design:close-outlined" class="size-3" />
          </button>
        </div>

        <UiButton type="button" variant="custom" class-name="w-full" @clicked="addGuest">
          <UIcon name="andrsrxn:plus" class="mr-2 size-4" /> Add Guest
        </UiButton>
      </div>

      <!-- Jam tiba & permintaan khusus -->
      <div
        v-if="detail.guestData[0]"
        class="grid h-fit grid-cols-1 gap-2.5 rounded-xl border border-slate-100 bg-white p-3 shadow-2xs md:grid-cols-3"
      >
        <UiInput
          :id="`time-${index}`"
          v-model="detail.guestData[0].estimatedArrivalTime"
          type="time"
          :name="`arrival_time_${index}`"
          label="Arrival Time"
        />
        <div class="md:col-span-2">
          <UiTextarea
            :id="`special-${index}`"
            v-model="detail.guestData[0].specialRequest"
            :name="`special_request_${index}`"
            label="Special Request"
            placeholder="e.g. Non-smoking, high floor..."
          />
        </div>
      </div>
    </div>
  </div>
</template>
