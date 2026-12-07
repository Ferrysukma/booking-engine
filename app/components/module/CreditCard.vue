<script setup lang="ts">
const { loadScript } = useMidtrans()
const { closeModal } = useModal()

interface Props {
  paymentData: any
  id: string
  type: string
}

const props = defineProps<Props>()

const loading = ref(false)
const errorMessage = ref('')
const paymentMessage = ref('')
const tokenId = ref('')
const redirectUrl = ref('')
const showCvv = ref(false)
const touched = reactive({ number: false, month: false, year: false, cvv: false })
const key = useCookie('slug')
const theme = useCookie<any>('theme')
console.log('theme', theme.value)

const buttonBackgroundColor = useState<string>('buttonBackgroundColor', () => theme.value.buttonBackgroundColor)
const buttonTextColor = useState<string>('buttonTextColor', () => theme.value.buttonTextColor)

const buttonStyle = computed(() => ({
  backgroundColor: buttonBackgroundColor.value,
  color: buttonTextColor.value
}))

const card = reactive({
  number: '',
  month: '',
  year: '',
  cvv: ''
})

const paymentResponse = useState<any>('paymentResponse')

// Reference Midtrans3DS component
const midtrans3ds = ref<{
  openAuthentication: () => Promise<void>
  closeModal: () => void
} | null>(null)

// ── Formatting ──────────────────────────────────────────────────────────────
const formatCardNumber = (e: Event) => {
  const input = e.target as HTMLInputElement
  const digits = input.value.replace(/\D/g, '').slice(0, 16)
  card.number = digits.replace(/(.{4})/g, '$1 ').trim()
}

const onlyDigits = (e: Event, field: 'month' | 'year' | 'cvv', max: number) => {
  const input = e.target as HTMLInputElement
  const digits = input.value.replace(/\D/g, '').slice(0, max)
  card[field] = digits
}

// ── Validation ───────────────────────────────────────────────────────────────
const cardDigitsOnly = computed(() => card.number.replace(/\s/g, ''))

const errors = computed(() => {
  const now = new Date()
  const currentYear = now.getFullYear() % 100   // 2-digit
  const currentMonth = now.getMonth() + 1

  const month = parseInt(card.month, 10)
  const year = parseInt(card.year, 10)

  const monthValid = card.month.length === 2 && month >= 1 && month <= 12
  const yearValid = card.year.length === 2 && year >= currentYear
  const notExpired = !(year === currentYear && month < currentMonth)

  return {
    number: cardDigitsOnly.value.length !== 16 ? 'Card Number not valid' : '',
    month: !monthValid ? 'Month must be 2 digits (01–12)' : '',
    year: !yearValid ? 'Year must be 2 digits (YY)'
      : !notExpired ? 'The card has expired' : '',
    cvv: card.cvv.length !== 3 ? 'CVV must be 3 digits number' : '',
  }
})

const isFormValid = computed(() =>
  !errors.value.number && !errors.value.month && !errors.value.year && !errors.value.cvv
  && card.number && card.month && card.year && card.cvv
)

// Detect card brand from first digits
const cardBrand = computed(() => {
  const n = cardDigitsOnly.value
  if (/^4/.test(n)) return 'visa'
  if (/^5[1-5]/.test(n)) return 'mastercard'
  if (/^3[47]/.test(n)) return 'amex'
  if (/^6011/.test(n)) return 'discover'
  return 'generic'
})

// ── Midtrans ─────────────────────────────────────────────────────────────────

// Load Midtrans JS
onMounted(async () => {
  try {
    await loadScript(paymentResponse.value.midtransClientKey)
  } catch (error: any) {
    errorMessage.value = error.message
  }
})

// Step 1: Get Card Token
const getCardToken = async () => {
  // mark all as touched to show errors
  Object.keys(touched).forEach(k => (touched as any)[k] = true)
  if (!isFormValid.value || loading.value) return

  loading.value = true
  errorMessage.value = ''
  paymentMessage.value = ''
  tokenId.value = ''

  try {
    await loadScript(paymentResponse.value.midtransClientKey)

    window.MidtransNew3ds.getCardToken(
      {
        card_number: cardDigitsOnly.value,
        card_exp_month: card.month,
        card_exp_year: card.year,
        card_cvv: card.cvv
      },
      {
        onSuccess: async (response) => {
          tokenId.value = response.token_id
          await midtransCharge(response.token_id)
        },

        onFailure: (response) => {
          errorMessage.value =
            response.validation_messages?.join(', ') ||
            response.status_message ||
            'Failed to get token'
          loading.value = false
        }
      }
    )
  } catch (error: any) {
    errorMessage.value = error.message
    loading.value = false
  }
}

