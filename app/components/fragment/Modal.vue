<script setup lang="ts">
const { isOpen, closeModal } = useModal()

interface Props {
  title?: string
  size: 'sm' | 'md' | 'lg' | 'xl'
  id: string
  noHeader?: boolean
}

const props = defineProps<Props>()

const sizeStyle = computed(() => {
  const style = {
    sm: 'w-full max-w-sm',
    md: 'w-full max-w-lg',
    lg: 'w-full max-w-3xl',
    xl: 'w-full max-w-5xl',
  }
  return style[props.size] ?? 'w-full max-w-lg'
})
</script>

<template>
  <!-- Main modal with animated transitions -->
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="isOpen.includes(id)"
        :id="id"
        tabindex="-1"
        aria-hidden="true"
        class="overflow-y-auto overflow-x-hidden fixed inset-0 z-100 flex items-center justify-center w-full h-full p-4 bg-slate-900/60 backdrop-blur-xs"
      >
        <Transition name="modal-scale" appear>
          <div
            :class="[
              'relative bg-white border border-slate-200/90 rounded-2xl shadow-2xl p-5 md:p-6 max-h-[90vh] overflow-y-auto my-auto',
              sizeStyle,
            ]"
          >
            <!-- Modal header -->
            <div v-if="!noHeader" class="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 class="text-base sm:text-lg font-bold text-slate-800">
                {{ title }}
              </h3>
              <button
                type="button"
                class="text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full w-8 h-8 inline-flex justify-center items-center cursor-pointer transition-colors"
                aria-label="Close"
                @click="closeModal(id)"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Modal body -->
            <div>
              <slot />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
