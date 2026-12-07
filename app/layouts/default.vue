<script setup lang="ts">
defineProps<{
  fixedFooter?: boolean
  isSearchService?: boolean
}>()

const { hotel } = useHotel()
useBookingTheme()

useHead({
  link: [{ rel: 'icon', href: () => hotel.value?.logo || '/favicon.ico' }],
})
</script>

<template>
  <div class="flex min-h-dvh flex-col justify-between">
    <LayoutAppHeader :is-search-service="isSearchService" />

    <main class="container mx-auto mt-16 flex-1 px-3 sm:px-4 md:mt-20">
      <slot />
    </main>

    <LayoutAppFooter />
    <ModuleAuth id="modal-auth" />
  </div>
</template>