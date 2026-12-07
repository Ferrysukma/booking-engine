<script setup lang="ts">
import type { Room } from '@/types/room'
import type { CartLineGroup } from '@/types/checkout'
import { usePaymentMethod } from '~/composables/usePaymentMethod';
import { useVoucher } from '~/composables/checkout/useVoucher';
import { useCheckoutTotals } from '~/composables/checkout/useCheckoutTotals';

const props = defineProps<{
  rooms?: Room[]
  startDate?: string | null
  endDate?: string | null
  submitting?: boolean
  paymentError?: string
  agreeError?: string
}>()
const emit = defineEmits<{ booking: []; voucher: []; payment: [] }>()
const agree = defineModel<boolean>('agree', { default: false })

const { slug } = useHotel()
const { selected: payment } = usePaymentMethod()
const { label: voucher } = useVoucher()
const { extraList } = useExtra()
const privacyPolicy = useCookie<string>('privacy-policy')

const { groupedCart, roomsTotal, extrasTotal, memberDiscount, voucherDiscount, grandTotal } =
  useCheckoutTotals(() => props.rooms)

// Layanan ekstra ditampilkan dengan format yang sama seperti kamar
const groups = computed<CartLineGroup[]>(() => {
  const rooms = groupedCart.value as CartLineGroup[]
  if (!extraList.value.length) return rooms

  return [
    ...rooms,
    {
      roomId: 'extras',
      name: 'Extra Service',
      subtotal: extrasTotal.value,
      detail: extraList.value.map((e: any) => ({
        id: String(e.idEkstra),
        paket: e.namaEkstra,
        quantity: e.qtyEkstra,
        total: extraLineTotal(e),
      })),
    },
  ]
})
</script>

<template>
  <FragmentCard class="mb-11">
    <div class="flex w-full flex-col">
      <h4 class="mb-3 text-lg font-bold text-slate-800">Booking Details</h4>

      <ModuleCartDates :start-date="startDate" :end-date="endDate" />
      <ModuleCartRoomList :groups="groups" />

      <!-- Voucher -->
      <div class="mt-2 border-t border-slate-100 pt-3">
        <button type="button"
          class="flex w-full cursor-pointer items-center justify-between rounded-xl border border-dashed border-emerald-300 bg-emerald-50/60 px-4 py-2.5 text-slate-800 transition-all hover:border-emerald-400 hover:bg-emerald-50 active:scale-[0.99]"
          @click="emit('voucher')">
          <span class="flex items-center gap-2">
            <UIcon name="energy-icons:coupon-48" class="size-5 text-emerald-600" />
            <span :class="['text-xs font-semibold', voucher ? 'font-bold text-emerald-700' : 'text-slate-600']">
              {{ voucher ? `${voucher.voucher.discCode} - ${voucher.voucher.discName}` : 'Apply Promo Code' }}
            </span>
          </span>
          <span class="text-2xs font-bold uppercase tracking-wider text-emerald-600">
            {{ voucher ? 'Change' : 'Select' }}
          </span>
        </button>
      </div>

      <hr class="my-3 border-t border-slate-100" />

      <!-- Ringkasan harga -->
      <dl class="space-y-1.5 py-1 text-sm">
        <div class="flex justify-between">
          <dt class="font-medium text-slate-600">Total</dt>
          <dd class="font-mono font-bold text-slate-800">IDR {{ formatPrice(roomsTotal + extrasTotal) }}</dd>
        </div>
        <div v-if="memberDiscount > 0" class="flex justify-between text-emerald-600">
          <dt class="font-medium">Discount Member</dt>
          <dd class="font-mono font-bold">- IDR {{ formatPrice(memberDiscount) }}</dd>
        </div>
        <div v-if="voucherDiscount > 0" class="flex justify-between text-emerald-600">
          <dt class="font-medium">Discount Voucher</dt>
          <dd class="font-mono font-bold">- IDR {{ formatPrice(voucherDiscount) }}</dd>
        </div>
        <div class="flex justify-between border-t border-slate-100 pt-2 text-base">
          <dt class="font-bold text-slate-900">Total Payment</dt>
          <dd class="font-mono font-bold text-slate-900">IDR {{ formatPrice(grandTotal) }}</dd>
        </div>
      </dl>

      <!-- Metode pembayaran -->
      <div class="my-4 space-y-2">
        <h5 class="text-xs font-bold uppercase tracking-wider text-slate-400">Payment Method</h5>

        <button type="button"
          class="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3 transition-colors hover:border-slate-300"
          @click="emit('payment')">
          <span v-if="!payment" class="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <UIcon name="material-symbols:credit-card-outline" class="size-5 text-slate-400" />
            Select Payment Method
          </span>
          <span v-else class="flex items-center">
            <NuxtImg :src="payment.logo" :alt="payment.name" class="mr-2.5 h-5 max-w-20 object-contain"
              loading="lazy" />
            <span class="text-xs font-bold text-slate-800">{{ payment.name }}</span>
          </span>
          <span class="text-xs font-semibold text-emerald-600">{{ payment ? 'Change' : 'Select' }}</span>
        </button>
        <UiFieldError :message="paymentError" />

        <div class="pt-1">
          <UiCheckBox id="terms" v-model="agree" name="terms" required>
            By booking, you have agreed to our
            <a :href="privacyPolicy ?? '#'" target="_blank" rel="noopener"
              class="font-semibold text-emerald-400 hover:underline">
              Terms &amp; Conditions
            </a>
          </UiCheckBox>
          <UiFieldError :message="agreeError" />
        </div>
      </div>

      <UiButton class="mt-3 w-full font-bold transition-transform active:scale-[0.98]" variant="theme"
        :loading="submitting" :disabled="submitting" @clicked="emit('booking')">
        {{ submitting ? 'Memproses Pembayaran...' : 'Pay Now' }}
      </UiButton>

      <NuxtLink :to="`/${slug}/room`">
        <UiButton class="mt-2.5 w-full" variant="outline">Change Order</UiButton>
      </NuxtLink>
    </div>
  </FragmentCard>
</template>
