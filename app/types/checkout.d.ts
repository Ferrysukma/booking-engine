export interface ContactData {
  firstName: string
  lastName: string
  email: string
  countryCode: string
  phone: string
}

/** Satu baris di ringkasan cart (paket kamar atau layanan ekstra) */
export interface CartLine {
  id: string
  paket: string
  quantity: number
  total: number
}

export interface CartLineGroup {
  roomId: string | number
  name: string
  stock?: number
  subtotal: number
  detail: CartLine[]
}

export interface PaymentMethod {
  code: string
  name: string
  logo: string
  minAmount?: number
}

export interface VoucherItem {
  discountCode: string
  discountName: string
  value: string
}

export interface VoucherLabel {
  voucher: { discCode: string; discName: string }
  discAmount: number
}

export interface RoomRef {
  roomId: string
  paketId: string
}
