<script setup lang="ts">
  import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'
  import { parseDate, getLocalTimeZone, today } from '@internationalized/date'

  defineProps<{
    labelStart?: string
    labelEnd?: string
    border?: string
    text?: string
  }>()

  const startDate = defineModel<string>('startDate', { required: true })
  const endDate = defineModel<string>('endDate', { required: true })

  const open = ref(false)
  const breakpoints = useBreakpoints(breakpointsTailwind)
  const isDesktop = breakpoints.greaterOrEqual('sm')
  const minDate = today(getLocalTimeZone())

  const range = shallowRef<any>({
    start: parseDate(startDate.value),
    end: parseDate(endDate.value),
  })

  // kalender -> form (hanya jika start & end sudah dipilih)
  watch(range, (val) => {
    if (val.start && val.end) {
      startDate.value = val.start.toString()   // sudah "YYYY-MM-DD"
      endDate.value = val.end.toString()
      open.value = false
    }
  })

  // form -> kalender (misalnya saat parent mereset filter)
  watch([startDate, endDate], ([s, e]) => {
    if (s && e) range.value = { start: parseDate(s), end: parseDate(e) }
  })

  const start = computed(() => (range.value.start ? dateFormatter(range.value.start) : ''))
  const end = computed(() => (range.value.end ? dateFormatter(range.value.end) : ''))
</script>

<template>
  <UPopover v-model:open="open" :content="{ align: 'center' }">
    <div class="block">
      <div class="flex justify-between px-1 mb-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">{{ labelStart }}</label>
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">{{ labelEnd }}</label>
      </div>
      <div class="relative max-w-sm">
        <div
          :class="[
            'flex w-full rounded-xl bg-white transition-all duration-200 overflow-hidden cursor-pointer items-center px-1 py-1 shadow-xs border hover:border-slate-400 focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:border-slate-900',
            border ?? 'border-slate-300/90'
          ]"
        >
          <div class="flex items-center ps-2 pe-1 text-slate-400">
            <UIcon name="material-symbols:calendar-today-outline" class="size-4" />
          </div>
          <input 
            :value="start"
            type="text" 
            :class="['px-2 py-1.5 outline-none border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium w-1/2 cursor-pointer', (text ?? 'text-slate-800')]"
            placeholder="Select date"
            readonly
          />
          <div class="items-center flex text-slate-400 px-1">
            <UIcon name="material-symbols:arrow-forward-rounded" class="size-3.5" />
          </div>
          <input
            :value="end"
            type="text" 
            :class="['px-2 py-1.5 outline-none border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium w-1/2 text-right cursor-pointer', (text ?? 'text-slate-800')]"
            placeholder="Select date"
            readonly
          />
        </div>
      </div>
    </div>

    <template #content>
      <div class="flex items-stretch divide-x divide-slate-100 bg-white rounded-2xl shadow-xl p-2 border border-slate-200/80">
        <UCalendar
          v-model="range"
          color="neutral"
          variant="subtle"
          class="p-2"
          :min-value="minDate"
          :number-of-months="isDesktop ? 2 : 1"
          range
          :ui="{
            cellTrigger: 'cursor-pointer data-disabled:cursor-not-allowed data-unavailable:cursor-not-allowed hover:bg-slate-100 rounded-lg transition-colors'
          }"
        />
      </div>
    </template>
  </UPopover>
</template>
