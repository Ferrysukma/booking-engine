<script setup lang="ts">
defineProps<{ startDate?: string | null; endDate?: string | null }>()
</script>

<template>
  <div class="mb-3 flex gap-6 border-b border-slate-100 pb-3">
    <div>
      <p class="text-2xs font-medium uppercase tracking-wider text-slate-400">Check In</p>
      <p class="text-xs font-semibold text-slate-800">{{ dateFormatter(startDate) }}</p>
    </div>
    <div>
      <p class="text-2xs font-medium uppercase tracking-wider text-slate-400">Check Out</p>
      <p class="text-xs font-semibold text-slate-800">{{ dateFormatter(endDate) }}</p>
    </div>
  </div>
</template>
