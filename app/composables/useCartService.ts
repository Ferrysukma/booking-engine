export interface CartItem {
  id: string | number
  name: string
  quantity: number
  price: number
}

export const useCartService = () => {
  const items = useCookie<CartItem[]>('cart-service', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 1,
  })

  const addToCart = (service: any, type: string) => {
    const cart = items.value.find((item: any) => item.id === service.id)
    if (cart) {
      if (type === 'add') {
        if (service.stock > cart.quantity) {
          cart.quantity++
        }
      } else {
        cart.quantity === 1 ? removeCart(cart.id) : cart.quantity--
      }
    } else {
      items.value = [...items.value, {id: service.id, name:service.title, quantity: 1, price: service.price}]
    }
  }

  const removeCart = (id: string | number) => {
    items.value = items.value.filter((item) => item.id !== id)
  }

  const clearCart = () => {
    items.value = []
  }

  const totalItem = computed(() =>
    items.value.reduce((sum, item) => sum + (item.quantity ?? 1), 0),
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + ((item.quantity ?? 1) * item.price), 0),
  )

  const isCartService = (id: any) => {
    return items.value.find((item) => item.id === id)
  }

  return {items, addToCart, removeCart, clearCart, totalItem, isCartService, totalPrice}
}