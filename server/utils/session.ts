type NitroEvent = Parameters<typeof getQuery>[0]

export const withSession = <T = unknown>(event: NitroEvent, payload?: T) => ({
  session: {
    userId: getCookie(event, 'userId') || '',
    accessToken: getCookie(event, 'token') || '',
    timestamp: new Date().toISOString(),
  },
  payload,
})