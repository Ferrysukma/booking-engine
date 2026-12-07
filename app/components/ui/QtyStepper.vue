<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    value: number
    size?: 'sm' | 'md'
    tone?: 'neutral' | 'theme'
    canIncrease?: boolean
  }>(),
  { size: 'sm', tone: 'neutral', canIncrease: true },
)

defineEmits<{ decrease: []; increase: [] }>()

const buttonClass = computed(() => [
  'inline-flex shrink-0 cursor-pointer select-none items-center justify-center rounded-full font-bold transition-all active:scale-90 disabled:cursor-not-allowed disabled:opacity-40',
  props.size === 'sm' ? 'size-6 text-xs' : 'size-8 text-base',
  props.tone === 'theme'
    ? 'bg-(--btn-bg) text-(--btn-text) hover:opacity-90'
    : 'border border-slate-300 text-slate-600 hover:border-slate-400 hover:bg-slate-100',
])
</script>

<template>
  <div class="inline-flex items-center gap-1.5">
    <button type="button" :class="buttonClass" aria-label="Decrease" @click="$emit('decrease')">−</button>
    <span :class="['text-center font-bold text-slate-800', size === 'sm' ? 'w-4 text-xs' : 'w-6 text-sm']">
      {{ value }}
    </span>
    <button type="button" :class="buttonClass" :disabled="!canIncrease" aria-label="Increase" @click="$emit('increase')">
      +
    </button>
  </div>
</template>
