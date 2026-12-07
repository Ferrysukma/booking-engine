<script setup lang="ts">
interface Props {
  submitting: boolean
}
defineProps<Props>()
</script>

<template>
  <div>
    <Transition name="modal-fade">
      <div v-if="submitting"
        class="fixed inset-0 z-200 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
        <div
          class="relative w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-2xl p-7 text-center overflow-hidden border border-slate-100">

          <!-- Animated icon badge -->
          <div class="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
           <span class="absolute inline-flex h-full w-full rounded-full bg-(--btn-bg) opacity-25 animate-ping" />
            <div
              class="relative w-16 h-16 rounded-2xl bg-(--btn-bg) text-white flex items-center justify-center shadow-lg">
              <UIcon name="material-symbols:lock-outline" class="size-8" />
            </div>
          </div>

          <h3 class="text-lg font-bold text-slate-800 tracking-tight">Processing Payment</h3>
          <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Connecting to the payment gateway. Please do not close or refresh this page.
          </p>

          <!-- Animated Progress Bar -->
          <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-6 mb-4 relative">
           <div class="h-full bg-(--btn-bg) w-full rounded-full animate-shimmer" />
          </div>

          <div class="flex items-center justify-center gap-1.5 text-2xs text-slate-400 font-medium">
            <UIcon name="material-symbols:shield-outline" class="size-3.5 text-sky-600" />
            <span>Secure Transactions &amp; Encrypted</span>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>