<script setup lang="ts">
  import { onMounted } from 'vue'
  import { initFlowbite } from 'flowbite'

  onMounted(() => {
      initFlowbite();
  })

  useSeoMeta({
    title: 'Booking Engine',
    description: 'Booking Engine Application',
    ogTitle: 'Booking Engine',
    ogDescription: 'Booking Engine Application',
  })
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<style>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease-out;
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