// Step 2: Charge Payment
const midtransCharge = async (tokenId: string) => {
  try {
    const res = await $fetch<any>('/api/midtrans/charge', {
      method: 'POST',
      body: {
        orderId: paymentResponse.value.orderId,
        tokenId,
        type: props.type
      }
    })
    const transaction = res?.data ?? res?.payload ?? res
    if (transaction.redirect_url) {
      redirectUrl.value = transaction.redirect_url
      await nextTick()
      await midtrans3ds.value?.openAuthentication()
      return
    }

    paymentMessage.value =
      `Transaction status: ${transaction.transaction_status || 'unknown'}`
    loading.value = false

  } catch (error: any) {
    console.error('Midtrans Charge Error:', error)
    errorMessage.value =
      error?.data?.statusMessage ||
      error?.data?.status_message ||
      'Failed to process Payment'
    loading.value = false
  }
}

// 3DS Callback: Success
const on3DSSuccess = async (response: any) => {
  if (response.status_code === '200' && response.fraud_status === 'accept') {
    midtransPosting()
  }
  paymentMessage.value = 'Authentication successful. Verifying payment...'
  loading.value = false
}

// 3DS Callback: Failure
const on3DSFailure = (response: any) => {
  console.log('3DS Failure:', response)
  errorMessage.value = 'Authentication failed'
  loading.value = false
}

// 3DS Callback: Pending
const on3DSPending = (response: any) => {
  console.log('3DS Pending:', response)
  paymentMessage.value = 'Authentication complete. Payment awaits confirmation.'
  loading.value = false
}

const { encode } = useBase64()
const midtransPosting = async () => {
  try {
    const res = await $fetch<any>('/api/midtrans/posting', {
      method: 'POST',
      body: {
        orderId: paymentResponse.value.orderId,
        type: props.type
      }
    })
    closeModal(props.id)
    res.payload.response.transactionType = props.type
    res.payload.response.paymentMethodName = paymentResponse.value.paymentMethodName
    const result = encode(JSON.stringify(res.payload.response))
    await navigateTo('/payment?data=' + result)
    console.log('Midtrans Posting Response:', res)
  } catch (error) {
    console.log(error)
  }
}

const cancelPayment = async () => {
  closeModal(props.id)
  await navigateTo(`/${key}/${props.type === 'service' ? 'service' : 'room'}`);
}
</script>

