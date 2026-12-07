import { useApi } from "~~/server/utils/api"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  return await api('booking/payment-method', {
    method: 'POST',
    body: {},
  })
})