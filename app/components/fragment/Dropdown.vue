<script setup lang="ts">
  interface Props {
    label?: string
    dropdownClass?: string
    buttonClass?: string
    buttonLabel: string
    color?: "theme" | "theme_outline" | "custom"
  }

  const props = defineProps<Props>()

  const colorStyle = computed(() => {
    const style: any = {
      theme: 'text-white bg_theme border_theme',
      theme_outline: 'bg-white text-slate-700 border-slate-300/90 hover:border-slate-400 hover:bg-slate-50/50',
      custom: '',
    }
    return style[props.color ?? 'custom']
  })
</script>

<template>
  <label v-if="label" class="block mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 px-1">{{ label }}</label>
  <button
    id="dropdownHelperButton"
    data-dropdown-toggle="dropdownHelper"
    :class="[
      'inline-flex items-center justify-between bg-white box-border border shadow-xs leading-5 rounded-xl text-xs sm:text-sm font-medium px-4 py-2.5 cursor-pointer w-full transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900',
      colorStyle,
      buttonClass
    ]"
    type="button"
  >
    <span class="truncate">{{ buttonLabel }}</span>
    <UIcon name="material-symbols:keyboard-arrow-down" class="size-4.5 text-slate-400 shrink-0 ml-1.5" />
  </button>
  <!-- Dropdown menu -->
  <div
    id="dropdownHelper"
    :class="[
      'z-20 hidden bg-white border border-slate-200/90 rounded-2xl shadow-xl w-72 grid grid-cols-2 gap-3 p-4',
      dropdownClass
    ]"
  >
    <slot />
  </div>
</template>
