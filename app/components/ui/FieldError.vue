<script setup lang="ts">
defineProps<{ message?: string }>()
</script>

<template>
  <p v-if="message" data-field-error class="mt-1 text-xs font-medium text-red-600">{{ message }}</p>
</template>
