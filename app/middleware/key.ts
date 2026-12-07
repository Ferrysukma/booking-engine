export default defineNuxtRouteMiddleware(async (to) => {
  const slug = to.params.hotel
  if (typeof slug !== 'string' || !slug) return navigateTo('/')

  const loadHotel = useHotelLoader()
  const ok = await loadHotel(slug)
  if (!ok) return navigateTo('/')
})