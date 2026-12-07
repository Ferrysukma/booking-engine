<script setup lang="ts">
import type { ContactData } from '@/types/checkout'

defineProps<{ errors?: Record<string, string> }>()

const contact = defineModel<ContactData>({ required: true })
const sameForAll = defineModel<boolean>('sameForAll', { default: false })

const fields = [
  { key: 'firstName', id: 'contact_first_name', label: 'First Name', placeholder: 'First Name', required: true },
  { key: 'lastName', id: 'contact_last_name', label: 'Last Name', placeholder: 'Last Name' },
  { key: 'phone', id: 'phone', label: 'Phone Number', placeholder: '081234455', icon: 'phone', required: true },
  {
    key: 'email',
    id: 'email',
    type: 'email',
    label: 'Email Address',
    placeholder: 'name@example.com',
    icon: 'email',
    required: true,
  },
] as const
</script>

<template>
  <FragmentCard class="mb-4">
    <div class="flex w-full flex-col gap-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-2">
        <div class="flex items-center gap-2">
          <UIcon name="material-symbols:contact-phone-outline" class="size-5 text-slate-400" />
          <h3 class="text-base font-bold tracking-tight text-slate-800">Contact Details</h3>
        </div>

        <label
          class="flex cursor-pointer select-none items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300"
        >
          <input v-model="sameForAll" type="checkbox" class="rounded text-emerald-600 focus:ring-emerald-500" />
          Use these data for all rooms
        </label>
      </div>

      <div class="grid grid-cols-1 gap-3.5 md:grid-cols-4">
        <div v-for="f in fields" :key="f.key">
          <UiInput
            :id="f.id"
            v-model="contact[f.key]"
            :type="'type' in f ? f.type : 'text'"
            :name="f.id"
            :label="f.label"
            :placeholder="f.placeholder"
            :variant="'icon' in f ? 'withicon' : undefined"
            :icon="'icon' in f ? f.icon : undefined"
            :required="'required' in f"
          />
          <UiFieldError :message="errors?.[`contact.${f.key}`]" />
        </div>
      </div>
    </div>
  </FragmentCard>
</template>
