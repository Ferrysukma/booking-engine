// useDropdown.ts
export const useDropdown = () => {
  const open = ref(false)
  const el = ref<HTMLElement | null>(null)
  const toggle = () => (open.value = !open.value)
  const close = () => (open.value = false)
  useClickOutside(el, close)
  return { open, el, toggle, close }
}