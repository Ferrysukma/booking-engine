<script setup lang="ts">
/** Kartu pilihan (radio) yang dipakai di modal Payment dan Voucher */
defineProps<{ selected?: boolean }>()
</script>

<template>
  <button
    type="button"
    :aria-pressed="selected"
    :class="[
      'flex w-full cursor-pointer items-center rounded-xl border p-3.5 text-start transition-all duration-200 active:scale-[0.99]',
      selected
        ? 'border-emerald-500 bg-emerald-50/60 shadow-xs'
        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70',
    ]"
  >
    <slot />
    <span
      :class="[
        'ms-2 flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
        selected ? 'border-emerald-600 bg-emerald-600' : 'border-slate-300',
      ]"
    >
      <UIcon v-if="selected" name="material-symbols:check" class="size-3 text-white" />
    </span>
  </button>
</template>
