import type { MaybeRefOrGetter } from 'vue'
import { checkoutSchema } from '~~/shared/schemas/booking'
import type { ApiResponse } from '@/types/api'
import type { BookingDetail, BookingType } from '@/types/booking'
import type { ContactData, RoomRef, VoucherItem, VoucherLabel } from '@/types/checkout'
import type { Room } from '@/types/room'
import { usePaymentMethod } from '../usePaymentMethod'

/**
 * Semua composable untuk halaman checkout (dan beberapa helper kecil) ada di file ini.
 * Nuxt meng-auto-import setiap export, jadi pemakaiannya tetap sama: useVoucher(), useStayDates(), dst.
 */

/* ────────────────────────── Tanggal menginap ────────────────────────── */

export interface StayDates {
  startDate: string
  endDate: string
}

/** Tanggal menginap yang dipilih user, disimpan di cookie (satu-satunya sumber data). */
export const useStayDates = () => {
  const checkin = useCookie<string | null>('date-checkin')
  const checkout = useCookie<string | null>('date-checkout')

  const stay = computed<StayDates | null>(() =>
    checkin.value && checkout.value ? { startDate: checkin.value, endDate: checkout.value } : null,
  )

  const setStay = (startDate?: string | null, endDate?: string | null) => {
    checkin.value = startDate ?? null
    checkout.value = endDate ?? null
  }

  return { stay, setStay }
}

/* ────────────────────────── Helper umum ────────────────────────── */

/** Mencegah reload/keluar halaman yang tidak disengaja */
export const usePreventUnload = () => {
  const handler = (e: BeforeUnloadEvent) => {
    e.preventDefault()
    e.returnValue = ''
  }
  onMounted(() => window.addEventListener('beforeunload', handler))
  onBeforeUnmount(() => window.removeEventListener('beforeunload', handler))
}

/** Ambil daftar dari API di browser (SSR dilewati karena butuh cookie sesi). */
export const useClientList = <T>(key: string, url: string) => {
  const { data, status } = useAsyncData(key, () => $fetch<ApiResponse<T[]>>(url), {
    server: false,
    lazy: true,
    default: () => [] as T[],
    transform: (res) => res?.payload ?? [],
  })

  const loading = computed(() => status.value === 'idle' || status.value === 'pending')
  return { items: data, loading }
}

export interface PackageItem {
  id: number
  packageName: string
}

export const usePackages = () => {
  const { slug } = useHotel()
  const { items, loading } = useClientList<PackageItem>(`packages-${slug.value}`, '/api/paket')
  return { packages: items, loading }
}

/* ────────────────────────── Voucher ────────────────────────── */

export const VOUCHER_MODAL_ID = 'modal-voucher'

export const useVoucher = () => {
  const label = useState<VoucherLabel | null>('voucherLabel', () => null)
  const list = useState<VoucherItem[]>('voucherList', () => [])
  const { stay } = useStayDates()
  const { openModal, closeModal } = useModal()

  /** Muat voucher yang berlaku untuk kamar di cart, lalu buka modal */
  async function open(roomList: RoomRef[]) {
    try {
      const res = await $fetch<ApiResponse<VoucherItem[]>>('/api/voucher/list', {
        method: 'POST',
        body: {
          startDate: stay.value?.startDate,
          endDate: stay.value?.endDate,
          roomList,
          discCode: '',
        },
      })
      list.value = res?.payload ?? []
    } catch (e) {
      console.error('Failed to get vouchers:', e)
      list.value = []
    }
    openModal(VOUCHER_MODAL_ID)
  }

  /** Pakai voucher. Mengembalikan pesan error, atau string kosong jika berhasil. */
  async function apply(code: string, roomList: RoomRef[], totalPrice: number): Promise<string> {
    try {
      const res = await $fetch<any>('/api/voucher/use', {
        method: 'POST',
        body: {
          startDate: String(stay.value?.startDate),
          endDate: String(stay.value?.endDate),
          totalPriceSoc: Number(totalPrice),
          discCode: code,
          roomList,
        },
      })
      if (res?.status?.statusCode === '000' && res.payload) {
        label.value = res.payload
        closeModal(VOUCHER_MODAL_ID)
        return ''
      }
      return res?.status?.statusDesc || 'Gagal menerapkan voucher'
    } catch (e) {
      console.error('Failed to apply voucher:', e)
      return 'Gagal menerapkan voucher'
    }
  }

  return { label, list, open, apply }
}

