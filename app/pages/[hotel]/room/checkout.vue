<script setup lang="ts">
import { useCheckoutForm } from '~/composables/checkout/useCheckoutForm'
import { useCheckoutRooms } from '~/composables/checkout/useCheckoutRooms'
import { useCheckoutSubmit } from '~/composables/checkout/useCheckoutSubmit'
import { useCheckoutTotals } from '~/composables/checkout/useCheckoutTotals'
import { usePaymentMethod } from '~/composables/usePaymentMethod'
import { usePreventUnload } from '~/composables/checkout/usePreventUnload'
import { useStayDates } from '~/composables/checkout/useStayDates'
import { useVoucher } from '~/composables/checkout/useVoucher'

definePageMeta({
  layout: {
    props: {
      fixedFooter: true,
    },
  },
  middleware: ['key'],
})

const { hotel, slug } = useHotel()
const { totalItems } = useCart()
const { stay } = useStayDates()
const { profile } = useAuthUser()

useSeoMeta({
  title: () => (hotel.value?.namaHotel ? `${hotel.value.namaHotel} | Checkout` : 'Checkout'),
})

// Tanpa keranjang atau tanggal menginap, tidak ada yang bisa di-checkout
if (totalItems.value <= 0 || !stay.value) navigateTo(`/${slug.value}/room`)

usePreventUnload()

// ---------- data & form ----------
const { rooms, loading } = useCheckoutRooms()
const totals = useCheckoutTotals(rooms)
const { cartRows, roomsTotal, roomsAfterMember } = totals

const form = useCheckoutForm(cartRows)
const { contact, bookingDetail, sameForAll, agree, errors } = form

const { submitting, paymentResponse, pay } = useCheckoutSubmit(form, totals)

// ---------- diskon member ----------
const { getData: loadMemberDiscount } = useDiscountMember()
callOnce(loadMemberDiscount)
watch(profile, loadMemberDiscount)

// ---------- voucher & metode pembayaran ----------
const voucher = useVoucher()
const payment = usePaymentMethod()

const roomList = computed(() => bookingDetail.value.map(({ roomId, paketId }) => ({ roomId, paketId })))
const openVoucher = () => voucher.open(roomList.value)
</script>

<template>
  <div>
   <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <section id="guest-section" class="p-2 md:col-span-2 md:mt-3 md:p-0">
        <template v-if="!loading">
          <ModuleExtras />

        <form @submit.prevent>
            <ModuleContact v-model="contact" v-model:same-for-all="sameForAll" :errors="errors" />
            <ModuleGuest v-model="bookingDetail" :cart-rows="cartRows" :errors="errors" />
          </form>
       </template>

      <template v-else>
          <UiSkeleton type="guest" />
          <UiSkeleton type="guest" />
       </template>
      </section>

    <section id="cart-section" class="p-2 md:top-20 md:max-h-[calc(100dvh-6rem)] md:self-start">
        <ModuleCheckoutSummary v-if="!loading" v-model:agree="agree" :rooms="rooms" :start-date="stay?.startDate"
          :end-date="stay?.endDate" :submitting="submitting" :payment-error="errors.methodPayment"
          :agree-error="errors.agree" @booking="pay" @voucher="openVoucher" @payment="payment.open" />
        <UiSkeleton v-else type="card" />
      </section>
    </div>

  <ModuleVoucher :room-list="roomList" :total-price="roomsAfterMember" />
    <ModulePayment :total-price="roomsTotal" />
    <ModuleCreditCard v-if="paymentResponse" id="modal-credit-card" :payment-data="paymentResponse" type="booking" />
   <!-- Overlay loading pembayaran -->
    <FragmentLoadingPayment :submitting="submitting" />
  </div>
</template>

