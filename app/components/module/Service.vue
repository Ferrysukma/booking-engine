<script setup lang="ts">
// let no = 1;
// const data:any = [
//   {
//     id: no++,
//     category: "food",
//     data: [
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//     ]
//   },
//   {
//     id: no++,
//     category: "Drink",
//     data: [
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//     ]
//   },
//   {
//     id: no++,
//     category: "Extra",
//     data: [
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//     ]
//   },
//   {
//     id: no++,
//     category: "Others",
//     data: [
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//     ]
//   },
//   {
//     id: no++,
//     category: "Kids",
//     data: [
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//     ]
//   },
//   {
//     id: no++,
//     category: "Sold",
//     data: [
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//       {
//         id: no++,
//         title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight",
//         description: "Untuk membeli minuman beralkohol, Anda harus berusia minimal 21 tahun. Akan ada proses verifikasi ID melalui pengajuan KTP setelah transaksi selesai.",
//         price: 200000,
//         stock: 10,
//         images: "/images/content/rooms.png"
//       },
//     ]
//   },
// ]

const activeCategory = ref<string>('')
  const isProgrammaticScroll = ref(false)
  const categoryNav = ref<HTMLElement | null>(null)
  let scrollEndTimer: ReturnType<typeof setTimeout> | undefined
const loading = ref(true)
const data = ref<any[]>([]);

const getData = async () => {
  try {
    loading.value = true
    const res = await $fetch('/api/service/list', {
      method: 'GET',
    })
    if (res.status.statusCode === '000') {
      data.value = res.payload
      activeCategory.value = data.value[0]?.subCategory.toLowerCase().replace(/\s+/g, '-') ?? ''
      console.log('Data fetched successfully:', data.value)
    }
  } catch (error) {
    console.error('Failed to fetch data:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  getData()
})

const scrollToCategory = (idCategory: string) => {
    const id = `section-category-${idCategory}`
    const element = document.getElementById(id)

    if (!element) return

    activeCategory.value = idCategory
    isProgrammaticScroll.value = true

    const offset = 150
    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY

    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth'
    })
  }

  const handleScroll = () => {
    if (isProgrammaticScroll.value) {
      clearTimeout(scrollEndTimer)
      scrollEndTimer = setTimeout(() => {
        isProgrammaticScroll.value = false
        handleScroll()
      }, 150)
      return
    }

    const offset = 180
    let currentCategory = data.value[0]?.subCategory.toLowerCase().replace(/\s+/g, '-') ?? ''
    data.value.map((list: any) => {
      const element = document.getElementById(`section-category-${list.subCategory.toLowerCase().replace(/\s+/g, '-')}`)
      if (!element) return
      const position = element.getBoundingClientRect().top
      if (position <= offset) {
        currentCategory = list.subCategory.toLowerCase().replace(/\s+/g, '-')
      }
    })
    activeCategory.value = currentCategory
  }

  watch(activeCategory, async (category) => {
    await nextTick()
    const nav = categoryNav.value
    if (!nav) return
    const navRect = nav.getBoundingClientRect()
    const activeButton = nav.querySelector(
      `[data-category-button="${category}"]`
    ) as HTMLElement | null
    if (!activeButton) return
    const buttonRect = activeButton.getBoundingClientRect()
    const targetScroll = nav.scrollLeft + buttonRect.left - navRect.left - nav.clientWidth / 2 + activeButton.clientWidth / 2
    nav.scrollTo({
      left: Math.max(0, targetScroll),
      behavior: 'smooth'
    })
  })

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, {
      passive: true
    })
    handleScroll()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
    clearTimeout(scrollEndTimer)
  })

  const { addToCart, isCartService } = useCartService()
</script>

