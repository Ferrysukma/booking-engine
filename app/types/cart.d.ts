export interface CartDetail {
    id: string
    packageId: number
    paket: string
    price: number      // harga satuan
    quantity: number
    total: number      // price * quantity      // price * quantity
  }
export  interface CartGroup {
    roomId: number
    name: string
    detail: CartDetail[]
    subtotal: number
    stock: number;
    qty: number
  }