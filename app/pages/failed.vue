<script setup lang="ts">
const key = useCookie('slug')

useSeoMeta({
  title: 'Payment | Booking Engine',
})
</script>

<template>
  <section class="min-h-dvh bg-slate-50 flex items-center justify-center py-10 px-4">
    <div class="max-w-md w-full mx-auto bg-white rounded-3xl shadow-lg border border-slate-200/80 p-8 text-center">
      <div
        class="w-18 h-18 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xs border border-red-100">
        <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>

      <h1 class="text-2xl font-bold text-slate-800 tracking-tight mb-2">
        The order could not be processed.
      </h1>
      <p class="text-sm text-slate-500 leading-relaxed mb-6">
        An issue occurred while processing your order. Please try again or contact the hotel for further information.
      </p>

      <NuxtLink :to="key ? `/${key}/room` : '/'">
        <button type="button"
          class="w-full bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white font-semibold py-3.5 px-4 rounded-xl transition duration-200 shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer text-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Back to Home
        </button>
      </NuxtLink>
    </div>
  </section>
</template>

