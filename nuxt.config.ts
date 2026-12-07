// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css', '~/assets/css/theme.css'],
  ui: {
    colorMode: false
  },

  vite: {
    plugins: [tailwindcss()],
  },

  modules: ['@nuxt/image', '@nuxt/ui', '@nuxt/eslint'],
  image: {
    format: ['webp'],
  },
  experimental: {
    appManifest: false, 
  },
  runtimeConfig: {
    apiBase: process.env.NUXT_PUBLIC_API_URL,     // NUXT_API_BASE
    apiMobile: process.env.NUXT_PUBLIC_API_MOBILE_URL,     // NUXT_API_MOBILE
    public: {
      urlBase: process.env.NUXT_PUBLIC_BASE_URL,
      midtransEnvironment: process.env.MIDTRANS_ENVIRONMENT || 'sandbox'
    }
  },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo.png' } // Ganti dengan path file Anda di folder public
      ]
    },
    pageTransition: { name: 'slide', mode: 'out-in' },
  }
})
