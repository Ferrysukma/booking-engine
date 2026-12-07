
let midtransScriptPromise: Promise<void> | null = null

export const useMidtrans = () => {
  const config = useRuntimeConfig()

  const loadScript = (clientKey: string): Promise<void> => {
    if (import.meta.server) {
      return Promise.reject(
        new Error('Midtrans hanya dapat dijalankan di browser')
      )
    }

    if (window.MidtransNew3ds) {
      return Promise.resolve()
    }

    if (midtransScriptPromise) {
      return midtransScriptPromise
    }

    midtransScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')

      script.id = 'midtrans-script'
      script.type = 'text/javascript'

      script.src =
        'https://api.midtrans.com/v2/assets/js/midtrans-new-3ds.min.js'

      script.setAttribute(
        'data-environment',
        config.public.midtransEnvironment
      )

      script.setAttribute(
        'data-client-key',
        clientKey
      )

      script.onload = () => {
        if (window.MidtransNew3ds) {
          resolve()
        } else {
          reject(new Error('Midtrans library tidak ditemukan'))
        }
      }

      script.onerror = () => {
        reject(new Error('Gagal memuat Midtrans JS'))
      }

      document.head.appendChild(script)
    }).catch((error) => {
      midtransScriptPromise = null
      throw error
    })

    return midtransScriptPromise
  }

  return {
    loadScript
  }
}
