<script setup lang="ts">
interface Props {
  className?: string
  type?: "button" | "submit"
  variant?: "theme" | "outline" | "custom"
  size?: "sm" | "xs"
  padding?: "sm" | "md"
  rounded?: "xl" | "full"
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  className: '',
  padding: 'md',
  variant: 'custom',
  size: 'sm',
  type: 'button',
  loading: false,
  disabled: false,
  rounded: 'xl',
})

defineEmits<{ clicked: [] }>()

const sizeStyle = computed(() => {
  const style = {
    sm: 'text-sm font-semibold',
    xs: 'text-xs font-medium',
  }
  return style[props.size ?? 'sm']
})

const paddingStyle = computed(() => {
  const style = {
    sm: 'px-2.5 py-1.5',
    md: 'px-5 py-2.5',
  }
  return style[props.padding ?? 'md']
})

const roundedStyle = computed(() => {
  const style = {
    xl: 'rounded-xl',
    full: 'rounded-full',
  }
  return style[props.rounded ?? 'xl']
})    

const variantStyle = computed(() => {
  const style = {
    theme: 'bg_theme text_theme border-transparent shadow-xs hover:shadow-sm focus:ring_theme',
    outline: 'border_theme_outline bg-white hover:bg-slate-50 shadow-2xs focus:ring_theme text_theme_outline',
    custom: '',
  }
  return style[props.variant]
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center border transition-all duration-200 select-none cursor-pointer focus:outline-none active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
      variantStyle,
      sizeStyle,
      paddingStyle,
      roundedStyle,
      className,
    ]"
    @click="$emit('clicked')"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
    <slot />
  </button>
</template>