<template>
 <section v-if="!loading" id="service-section" class="w-full">
    <div ref="categoryNav" class="sticky top-16 md:top-20 z-50 w-full mb-4 border border-slate-200 rounded-full bg-white shadow-sm overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ul class="flex flex-nowrap items-center justify-start md:justify-center w-max min-w-full gap-1 px-2 py-2 overflow-visible">
       <li v-for="(list, i) in data" :key="i" class="shrink-0">
          <button type="button" :data-category-button="i"
            :class="['inline-flex items-center justify-center whitespace-nowrap px-5 md:px-8 py-3 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer ', (activeCategory === list.subCategory.toLowerCase().replace(/\s+/g, '-') ? 'bg_theme text_theme shadow-sm' : 'text-slate-700 hover:bg-neutral-100')]"
            @click="scrollToCategory(list.subCategory.toLowerCase().replace(/\s+/g, '-'))">
            {{ list.subCategory.toUpperCase() }}
          </button>
        </li>
      </ul>
    </div>

  <div v-for="(list, index) in data" :id="`section-category-${list.subCategory.toLowerCase().replace(/\s+/g, '-')}`"
      :key="index" class="scroll-mt-32 md:scroll-mt-40">
      <div class="inline-flex items-center justify-center w-full">
          <hr class="w-120 h-0.5 my-8 bg-neutral-quaternary border-0">
       <h3 class="absolute px-3 font-bold text-base text-slate-700 -translate-x-1/2 bg-neutral-primary left-1/2">{{
          list.subCategory.toLocaleUpperCase() }}</h3>
      </div>
      <div v-for="(group, indexGroup) in list.groups" :key="indexGroup">
        <div v-if="group.groupName !== ''" class="my-2 px-4">
          <h4 class="text-base font-semibold text_primary">{{ group.groupName }}</h4>

      </div>
       <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 space-y-3 px-4 mb-10">
         <FragmentCard v-for="(item, i) in group.items" :key="i" padding="custom">
            <div class="group relative block overflow-hidden w-full">
              <NuxtImg :src="item.image ? item.image[0] : ''" :alt="item.name"
                class="h-30 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-40" />
              <div class="relative border border-gray-100 bg-white px-4 pt-2 pb-4">
               <h3 class="mt-1 text-xs md:text-sm font-medium text-gray-900 line-clamp-1">{{ item.name }}</h3>
                <p class="mt-1.5 text-2xs md:text-xs text-gray-700 line-clamp-2 mb-2">{{ item.description }}</p>
                <div class="flex items-center justify-between gap-1 mt-2">
                 <span
                    class="inline-flex items-center justify-center rounded-full bg-green-100 px-2.5 py-0.5 text-green-700">
                    <p class="text-xs">IDR</p>
                    <p class="text-xs md:text-sm whitespace-nowrap ml-1 font-bold">{{ formatPrice(item.price) }}</p>
                  </span>
                  <span class="flex items-center gap-1">
                    <UIcon name="iconmind:limited-stock-outline-regular" class="size-4 md:size-5 text-red-400" />
                    <p class="text-xs md:text-sm font-semibold">{{ item.stock }}</p>
                  </span>
                </div>
                <div class="flex justify-center">
                 <div v-if="!isCartService(item.id)" class="mt-4 flex gap-4 w-full">
                    <UiButton type="button" variant="custom"
                      class-name="bg_theme text_theme text-xs w-full hover:scale-105" @clicked="addToCart(item, 'add')">
                      <UIcon name="andrsrxn:shopping-cart-plus" class="size-3 mr-2" /> Add to cart
                    </UiButton>
                  </div>
                  <div v-else class="inline-flex items-center gap-1.5 mt-4">
                    <button type="button"
                     class="w-6 h-6 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 active:scale-90 transition-all inline-flex items-center justify-center font-bold text-sm cursor-pointer"
                      @click="addToCart(item, 'minus')">−</button>
                    <span class="text-sm font-bold text-slate-800 w-4 text-center">{{ isCartService(item.id)?.quantity
                    }}</span>
                    <button type="button"
                     class="w-6 h-6 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 active:scale-90 transition-all inline-flex items-center justify-center font-bold text-sm cursor-pointer"
                      @click="addToCart(item, 'add')">+</button>
                  </div>
                </div>
              </div>
            </div>
          </FragmentCard>
        </div>
      </div>
    </div>
  </section>

<div v-else>
    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
      <UiSkeleton :type="'service'" />
      <UiSkeleton :type="'service'" />
      <UiSkeleton :type="'service'" />
      <UiSkeleton :type="'service'" />
      <UiSkeleton :type="'service'" />
    </div>
  </div>
  <section id="service-cart-section">
    <ModuleCartService :services="data" />
  </section>
</template>