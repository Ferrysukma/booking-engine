export interface Product {
  id: number
  idEkstra: number | null
  kodeHotel: string
  namaEkstra: string
  hargaEkstra: number
  jenisHarga: string
  gambarEkstra: string
  maxQtyEkstra: number
  qtyEkstra: number | null
  tglAwal: string | null
  tglAkhir: string | null
  description: string
  pmsEkstraId: any
}

export const useExtra = () => {
  const extraList = useCookie<any>('extraList', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 1,
  })

  const addService = (item: Product, type: 'add' | 'remove') => {
    if (item.maxQtyEkstra <= 0) {
      return
    }
    const existingItem = extraList.value.find((cartItem: any) => cartItem.id === item.id);
    if (existingItem) {
      if (type === 'add') {
        item.maxQtyEkstra > existingItem.qtyEkstra && (existingItem.qtyEkstra += 1);
      } else {
        existingItem.qtyEkstra -= 1;
        if (existingItem.qtyEkstra <= 0) {
          extraList.value = extraList.value.filter((cartItem: any) => cartItem.id !== item.id);
        }
      }
    } else if (type === 'add') {
      extraList.value.push({ ...item, harga: item.hargaEkstra, idEkstra: item.id, qtyEkstra: 1 });
    }
  }

  const clearExtraList = () => {
    extraList.value = []
  }

  return {
    extraList,
    addService,
    clearExtraList
  }
}