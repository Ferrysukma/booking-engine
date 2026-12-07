import type { ExtraProduct } from '@/types/extra'
import { useClientList } from './useRoomCheckout'

export const useExtraProducts = () => {
  const { slug } = useHotel()
  const { items, loading } = useClientList<ExtraProduct>(`extras-${slug.value}`, '/api/extra')
  return { products: items, loading }
}
