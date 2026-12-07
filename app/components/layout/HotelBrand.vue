<script setup lang="ts">
const props = defineProps<{
  to: string
  logo?: string | null
  name?: string | null
  size?: 'sm' | 'md'
}>()

const failed = ref(false)
const src = computed(() => (failed.value || !props.logo ? '/logo.png' : props.logo))
watch(() => props.logo, () => (failed.value = false))
</script>

<template>
  <NuxtLink :to="to" :class="['flex min-w-0 items-center', size === 'sm' ? 'gap-2' : 'gap-3']">
    <NuxtImg :src="src" alt="Logo" :class="['shrink-0 object-contain', size === 'sm' ? 'h-7' : 'h-8']"
      @error="failed = true" />
    <span :class="[
      'truncate font-bold tracking-tight text_color',
      size === 'sm' ? 'text-base' : 'whitespace-nowrap text-lg',
    ]">
      {{ name }}
    </span>
  </NuxtLink>
</template>