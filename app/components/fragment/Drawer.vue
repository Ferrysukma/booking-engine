<script setup lang="ts">
defineProps<{ title?: string }>()

const open = defineModel<boolean>({ default: false })

function close() {
  open.value = false
}

// kunci scroll halaman saat drawer terbuka
watch(open, (isOpen) => {
  if (import.meta.client) document.body.style.overflow = isOpen ? 'hidden' : ''
})

// tutup dengan tombol Escape
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div to="body">
    <!-- Backdrop -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-300"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-4999 bg-black/50" @click="close" />
    </Transition>

    <!-- Panel -->
    <Transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        class="fixed bottom-0 inset-x-0 z-5000 flex max-h-[85vh] flex-col rounded-t-2xl bg-white shadow-xl 
        md:inset-x-auto md:right-15 md:w-120 md:max-h-[50vh] md:bottom-15 md:rounded-2xl"
      >
        <!-- Handle -->
        <div class="mx-auto mt-2 h-1.5 w-12 shrink-0 rounded-full bg-slate-300" />

        <!-- Header -->
        <div class="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
          <h3 class="text-base font-bold text-slate-800">{{ title }}</h3>
          <button
            type="button"
            class="cursor-pointer rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close"
            @click="close"
          >
            <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <!-- Body (bisa di-scroll) -->
        <div class="flex-1 overflow-y-auto px-4 pt-3">
          <slot />
        </div>

        <!-- Footer (opsional) -->
        <div
          v-if="$slots.footer"
          class="shrink-0 border-t mb-4 border-slate-300 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <slot name="footer" />
        </div>
      </div>
    </Transition>
  </div>
</template>