/* ────────────────────────── Data kamar ────────────────────────── */

/** Data kamar untuk menghitung ringkasan cart di halaman checkout */
export const useCheckoutRooms = () => {
  const { stay } = useStayDates()
  const rooms = ref<Room[]>([])
  const loading = ref(true)

  async function load() {
    if (!stay.value) {
      loading.value = false
      return
    }
    try {
      const res = await $fetch<ApiResponse<{ roomAvailable?: Room[] }>>('/api/room', {
        method: 'POST',
        body: { ...stay.value, guest: 2, totalRoom: 1, packages: [] },
      })
      rooms.value = res.payload?.roomAvailable ?? []
    } catch (e) {
      console.error('Failed to fetch rooms:', e)
    } finally {
      loading.value = false
    }
  }

  onMounted(load)

  return { rooms, loading }
}

/* ────────────────────────── Total harga ────────────────────────── */

/** Semua hitungan harga di satu tempat: kamar, diskon member, voucher, ekstra. */
export const useCheckoutTotals = (rooms: MaybeRefOrGetter<Room[] | undefined>) => {
  const { cartRows, groupedCart, totalPrice: roomsTotal } = useCartSummary(rooms)
  const { discountMember } = useDiscountMember()
  const { label: voucher } = useVoucher()
  const { extraList } = useExtra()

  const memberDiscount = computed(() =>
    discountMember.value ? (roomsTotal.value * discountMember.value) / 100 : 0,
  )
  const voucherDiscount = computed(() => voucher.value?.discAmount ?? 0)
  const extrasTotal = computed(() => sumExtras(extraList.value))

  // Dasar perhitungan voucher: total kamar setelah diskon member
  const roomsAfterMember = computed(() => roomsTotal.value - memberDiscount.value)

  const grandTotal = computed(() =>
    Math.max(0, roomsAfterMember.value - voucherDiscount.value + extrasTotal.value),
  )

  return {
    cartRows,
    groupedCart,
    roomsTotal,
    memberDiscount,
    voucherDiscount,
    extrasTotal,
    roomsAfterMember,
    grandTotal,
  }
}

/* ────────────────────────── Form ────────────────────────── */

/** State form checkout: kontak, tamu per kamar, validasi. */
export const useCheckoutForm = (cartRows: MaybeRefOrGetter<any[]>) => {
  const { profile } = useAuthUser()
  const { selected: payment } = usePaymentMethod()

  const contact = reactive<ContactData>({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '',
    phone: '',
  })
  const bookingDetail = ref<BookingDetail[]>([])
  const agree = ref(false)
  const sameForAll = ref(false)

  // ---------- isi otomatis dari profil member ----------
  watch(
    profile,
    (p) => {
      if (!p) return
      const [first = '', ...rest] = (p.name ?? '').trim().split(/\s+/)
      Object.assign(contact, {
        firstName: first,
        lastName: rest.join(' '),
        email: p.email ?? '',
        phone: p.phoneNumber ?? '',
      })
    },
    { immediate: true, deep: true },
  )

  // ---------- sinkronisasi baris cart -> detail booking ----------
  watch(
    () => toValue(cartRows),
    (rows) => {
      bookingDetail.value = rows.map((row): BookingDetail => {
        const roomId = String(row.roomId)
        const paketId = String(row.packageId)
        const old = bookingDetail.value.find((d) => d.roomId === roomId && d.paketId === paketId)

        const max = row.capacity * row.quantity
        const adult = Math.min(old?.adult ?? 1, max)
        const child = Math.min(old?.child ?? 0, max - adult)

        return {
          roomId,
          paketId,
          room: row.quantity,
          adult,
          child,
          guestData: fitGuests(old?.guestData ?? [], false),
        }
      })
    },
    { immediate: true },
  )

  // ---------- "gunakan data kontak untuk semua kamar" ----------
  function copyContactToGuests() {
    bookingDetail.value.forEach((d) => {
      const first = d.guestData[0]
      d.guestData[0] = {
        firstName: contact.firstName,
        lastName: contact.lastName,
        estimatedArrivalTime: first?.estimatedArrivalTime ?? '14:00',
        specialRequest: first?.specialRequest ?? '',
      }
    })
  }

  watch([sameForAll, () => contact.firstName, () => contact.lastName], () => {
    if (sameForAll.value) copyContactToGuests()
  })

  // ---------- validasi ----------
  const errors = ref<Record<string, string>>({})
  const attempted = ref(false)

  const snapshot = computed(() => ({
    bookingDetail: bookingDetail.value,
    contact,
    methodPayment: payment.value?.code ?? '',
    agree: agree.value,
  }))

  function validate(): boolean {
    attempted.value = true
    const result = checkoutSchema.safeParse(snapshot.value)

    errors.value = {}
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.value[issue.path.join('.')] ??= issue.message
      }
    }
    return result.success
  }

  // Error baru muncul setelah user mencoba bayar; sesudahnya ikut diperbarui saat mengetik
  watch(snapshot, () => attempted.value && validate(), { deep: true })

  return { contact, bookingDetail, agree, sameForAll, errors, validate }
}

