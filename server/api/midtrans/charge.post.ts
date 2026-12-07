import { useApi } from "~~/server/utils/api"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const payload = await readBody(event)
  return await api('booking/midtrans/charge', {
    method: 'POST',
    body: payload,
  })
})