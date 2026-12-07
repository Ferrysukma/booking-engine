import type { HotelType } from '@/types/hotel'

export interface ApiResponse<T = unknown> {
  status?: { statusCode: string }
  payload?: T
}

export const useHotel = () => {
  const route = useRoute()
  const hotel = useState<HotelType | null>('hotel', () => null)
  const slug = computed(() =>
    typeof route.params.hotel === 'string' ? route.params.hotel : undefined,
  )
  return { hotel, slug }
}

export const useHotelLoader = () => {
  const hotel = useState<HotelType | null>('hotel', () => null)
  const loadedSlug = useState<string | null>('hotelLoadedSlug', () => null)
  const theme = useCookie<any>('theme')
  const privacyPolicy = useCookie<string>('privacy-policy')
  const slugCookie = useCookie<string>('slug')

  // Semua dipanggil di atas, sebelum await apa pun
  const $api = useRequestFetch()
  const reqHeaders = useRequestHeaders(['cookie']) // kosong di client
  const event = useRequestEvent() // hanya ada di server

  return async (slug: string): Promise<boolean> => {
    if (loadedSlug.value === slug) return true
    slugCookie.value = slug

    try {
      const res = await $fetch.raw<ApiResponse>('/api/session/create', {
        method: 'POST',
        body: { slug },
        headers: reqHeaders,
      })

      // Teruskan Set-Cookie ke response yang dikirim ke browser (SSR saja)
      if (import.meta.server && event) {
        for (const cookie of res.headers.getSetCookie()) {
          event.node?.res?.appendHeader('set-cookie', cookie)
        }
      }

      if (res._data?.status?.statusCode !== '000') return false
    } catch {
      return false
    }

    try {
      const res = await $api<ApiResponse<HotelType>>(`/api/hotel/${slug}`)
      hotel.value = res.payload ?? null
    } catch (e) {
      console.error(e)
      hotel.value = null
    }

    theme.value = hotel.value?.bookingTheme
    privacyPolicy.value = hotel.value?.urlPrivacyPolicy ?? ''
    loadedSlug.value = slug
    return true
  }
}