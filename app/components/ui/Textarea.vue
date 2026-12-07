<script setup lang="ts">
interface Props {
  className?: string | any
  name: string
  label?: string
  placeholder?: string
  id: string
  colors?: "theme"
  readonly?: boolean
  disabled?: boolean
  required?: boolean
  rows?: number | string
}

const props = withDefaults(defineProps<Props>(), {
  className: '',
  label: '',
  colors: 'theme',
  placeholder: '',
  rows: 3,
})
const model = defineModel<any>()

const colorStyle = computed(() => {
  const style = {
    theme: [
      'text-slate-700 font-medium',
      'border-slate-300/90 text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-all duration-200'
    ],
    custom: [
      'text-slate-700 font-medium',
      'border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-all duration-200'
    ],
  }
  return style[props.colors ?? 'custom']
})
</script>

<template>
  <div class="mb-4">
    <label v-if="label" :for="id" :class="['block mb-1.5 text-xs font-semibold uppercase tracking-wider', colorStyle[0]]">
      {{ label }} <span v-if="required" class="text-rose-500">*</span>
    </label>
    <textarea
      :id="id"
      v-model="model"
      :rows="rows"
      :name="name"
      :class="[
        'block w-full px-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed hover:border-slate-400 resize-y',
        colorStyle[1],
        className
      ]"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
    ></textarea>
  </div>
</template>
