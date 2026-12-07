import { useApi } from "~~/server/utils/api"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  return await api('booking/list-package', {method: 'GET'})
})