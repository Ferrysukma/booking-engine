export interface GuestData {
  firstName: string
  lastName: string
  estimatedArrivalTime: string   // "" jika kosong
  specialRequest: string
}

export interface BookingInfo {
  orderName: string
  orderEmail: string
  orderAddress: string | null
  orderTelp: string
  qtyPerson: number              // di contoh berupa string ("1")
  qtyRoom: number                // di contoh berupa string ("1")
  checkinDate: string            // "YYYY-MM-DD"
  checkoutDate: string           // "YYYY-MM-DD"
  total: number
  methodPayment: string          // contoh: "bri_va"
}

export interface BookingDetail {
  roomId: any
  room: number                   // jumlah kamar
  paketId: string
  adult: number
  child: number
  guestData: GuestData[]
}

export interface Voucher {
  discCode: string               // "-" jika tidak memakai voucher
}

export interface BookingExtra {
  idEkstra: number
  qtyEkstra: number
  harga: number
  jenisHarga: string             // contoh: "perbooking"
}

export interface BookingType {
  additionalData: any   // boleh []
  booking: BookingInfo
  voucher: Voucher[]                 // boleh []
  bookingDetail: BookingDetail[]
  ekstra: BookingExtra[]             // boleh []
  totalEkstra: number
}