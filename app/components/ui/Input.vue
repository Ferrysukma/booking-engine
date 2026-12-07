<script setup lang="ts">
interface Props {
  className?: string | any
  type: "text" | "number" | "password" | "email" | "time"
  name: string
  label?: string
  placeholder?: string
  id: string
  colors?: "theme"
  readonly?: boolean
  disabled?: boolean
  required?: boolean
  variant?: "withicon" | "default"
  icon?: "email" | "phone" | "time"
}

const props = withDefaults(defineProps<Props>(), {
  className: '',
  label: '',
  colors: 'theme',
  placeholder: '',
  variant: 'default',
  icon: 'email',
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
  <div v-if="variant === 'withicon'">
    <label v-if="label" :for="id" :class="['block mb-1.5 text-xs font-semibold uppercase tracking-wider', colorStyle[0]]">
      {{ label }} <span v-if="required" class="text-rose-500">*</span>
    </label>
    <div class="relative">
      <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
        <UIcon v-if="icon === 'email'" name="material-symbols:mail-outline" class="size-4.5 text-slate-400" />
        <UIcon v-else-if="icon === 'phone'" name="material-symbols:call-outline" class="size-4.5 text-slate-400" />
        <UIcon v-else-if="icon === 'time'" name="material-symbols:alarm-outline" class="size-4.5 text-slate-400" />
      </div>
      <div v-if="icon === 'time'" class="absolute inset-y-0 end-0 flex items-center pe-3 pointer-events-none">
        <UIcon name="material-symbols:keyboard-arrow-down" class="size-4.5 text-slate-400" />
      </div>
      <input
        :id="id"
        v-model="model"
        :type="type"
        :name="name"
        :class="[
          'block w-full ps-10 pe-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed hover:border-slate-400',
          colorStyle[1],
          className
        ]"
        :placeholder="placeholder"
        :required="required"
        :readonly="readonly"
        :disabled="disabled"
      />
    </div>
  </div>
  <div v-else>
    <label v-if="label" :for="id" :class="['block mb-1.5 text-xs font-semibold uppercase tracking-wider', colorStyle[0]]">
      {{ label }} <span v-if="required" class="text-rose-500">*</span>
    </label>
    <input
      :id="id"
      v-model="model"
      :type="type"
      :name="name"
      :class="[
        'block w-full px-3.5 py-2.5 bg-white border text-sm rounded-xl shadow-xs disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed hover:border-slate-400',
        colorStyle[1],
        className
      ]"
      :placeholder="placeholder"
      :required="required"
      :readonly="readonly"
      :disabled="disabled"
    />
  </div>
</template>
