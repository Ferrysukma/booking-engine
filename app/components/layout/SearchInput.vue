<script setup lang="ts">
defineProps<{ size?: 'md' | 'lg' }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="relative w-full">
    <div class="pointer-events-none absolute inset-y-0 inset-s-0 flex items-center ps-3">
      <UIcon name="material-symbols:search" class="size-5 text-gray-400" />
    </div>
    <input
      v-model="model"
      type="text"
      placeholder="Search"
      :class="[
        'block w-full rounded-full border border-default-medium bg-white pe-4 ps-10 text-sm text-heading placeholder:text-gray-400',
        size === 'lg' ? 'py-3' : 'py-2.5 shadow-xs',
      ]"
    />
  </div>
</template>