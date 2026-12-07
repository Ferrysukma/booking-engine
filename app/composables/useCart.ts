export interface CartItem {
  id: string
  roomId: number
  packageId: number
  quantity: number
}

export interface CartResult {
  success: boolean
  message?: string
}

export const useCart = () => {
  const voucherLabel = useState<any>('voucherLabel')

  const items = useCookie<CartItem[]>('cart', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 1,
  })

  // total kamar pada satu room (semua paket), opsional kecualikan satu baris
  const getRoomQuantity = (roomId: number, excludeId?: string) =>
    items.value
      .filter((item) => item.roomId === roomId && item.id !== excludeId)
      .reduce((sum, item) => sum + (item.quantity ?? 1), 0)

  const getRemaining = (roomId: number, stock: number) =>
    Math.max(0, stock - getRoomQuantity(roomId))

  const addToCart = (
    roomId: number,
    packageId: number,
    quantity = 1,
    stock?: number,
  ): CartResult => {
    const qty = Math.max(1, Math.floor(quantity) || 1)
    voucherLabel.value = null
    if (stock !== undefined) {
      const remaining = stock - getRoomQuantity(roomId)
      if (qty > remaining) {
        return {
          success: false,
          message: remaining > 0
            ? `Stok tidak cukup, sisa ${remaining} kamar`
            : 'Stok kamar sudah habis',
        }
      }
    }

    const index = items.value.findIndex(
      (item) => item.roomId === roomId && item.packageId === packageId,
    )

    if (index !== -1) {
      items.value = items.value.map((item, i) =>
        i === index ? { ...item, quantity: (item.quantity ?? 1) + qty } : item,
      )
    } else {
      items.value = [
        ...items.value,
        { id: `${roomId}-${packageId}`, roomId, packageId, quantity: qty },
      ]
    }
    return { success: true }
  }

  const updateQuantity = (id: string, quantity: number, stock?: number): CartResult => {
    const target = items.value.find((item) => item.id === id)
    if (!target) return { success: false, message: 'Item not found' }
    voucherLabel.value = null
    const qty = Math.floor(quantity) || 0
    if (qty <= 0) {
      removeFromCart(id)
      return { success: true }
    }

    if (stock !== undefined) {
      const allowed = stock - getRoomQuantity(target.roomId, id) // sisa untuk baris ini
      if (qty > allowed) {
        return {
          success: false,
          message: `Stok tidak cukup, maksimal ${Math.max(0, allowed)} kamar untuk paket ini`,
        }
      }
    }

    items.value = items.value.map((item) =>
      item.id === id ? { ...item, quantity: qty } : item,
    )
    return { success: true }
  }

  const removeFromCart = (id: string) => {
    voucherLabel.value = null
    items.value = items.value.filter((item) => item.id !== id)
  }

  const clearCart = () => {
    voucherLabel.value = null
    items.value = []
  }

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + (item.quantity ?? 1), 0),
  )

  // jumlah kamar pada satu paket
  const getPackageQuantity = (roomId: number, packageId: number) =>
    items.value.find((i) => i.roomId === roomId && i.packageId === packageId)?.quantity ?? 0

  return {
    items, addToCart, updateQuantity, removeFromCart, clearCart,
    totalItems, getRoomQuantity, getRemaining, getPackageQuantity
  }
}