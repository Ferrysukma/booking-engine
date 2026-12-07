import { useApi } from "~~/server/utils/api"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const slug = getRouterParam(event, 'slug')
  return await api('booking/hotel-detail/' + slug, { method: 'GET' })
})