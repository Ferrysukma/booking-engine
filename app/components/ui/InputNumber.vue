<script setup lang="ts">
interface Props {
  label?: string
  id?: string
  name?: string
  palceholder?: string
  min?: number
}

defineProps<Props>()

const model = defineModel<number>({ default: 1 })

const countModel = (type: 'increment' | 'decrement', min?: number) => {
  if (type === 'increment') {
    model.value++
  } else {
    model.value--
  }
  if (min !== undefined && model.value <= min) {
    model.value = min
  }
}
</script>

<template>
  <div class="max-w-xs mx-auto">
    <label v-if="label" :for="id" class="block mb-1 text-2xs font-bold uppercase tracking-wider text-slate-500">{{ label }}</label>
    <div class="relative flex items-center max-w-36 border border-slate-200 rounded-xl overflow-hidden bg-slate-50 shadow-2xs">
      <button
        type="button"
        class="text-slate-600 bg-white hover:bg-slate-100 active:scale-90 font-bold text-xs px-2.5 h-8 focus:outline-none transition-all cursor-pointer flex items-center justify-center border-r border-slate-200 select-none"
        @click="countModel('decrement', min)"
      >
        <UIcon name="ic:baseline-minus" class="size-3.5" />
      </button>
      <input
        :id="id"
        v-model="model"
        type="number"
        class="border-0 h-8 text-center w-full bg-transparent font-bold text-xs text-slate-800 focus:ring-0 select-none"
        :name="name"
        :placeholder="palceholder"
        required
        readonly
      />
      <button
        type="button"
        class="text-slate-600 bg-white hover:bg-slate-100 active:scale-90 font-bold text-xs px-2.5 h-8 focus:outline-none transition-all cursor-pointer flex items-center justify-center border-l border-slate-200 select-none"
        @click="countModel('increment')"
      >
        <UIcon name="material-symbols:add" class="size-3.5" />
      </button>
    </div>
  </div>
</template>