<template>
  <FragmentModal :id="props.id" size="md" no-header>
    <div class="space-y-5 modal-content">

      <!-- Card Preview Banner -->
      <div class="relative h-44 w-full rounded-2xl overflow-hidden select-none
                  bg-gradient-to-br from-slate-800 to-slate-600 text-white shadow-lg p-5
                  flex flex-col justify-between">
        <!-- Brand chip -->
        <div class="flex justify-between items-start">
          <div class="flex flex-col gap-1">
            <span class="text-xs text-white/60 uppercase tracking-widest">Card Number</span>
            <span class="font-mono text-lg tracking-widest">
              {{ card.number || '•••• •••• •••• ••••' }}
            </span>
          </div>
          <!-- Brand icon -->
          <div class="flex items-center gap-1">
            <template v-if="cardBrand === 'visa'">
              <span class="font-extrabold italic text-white text-xl tracking-tight">VISA</span>
            </template>
            <template v-else-if="cardBrand === 'mastercard'">
              <span class="flex">
                <span class="size-7 rounded-full bg-red-500/90 opacity-90 -mr-3" />
                <span class="size-7 rounded-full bg-amber-400/90 opacity-90" />
              </span>
            </template>
            <template v-else>
              <UIcon name="material-symbols:credit-card-outline" class="size-7 text-white/70" />
            </template>
          </div>
        </div>
        <!-- Bottom row -->
        <div class="flex justify-between items-end">
          <div class="flex flex-col gap-0.5">
            <span class="text-xs text-white/60 uppercase tracking-widest">Expires</span>
            <span class="font-mono text-sm">
              {{ card.month || 'MM' }}/{{ card.year || 'YY' }}
            </span>
          </div>
          <div class="flex flex-col gap-0.5 items-end">
            <span class="text-xs text-white/60 uppercase tracking-widest">CVV</span>
            <span class="font-mono text-sm tracking-widest">
              {{ card.cvv ? '•'.repeat(card.cvv.length) : '•••' }}
            </span>
          </div>
        </div>
        <!-- decorative circles -->
        <div class="absolute -top-10 -right-10 size-40 rounded-full bg-white/5 pointer-events-none" />
        <div class="absolute -bottom-12 -left-6 size-36 rounded-full bg-white/5 pointer-events-none" />
      </div>

      <!-- Card Number -->
      <div class="space-y-1">
        <label for="cc-number" class="block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Nomor Kartu <span class="text-rose-500">*</span>
        </label>
        <div class="relative">
          <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
            <UIcon name="material-symbols:credit-card-outline" class="size-4.5 text-slate-400" />
          </div>
          <input id="cc-number" :value="card.number" type="text" inputmode="numeric" autocomplete="cc-number"
            placeholder="1234 5678 9012 3456" maxlength="19" :class="[
              'block w-full ps-10 pe-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs',
              'placeholder:text-slate-400 focus:outline-none transition-all duration-200',
              touched.number && errors.number
                ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-300/90 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
            ]" @input="formatCardNumber" @blur="touched.number = true" />
        </div>
        <p v-if="touched.number && errors.number" class="text-xs text-rose-500 flex items-center gap-1 mt-1">
          <UIcon name="material-symbols:error-outline" class="size-3.5" />
          {{ errors.number }}
        </p>
        <p v-else-if="cardDigitsOnly.length === 16" class="text-xs text-emerald-600 flex items-center gap-1 mt-1">
          <UIcon name="material-symbols:check-circle-outline" class="size-3.5" />
          Nomor kartu valid
        </p>
      </div>

      <!-- Month & Year -->
      <div class="grid grid-cols-2 gap-3">
        <!-- Month -->
        <div class="space-y-1">
          <label for="cc-month" class="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Bulan <span class="text-rose-500">*</span>
          </label>
          <input id="cc-month" :value="card.month" type="text" inputmode="numeric" autocomplete="cc-exp-month"
            placeholder="MM" maxlength="2" :class="[
              'block w-full px-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs text-center font-mono',
              'placeholder:text-slate-400 focus:outline-none transition-all duration-200',
              touched.month && errors.month
                ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-300/90 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
            ]" @input="onlyDigits($event, 'month', 2)" @blur="touched.month = true" />
          <p v-if="touched.month && errors.month" class="text-xs text-rose-500 flex items-center gap-1 mt-1">
            <UIcon name="material-symbols:error-outline" class="size-3.5" />
            {{ errors.month }}
          </p>
        </div>

        <!-- Year -->
        <div class="space-y-1">
          <label for="cc-year" class="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Tahun <span class="text-rose-500">*</span>
          </label>
          <input id="cc-year" :value="card.year" type="text" inputmode="numeric" autocomplete="cc-exp-year"
            placeholder="YY" maxlength="2" :class="[
              'block w-full px-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs text-center font-mono',
              'placeholder:text-slate-400 focus:outline-none transition-all duration-200',
              touched.year && errors.year
                ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-300/90 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
            ]" @input="onlyDigits($event, 'year', 2)" @blur="touched.year = true" />
          <p v-if="touched.year && errors.year" class="text-xs text-rose-500 flex items-center gap-1 mt-1">
            <UIcon name="material-symbols:error-outline" class="size-3.5" />
            {{ errors.year }}
          </p>
        </div>
      </div>

      <!-- CVV -->
      <div class="space-y-1">
        <label for="cc-cvv"
          class="block text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          CVV <span class="text-rose-500">*</span>
          <UIcon name="material-symbols:help-outline" class="size-3.5 text-slate-400 cursor-help"
            title="3 digit angka di belakang kartu" />
        </label>
        <div class="relative">
          <input id="cc-cvv" :value="card.cvv" :type="showCvv ? 'text' : 'password'" inputmode="numeric"
            autocomplete="cc-csc" placeholder="•••" maxlength="3" :class="[
              'block w-full px-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs pe-10',
              'placeholder:text-slate-400 focus:outline-none transition-all duration-200',
              touched.cvv && errors.cvv
                ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-300/90 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
            ]" @input="onlyDigits($event, 'cvv', 3)" @blur="touched.cvv = true" />
          <button type="button"
            class="absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 transition-colors"
            @click="showCvv = !showCvv">
            <UIcon :name="showCvv ? 'material-symbols:visibility-off-outline' : 'material-symbols:visibility-outline'"
              class="size-4.5" />
          </button>
        </div>
        <p v-if="touched.cvv && errors.cvv" class="text-xs text-rose-500 flex items-center gap-1 mt-1">
          <UIcon name="material-symbols:error-outline" class="size-3.5" />
          {{ errors.cvv }}
        </p>
      </div>

      <!-- Error / Success alerts -->
      <div v-if="errorMessage"
        class="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
        <UIcon name="material-symbols:error-outline" class="size-4.5 mt-0.5 shrink-0" />
        <span>{{ errorMessage }}</span>
      </div>

      <div v-if="paymentMessage"
        class="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-700">
        <UIcon name="material-symbols:check-circle-outline" class="size-4.5 mt-0.5 shrink-0" />
        <span>{{ paymentMessage }}</span>
      </div>

      <!-- Submit Button -->
      <UiButton variant="custom" rounded="xl" :loading="loading" :disabled="loading" class="w-full mt-2" :style="buttonStyle"
        @clicked="getCardToken">
        <UIcon v-if="!loading" name="material-symbols:lock-outline" class="size-4 mr-1.5" />
        {{ loading ? 'Processing...' : 'Pay Now' }}
      </UiButton>
      <UiButton variant="outline" rounded="xl" class="w-full" @clicked="cancelPayment()">
        Cancel Payment
      </UiButton>

      <p class="text-center text-xs text-slate-400 flex items-center justify-center gap-1">
        <UIcon name="material-symbols:lock-outline" class="size-3.5" />
        Transactions are encrypted & secure
      </p>
    </div>

    <!-- Midtrans 3DS -->
    <MidtransMidtrans3DS ref="midtrans3ds" :redirect-url="redirectUrl" :client-key="paymentResponse?.midtransClientKey"
      @success="on3DSSuccess" @failure="on3DSFailure" @pending="on3DSPending" />
  </FragmentModal>
</template>