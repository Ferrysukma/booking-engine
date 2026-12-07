import type { Room } from '@/types/room'
import type { CartGroup } from '@/types/cart'
import { differenceInCalendarDays } from 'date-fns'

export const useCartSummary = (rooms: MaybeRefOrGetter<Room[] | null | undefined>) => {
  const { items } = useCart()
  const dateCheckin = useCookie<string | null>('date-checkin')
  const dateCheckout = useCookie<string | null>('date-checkout')

  // Hitung jumlah malam secara reaktif dengan fallback minimal 1 malam
  const nights = computed(() => {
    const startStr = dateCheckin.value
    const endStr = dateCheckout.value
    if (!startStr || !endStr) return 1

    const start = new Date(startStr)
    const end = new Date(endStr)
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 1

    const diff = differenceInCalendarDays(end, start)
    return diff > 0 ? diff : 1
  })

  const cartRows = computed(() => {
    const roomList = toValue(rooms)
    const n = nights.value

    return items.value.flatMap((item) => {
      const room = roomList?.find((r) => r.roomId === item.roomId)
      const paket = room?.paket.find((p) => p.paketId === item.packageId)
      if (!room || !paket) return []

      const quantity = item.quantity ?? 1
      const price = paket.priceAfterDisc * n
      return [{
        id: item.id,
        roomId: room.roomId,
        name: room.room,
        packageId: paket.paketId,
        paket: paket.category,
        price,
        quantity,
        total: price * quantity,
        stock: room.stock,
        capacity: room.kapasitas,
      }]
    })
  })

  const groupedCart = computed<CartGroup[]>(() => {
    const map = new Map<number, CartGroup>()
    for (const row of cartRows.value) {
      let group = map.get(row.roomId)
      if (!group) {
        group = {
          roomId: row.roomId,
          name: row.name,
          detail: [],
          subtotal: 0,
          stock: row.stock,
          qty: 0,
        }
        map.set(row.roomId, group)
      }
      group.detail.push({
        id: row.id,
        packageId: row.packageId,
        paket: row.paket,
        price: row.price,
        quantity: row.quantity,
        total: row.total,
      })
      group.subtotal += row.total
      group.qty += row.quantity
    }
    return [...map.values()]
  })

  const totalPrice = computed(() => cartRows.value.reduce((sum, r) => sum + r.total, 0))
  const totalRooms = computed(() => cartRows.value.reduce((sum, r) => sum + r.quantity, 0))

  return { cartRows, groupedCart, totalPrice, totalRooms, nights }
}
