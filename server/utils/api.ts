type NitroEvent = Parameters<typeof getQuery>[0]

type ApiFetch = <T = any>(
  url: string,
  options?: Record<string, any>,
) => Promise<T>

export const useApi = (event: NitroEvent): ApiFetch => {
  const config = useRuntimeConfig()
  const instance = ($fetch as any).create({
    baseURL: config.apiBase,
    onRequest({ options }: { options: any }) {
      const headers = new Headers(options.headers)
      const sessionId = getCookie(event, 'sessionId') || ''
      headers.set('Content-Type', 'application/json')
      headers.set('Authorization', sessionId)
      options.headers = headers
    },

    // sukses
    onResponse({ request, options, response }: any) {
      logger.info(String(request), {
        body: options.body,
        result: response._data,
      })
    },

    onResponseError({ request, options, response }: any) {
      logger.error(String(request), {
        status: response.status,
        upstream: response._data?.message,
        body: (options.body),
      })
      throw createError({
        statusCode: response.status || 500,
        statusMessage: response.statusText || 'Failed to CALL API',
        data: response._data,
      })
    },

    onRequestError({ request, options, error }: any) {
      logger.error(String(request), {
        error: error?.message,
        body: options.body,
      })

      throw createError({
        statusCode: 502,
        statusMessage: 'Failed to CONNECT API',
      })
    },
  })

  return instance as ApiFetch
}