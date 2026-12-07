<script setup lang="ts">
const model: any = defineModel<any>()
</script>

<template>
  <div>
    <label class="block mb-2 text-sm font-semibold text-slate-600">Phone Number <span class="text-red-600">*</span></label>
    <div class="flex items-center -space-x-2 shadow-xs rounded-sm border-slate-500">
      <button id="dropdown-phone-button" data-dropdown-toggle="dropdown-phone" type="button"
       class="inline-flex items-center shrink-0 z-10 text-body bg-neutral-secondary-medium box-border border border-slate-500 focus:ring-0 font-medium leading-5 rounded-s-sm text-xs px-2 py-1.5 focus:outline-none cursor-pointer">
        +62
      </button>
      <div class="relative w-full">
       <UiInput id="phone" v-model="model" type="text" name="Phone" placeholder="Phone Number" required />
      </div>
    </div>
  </div>
</template>