/* ────────────────────────── Submit ────────────────────────── */

type CheckoutForm = ReturnType<typeof useCheckoutForm>
type CheckoutTotals = ReturnType<typeof useCheckoutTotals>

/** Susun payload booking, kirim ke API, lalu arahkan sesuai metode pembayaran. */
export const useCheckoutSubmit = (form: CheckoutForm, totals: CheckoutTotals) => {
  const { stay } = useStayDates()
  const { selected: payment } = usePaymentMethod()
  const { label: voucher } = useVoucher()
  const { extraList } = useExtra()
  const { clearCart } = useCart()
  const { openModal } = useModal()
  const { encode } = useBase64()

  const submitting = ref(false)
  const paymentResponse = useState<any>('paymentResponse', () => null)

  function buildPayload(): BookingType {
    const { contact, bookingDetail } = form
    const details = bookingDetail.value
    const discCode = voucher.value?.voucher?.discCode

    return {
      additionalData: [],
      voucher: discCode ? [{ discCode }] : [],
      ekstra: extraList.value.map((e: any) => ({
        idEkstra: e.idEkstra,
        harga: extraUnitPrice(e),
        qtyEkstra: e.qtyEkstra,
        jenisHarga: e.jenisHarga,
      })),
      totalEkstra: totals.extrasTotal.value,
      bookingDetail: details.map((d) => {
        const first = d.guestData[0]
        return {
          ...d,
          guestData: d.guestData.map((g) => ({
            firstName: g.firstName.trim(),
            lastName: g.lastName.trim(),
            estimatedArrivalTime: first?.estimatedArrivalTime ?? '',
            specialRequest: first?.specialRequest ?? '',
          })),
        }
      }),
      booking: {
        orderName: `${contact.firstName} ${contact.lastName}`.trim(),
        orderEmail: contact.email.trim(),
        orderAddress: '',
        orderTelp: contact.phone.replace(/\D/g, ''),
        qtyPerson: details.reduce((s, d) => s + d.adult + d.child, 0),
        qtyRoom: details.reduce((s, d) => s + d.room, 0),
        checkinDate: stay.value?.startDate ?? '',
        checkoutDate: stay.value?.endDate ?? '',
        total: totals.grandTotal.value,
        methodPayment: payment.value?.code ?? '',
      },
    }
  }

  async function pay() {
    if (submitting.value) return
    if (!form.validate()) return

    submitting.value = true
    try {
      const res = await $fetch<ApiResponse<any>>('/api/booking', {
        method: 'POST',
        body: buildPayload(),
      })
      clearCart()

      if (res?.status?.statusCode !== '000') {
        await navigateTo('/failed')
        return
      }

      const code = payment.value?.code
      if (code === 'creditcard' || code === 'bnidebit') {
        paymentResponse.value = res.payload
        openModal('modal-credit-card')
        return
      }

      const data = encode(JSON.stringify({ ...res.payload, paymentCode: code, transactionType: 'booking' }))
      await navigateTo(`/payment?data=${data}`)
    } catch (e) {
      console.error('Booking failed:', e)
      await navigateTo('/failed')
    } finally {
      submitting.value = false
    }
  }

  return { submitting, paymentResponse, pay }
}
