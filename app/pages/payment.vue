<script setup lang="ts">
import { paymentInstructions } from '~/data/PaymentInstruction'

definePageMeta({
  layout: false
})

const { decode } = useBase64()

const route = useRoute()
const key = useCookie('slug')
const data: any = route.query.data

const payment = computed(() => {
  if (!data) return {}
  try {
    return JSON.parse(decode(data))
  } catch (e) {
    console.error('Failed to parse payment data:', e)
    return {}
  }
})

console.log(payment.value)

const copiedVa = ref(false)
const copiedAmount = ref(false)

async function copyText(text: string, type: 'va' | 'amount') {
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    if (type === 'va') {
      copiedVa.value = true
      setTimeout(() => (copiedVa.value = false), 2000)
    } else {
      copiedAmount.value = true
      setTimeout(() => (copiedAmount.value = false), 2000)
    }
  } catch (err) {
    console.error('Failed to copy text:', err)
  }
}

const instructions = paymentInstructions.find(
  (item) => item.code === payment.value.paymentCode
);

const QRCode = ['qris', 'paccash', 'shopeepay', 'gopay']

useSeoMeta({
  title: 'Payment | Booking Engine',
})
</script>

<template>
  <section class="min-h-dvh bg-slate-50 flex items-center justify-center py-8 px-4 sm:px-6">
    <div class="max-w-xl w-full mx-auto bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden">
      <!-- Header Status -->
      <div class="bg-gradient-to-r from-sky-600 to-sky-500 text-white p-6 sm:p-7 text-center relative overflow-hidden">
        <div
          class="w-14 h-14 bg-white/20 backdrop-blur-xs rounded-full flex items-center justify-center mx-auto mb-3.5 shadow-inner ring-4 ring-white/10">
          <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 class="text-xl sm:text-2xl font-bold text-white tracking-tight">Your order was successful!</h1>
        <p v-if="payment.paymentCode" class="text-emerald-100 text-xs sm:text-sm mt-1.5 font-medium">Complete the payment before the deadline
          expires.</p>
      </div>

      <!-- Batas Waktu & Detail Pembayaran -->
      <div class="p-5 sm:p-6 border-b border-slate-100">
        <!-- Batas Waktu Pembayaran -->
        <div v-if="payment.paymentCode"
          class="bg-amber-50/80 border border-amber-200/90 rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-3 mb-5 shadow-2xs">
          <div class="flex items-center gap-2 text-amber-800">
            <svg class="w-4 h-4 shrink-0 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs font-semibold tracking-wide uppercase">Pay before</span>
          </div>
          <span class="text-xs sm:text-sm font-bold text-amber-950 text-right">
           {{ payment.va_exp_date ? dateFormatterLabel(payment.va_exp_date) :
              dateFormatterLabel(payment.response.expiredDate) }} WIB
          </span>
        </div>

        <!-- Detail Virtual Account -->
        <div class="space-y-4">
          <div class="flex items-center justify-between border-slate-100">
            <span class="text-xs font-medium text-slate-500 uppercase tracking-wider">Booking Code</span>
            <span
              class="inline-flex items-center font-semibold text-slate-800 text-sm bg-slate-100 px-2.5 py-1 rounded-md">
              {{ payment.paymentCode ?  payment.orderId : payment.order_id }}
            </span>
          </div>
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <span class="text-xs font-medium text-slate-500 uppercase tracking-wider">Payment Method</span>
            <span class="inline-flex items-center font-semibold text-slate-800 text-sm bg-slate-100 px-2.5 py-1 rounded-md">
              {{ payment.paymentCode ? payment.paymentMethodName.toUpperCase() : payment.paymentMethodName }}
            </span>
          </div>
          <div v-if="!payment.paymentCode" class="flex items-center justify-between pb-3 border-b border-slate-100">
            <span class="text-xs font-medium text-slate-500 uppercase tracking-wider">Merchant</span>
            <span class="inline-flex items-center font-semibold text-slate-800 text-sm bg-slate-100 px-2.5 py-1 rounded-md">
              {{ payment.bank.toUpperCase() }}
            </span>
          </div>

          <div v-if="payment.paymentCode && !QRCode.includes(payment.paymentCode)">
            <span class="text-xs font-medium text-slate-500 uppercase tracking-wider block mb-1.5">Virtual
              Account Number</span>
            <div
              class="flex items-center justify-between bg-slate-50 hover:bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 transition">
              <span class="font-mono text-base sm:text-lg font-bold tracking-wider text-slate-900 select-all">
                {{ payment.va_code || '-' }}
              </span>
              <button type="button"
                class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
               :class="copiedVa ? 'bg-sky-600 text-white' : 'text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200/60'"
                @click="copyText(payment.va_code, 'va')">
                <svg v-if="copiedVa" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{{ copiedVa ? 'Copied !' : 'Copy' }}</span>
              </button>
            </div>
          </div>

          <div>
            <span class="text-xs font-medium text-slate-500 uppercase tracking-wider block mb-1.5">Total
              Payment</span>
            <div
              class="flex items-center justify-between bg-slate-50 hover:bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 transition">
              <span class="font-mono text-base sm:text-lg font-bold text-slate-900">
                {{ formatPrice(payment.paymentCode ?( QRCode.includes(payment.paymentCode) ? payment.response.grossAmount : payment?.gross_amount) : payment.gross_amount)  }}
              </span>
              <button v-if="payment.paymentCode" type="button"
                class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
               :class="copiedAmount ? 'bg-sky-600 text-white' : 'text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200/60'"
               @click="copyText(String((QRCode.includes(payment.paymentCode) ? payment.response.grossAmount : payment.gross_amount) || ''), 'amount')">
                <svg v-if="copiedAmount" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{{ copiedAmount ? 'Copied !' : 'Copy' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Tata Cara Pembayaran (Accordion) -->
      <div v-if="payment.paymentCode">
        <div v-if="!QRCode.includes(payment.paymentCode)" class="p-5 sm:p-6">
          <h2 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3.5 flex items-center gap-2">
            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            How to Pay
          </h2>

          <div class="space-y-3">
          <div v-if="instructions">
              <details v-for="(instruction, index) in instructions.data" :key="index"
                class="group border border-slate-200 rounded-xl overflow-hidden shadow-2xs transition-all">
                <summary
                  class="flex items-center justify-between p-4 font-semibold text-sm cursor-pointer bg-slate-50/70 hover:bg-slate-100/70 transition-colors select-none text-slate-800">
                  <span class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  {{ instruction.title }}
                  </span>
                  <svg class="w-4 h-4 text-slate-400 transition-transform duration-200 group-open:rotate-180" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div class="p-4 pt-3 text-sm text-slate-600 border-t border-slate-100 bg-white leading-relaxed">
                  <ol class="list-decimal list-inside space-y-2">
                  <li v-for="(item, i) in instruction.text" :key="i" v-html="item"></li>
                  </ol>
                </div>
              </details>
          </div>
          </div>
        </div>
      </div>

      <!-- QR Code -->
      <div v-if="payment.paymentCode">
        <div v-if="QRCode.includes(payment.paymentCode)" class="p-2">
          <NuxtImg :src="payment.response.redirectUrl" alt="QRIS" class="mx-auto h-60 w-60" />
        </div>
      </div>
      <!-- Tombol Aksi -->
      <div class="p-5 sm:p-6">
        <div class="mt-6 space-y-2.5">
          <NuxtLink :to="key ? `/${key}/${payment.transactionType === 'service' ? 'service' : 'room'}` : '/'">
            <button type="button" class="w-full bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white font-semibold py-3.5 px-4 rounded-xl transition duration-200 shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer text-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Back to Home
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>