<script setup lang="ts">
interface Props {
  name: string
  id: string
  checked?: boolean
}

defineProps<Props>()
const model = defineModel<any>()
</script>

<template>
  <div>
    <input :id="id" v-model="model" :name="name" type="checkbox" class="hidden peer" :checked="checked" />
    <label
      :for="id"
      class="inline-flex items-center justify-between px-3 py-1.5 bg-white border border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 hover:border-slate-400 font-medium text-xs text-slate-600 transition-all active:scale-95 select-none shadow-2xs peer_theme"
    >
      <slot />
    </label>
  </div>
</template>
