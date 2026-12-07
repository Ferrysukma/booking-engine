<script setup lang="ts">
import type { RoomRef } from '@/types/checkout'
import { useVoucher, VOUCHER_MODAL_ID } from '~/composables/checkout/useVoucher';

const props = defineProps<{
  roomList: RoomRef[]
  totalPrice: number // total kamar setelah diskon member
}>()

const modalId = VOUCHER_MODAL_ID
const { label, list, apply } = useVoucher()

const code = ref(label.value?.voucher?.discCode ?? '')
const error = ref('')
const applying = ref(false)

async function submit() {
  applying.value = true
  error.value = await apply(code.value, props.roomList, props.totalPrice)
  applying.value = false
}
</script>

<template>
  <FragmentModal :id="modalId" size="md" title="Apply Promo Voucher">
    <div class="py-1">
      <ul v-if="list.length" class="my-3 max-h-[60vh] space-y-2.5 overflow-y-auto pr-1">
        <li v-for="item in list" :key="item.discountCode">
          <UiOptionCard :selected="code === item.discountCode" @click="code = item.discountCode">
            <span :class="[
              'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors',
              code === item.discountCode ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500',
            ]"
            >
              <UIcon name="energy-icons:coupon-48" class="size-6" />
            </span>

            <span class="ms-3 min-w-0 flex-1">
              <span class="block font-mono text-xs font-bold uppercase tracking-wider text-slate-800">
                {{ item.discountCode }}
              </span>
              <span class="mt-0.5 line-clamp-1 block text-xs text-slate-500">{{ item.discountName }}</span>
            </span>

            <span
              class="ms-2 rounded-md border border-amber-200 bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
              {{ item.value }}
            </span>
          </UiOptionCard>
        </li>
      </ul>

      <p v-else class="py-6 text-center text-xs text-slate-400">Tidak ada voucher yang dapat digunakan saat ini.</p>

      <p v-if="error" class="mt-2 text-end text-xs font-medium text-red-600">{{ error }}</p>

      <div class="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
        <UiButton
          type="button"
          variant="theme"
          padding="md"
          class-name="px-6 py-2.5 font-bold shadow-sm active:scale-95 transition-transform"
          :loading="applying"
          :disabled="!code" @clicked="submit"
        >
          {{ applying ? 'Menerapkan...' : 'Apply Voucher' }}
        </UiButton>
      </div>
    </div>
  </FragmentModal>
</template>
