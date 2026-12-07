import { useApi } from "~~/server/utils/api"
import { withSession } from "~~/server/utils/session"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const payload = await readBody(event)

  return await api('booking/member-discount', {
    method: 'POST',
    body: withSession(event, payload),
  })
})