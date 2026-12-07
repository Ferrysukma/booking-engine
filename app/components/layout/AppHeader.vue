<script setup lang="ts">
defineProps<{ isSearchService?: boolean }>()

const { hotel, slug } = useHotel()
const homeLink = computed(() => (slug.value ? `/${slug.value}/room` : '/'))
const mobileOpen = ref(false)
</script>

<template>
  <nav class="fixed inset-x-0 top-0 z-100 w-full backdrop-blur-xs">
    <div class="container mx-auto border-b border-default bg-(--hf-bg) px-4 shadow-sm md:px-8">
      <!-- Desktop -->
      <div :class="[
        'hidden items-center gap-6 py-4',
        isSearchService ? 'md:grid grid-cols-[1fr_minmax(240px,400px)_1fr]' : 'md:flex justify-between',
      ]">
        <LayoutHotelBrand :to="homeLink" :logo="hotel?.logo" :name="hotel?.namaHotel" />
        <LayoutSearchInput v-if="isSearchService" />
        <div class="flex justify-end">
          <LayoutUserMenu variant="desktop" />
        </div>
      </div>

      <!-- Mobile -->
      <div class="md:hidden">
        <div class="flex items-center justify-between py-3">
          <LayoutHotelBrand size="sm" :to="homeLink" :logo="hotel?.logo" :name="hotel?.namaHotel"
            @click="mobileOpen = false" />
          <button type="button"
            class="flex h-10 w-10 items-center justify-center rounded-xl text_color transition-all hover:bg-white/10"
            :aria-expanded="mobileOpen" aria-label="Toggle navigation menu" @click="mobileOpen = !mobileOpen">
            <UIcon :name="mobileOpen ? 'material-symbols:close' : 'material-symbols:menu'" class="size-6" />
          </button>
        </div>

        <div v-if="mobileOpen" class="space-y-3 pb-4">
          <LayoutSearchInput v-if="isSearchService" size="lg" />
          <LayoutUserMenu variant="mobile" />
        </div>
      </div>
    </div>
  </nav>
</template>