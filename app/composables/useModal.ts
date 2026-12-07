export const useModal = () => {
  const isOpen = useState<string[]>('modal-open', () => [])

  const openModal = (id: string) => {
    if (!isOpen.value.includes(id)) {
      isOpen.value.push(id)
    }
  }

  const closeModal = (id: string) => {
    isOpen.value = isOpen.value.filter((item) => item !== id)
  }

  return {
    isOpen,
    openModal,
    closeModal,
  }
}
