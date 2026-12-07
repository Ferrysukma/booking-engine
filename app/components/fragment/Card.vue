<script setup lang="ts">
interface Props {
  className?: string
  padding?: "custom" | "md"
}
const props = withDefaults(defineProps<Props>(), {
  className: '',
  padding: 'md',
})

const paddingStyle = computed(() => {
  const style = {
    custom: '',
    md: 'p-5 sm:p-6',
  }
  return style[props.padding ?? 'md']
})
</script>

<template>
  <div
    :class="[
      'flex flex-col bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-sm transition-shadow duration-200 md:flex-row w-full',
      props.className,
      paddingStyle
    ]"
  >
    <slot />
  </div>
</template>
