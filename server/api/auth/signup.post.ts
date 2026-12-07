import { useApi } from "~~/server/utils/api"

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const payload = await readBody(event)

  const res = await api('booking/member-register', {
    method: 'POST',
    body: payload,
  })
  if (res.status.statusCode === '000') {
    setCookie(event, 'token', res.payload.userLogin.accessToken, {
      httpOnly: true,
      // secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
      // sameSite: 'strict', // Protects against CSRF
      maxAge: 60 * 60 * 24 * 1
    })
    setCookie(event, 'userId', res.payload.userLogin.userId, {
      httpOnly: true,
      // secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
      // sameSite: 'strict', // Protects against CSRF
      maxAge: 60 * 60 * 24 * 1
    })
    setCookie(event, 'profile', JSON.stringify(res.payload.myProfile), {
      maxAge: 60 * 60 * 24 * 1
    })
  }
  return res
})