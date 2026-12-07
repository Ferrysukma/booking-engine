// useClickOutside.ts
export const useClickOutside = (target: Ref<HTMLElement | null>, handler: () => void) => {
  const listener = (e: MouseEvent) => {
    const el = target.value
    if (el && !el.contains(e.target as Node)) handler()
  }
  onMounted(() => document.addEventListener('click', listener))
  onBeforeUnmount(() => document.removeEventListener('click', listener))
}