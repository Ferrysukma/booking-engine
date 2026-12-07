import { useApi } from "~~/server/utils/api"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const payload = await readBody(event)
  const sessionId = getCookie(event, 'sessionId') || ''
  if (!sessionId) {
    const res  = await api('booking/session', {
      method: 'POST',
      body: payload,
    })
    if (res.status.statusCode === '000') {
      setCookie(event, 'sessionId', res.payload.sessionId, {
        httpOnly: true,
        // secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
        // sameSite: 'lax',
        // path: '/',
        maxAge: 60 * 60 * 24 * 1
      })
    }
    return res
  }
  return {
        status : {
          statusCode: '000',
          statusMessage: 'You already have a session',
        }
      }
})