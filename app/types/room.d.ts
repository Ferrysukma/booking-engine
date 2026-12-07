export interface RoomImage {
  urlImg: string
}

export interface RoomPromo {
  id: number
  type: string // contoh: "hotPromo"
  name: string
  discType: string // contoh: "%"
  discValue: number
  validFor: string // JSON string, contoh: '["room"]'
}

export interface PaketService {
  packageId: number
  serviceId: number
  qty: number
  amount: number
  serviceName: string
  coa: string
}

export interface Paket {
  paketId: number
  category: string
  breakfast: boolean
  basePrice: number
  price: number
  priceAfterDisc: number
  services: PaketService[]
}

export interface RoomFacility {
  facilityName: string
}

export interface Room {
  kapasitas: number
  roomId: number
  image: string
  listImage: RoomImage[]
  room: string
  stock: number
  bigSale: boolean
  typeDisc: string
  disc: number
  basePrice: number
  price: number
  priceAfterDisc: number
  discCode: string
  type: string
  roomPromo: RoomPromo | null
  paket: Paket[]
  summaryOfCharges: unknown | null
  facility: RoomFacility[]
}