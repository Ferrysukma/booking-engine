<script setup lang="ts">
const { hotel } = useHotel()
</script>

<template>
  <footer class="container mx-auto mt-10 border-t border-default bg-(--hf-bg)">
    <div class="mx-auto w-full p-4 md:py-3">
      <p class="flex items-center justify-center gap-1.5 text-center text-2xs font-medium text_color md:text-xs">
        <UIcon name="material-symbols:location-on-outline" class="size-3.5 shrink-0" />
        <span>{{ hotel?.namaHotel }} — {{ hotel?.kota }}, {{ hotel?.alamat }}</span>
      </p>
    </div>
  </footer>
</template>