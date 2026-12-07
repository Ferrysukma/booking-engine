import type { ApiResponse } from '@/types/api'
import type { PaymentMethod } from '@/types/checkout'

export const PAYMENT_MODAL_ID = 'modal-payment'

// Dibayar langsung di hotel, jadi tidak ditampilkan sebagai metode online
const PAY_AT_HOTEL = ['cash', 'transfer_room', 'payathotel']

export const usePaymentMethod = () => {
  const selected = useState<PaymentMethod | null>('paymentSelected', () => null)
  const list = useState<PaymentMethod[]>('payment-list', () => [])
  const loading = useState('payment-loading', () => false)
  const { openModal, closeModal } = useModal()

  /** Buka modal, daftar metode dimuat sambil menampilkan skeleton */
  async function open() {
    openModal(PAYMENT_MODAL_ID)
    loading.value = true
    try {
      const res = await $fetch<ApiResponse<PaymentMethod[]>>('/api/payment')
      if (res.status?.statusCode === '000') {
        list.value = (res.payload ?? []).filter((p) => !PAY_AT_HOTEL.includes(p.code))
      }
    } catch (e) {
      console.error('Failed to get payment methods:', e)
    } finally {
      loading.value = false
    }
  }

  function select(method: PaymentMethod) {
    selected.value = method
    closeModal(PAYMENT_MODAL_ID)
  }

  return { selected, list, loading, open, select }
}
