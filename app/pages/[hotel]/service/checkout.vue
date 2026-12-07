<script setup lang="ts">
import type { HotelType } from '@/types/hotel'

let no = 1
const data:any = [
  {
    id: no++,
    category: "food",
    data: [
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
    ]
  },
  {
    id: no++,
    category: "Drink",
    data: [
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
    ]
  },
  {
    id: no++,
    category: "Extra",
    data: [
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
    ]
  },
  {
    id: no++,
    category: "Others",
    data: [
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
    ]
  },
  {
    id: no++,
    category: "Kids",
    data: [
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
    ]
  },
  {
    id: no++,
    category: "Sold",
    data: [
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
      {
        id: no++,
        title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
        description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
        price: 200000,
        stock: 10,
        images: "/images/content/rooms.png"
      },
    ]
  },
]

definePageMeta({
  middleware: ['key'],
})

const hotel = useState<HotelType | null>('hotel')

useSeoMeta({
  title: computed(() => (hotel.value?.namaHotel ? `${hotel.value.namaHotel} | Checkout` : 'Checkout')),
})
</script>

<template>
  <div class="pb-10">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <section id="guest-section" class="md:col-span-2 p-2 md:p-0 md:mt-3">
        <ModuleGuestService />
      </section>

      <section id="card-section" class="p-2 md:top-20 md:self-start md:max-h-[calc(100dvh-6rem)]">
        <ModuleCartService :services="data" is-payment />
      </section>
    </div>
  </div>
</template>