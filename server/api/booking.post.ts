import { useApi } from "../utils/api"
import { withSession } from "../utils/session"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const payload = await readBody(event)

  return await api('booking/create', {
    method: 'POST',
    body: withSession(event, payload),
  })
})