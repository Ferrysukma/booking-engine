import type { formFilterType } from '@/types/formfilter'
import type { Room } from '@/types/room'
import type { ApiResponse } from '@/types/api'

interface RoomSearchPayload {
  selisih?: number
  roomAvailable?: Room[]
}

const toPositiveInt = (value: unknown): number | undefined => {
  const n = Number(Array.isArray(value) ? value[0] : value)
  return Number.isInteger(n) && n > 0 ? n : undefined
}

export const useRooms = () => {
  const route = useRoute()
  const { clearCart } = useCart()
  const dateCheckin = useCookie<string | null>('date-checkin')
  const dateCheckout = useCookie<string | null>('date-checkout')

  const rooms = useState<Room[]>('rooms', () => [])
  const selisih = ref(1)
  const loading = ref(true)

  const today = todayString()
  const saved =
    dateCheckin.value && dateCheckout.value && dateCheckin.value >= today
      ? { start: dateCheckin.value, end: dateCheckout.value }
      : null

  const startDate = parseSlashDate(route.query.tgldatang) ?? saved?.start ?? today
  let endDate = parseSlashDate(route.query.tglpergi) ?? saved?.end ?? plusDays(today, 1)
  if (endDate <= startDate) endDate = plusDays(startDate, 1)

  const form = reactive<formFilterType>({
    startDate,
    endDate,
    guest: toPositiveInt(route.query.person) ?? 2,
    totalRoom: toPositiveInt(route.query.jmlroom) ?? 1,
    packages: [],
  })

  const applied = reactive({ startDate, endDate })

  async function search() {
    if (form.startDate >= form.endDate) return

    loading.value = true
    dateCheckin.value = form.startDate
    dateCheckout.value = form.endDate

    try {
      const res = await $fetch<ApiResponse<RoomSearchPayload>>('/api/room', {
        method: 'POST',
        body: form,
      })
      rooms.value = res.payload?.roomAvailable ?? []
      selisih.value = res.payload?.selisih ?? 1
      applied.startDate = form.startDate
      applied.endDate = form.endDate
    } catch (e) {
      console.error('Failed to fetch rooms:', e)
    } finally {
      loading.value = false
    }
  }

  function apply() {
    clearCart()
    return search()
  }

  onMounted(search)

  return { form, applied, rooms, selisih, loading, apply }
}