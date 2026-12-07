import { useApiMobile } from "~~/server/utils/api-mobile"

export default defineEventHandler(async () => {
  const api = useApiMobile()
  return await api('webapp/can-order-directly', {method: 'GET'})
})