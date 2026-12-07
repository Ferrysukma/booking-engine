<script setup lang="ts">
import { registerSchema } from '~~/shared/schemas/auth'
import { toFieldErrors } from '~~/shared/utils/zod'

interface Props {
  id: string
}
const props = defineProps<Props>()
const { closeModal } = useModal()
const loading = ref(false)
const form = reactive({ phoneNumber: '', email: '', fullName: '', password: '', confirmPassword: '' })
const errorMsg = ref('')
const errors = ref<any>({})
const isLogin = useState('isLogin');
const emit = defineEmits(['set-auth'])

const login = () => {
  emit('set-auth', true)
}

const submitted = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(closeTimer))

function validate() {
  const result = registerSchema.safeParse(form)
  errors.value = result.success ? {} : toFieldErrors(result.error)
  return result.success ? result.data : null
}

// validasi ulang saat mengetik, hanya setelah percobaan submit pertama
watch(form, () => { if (submitted.value) validate() }, { deep: true })

watch(form, () => {
  validate()
}, { deep: true })

async function submit() {
  if (loading.value || isLogin.value) return
  submitted.value = true
  errorMsg.value = ''

  const valid = validate()
  if (!valid) return

  loading.value = true
  try {
    const result = await $fetch<any>('/api/auth/signup', { method: 'POST', body: valid })

    if (result?.status?.statusCode === '000') {
      ; (document.activeElement as HTMLElement | null)?.blur()   // lepas fokus dulu

      form.phoneNumber = ''
      form.fullName = ''
      form.email = ''
      form.password = ''
      form.confirmPassword = ''
      errors.value = {}
      submitted.value = false
      isLogin.value = true

      closeTimer = setTimeout(() => closeModal(props.id), 2000)
      return
    }

    errorMsg.value = result?.status?.statusDesc || 'Sign Up failed'
    submitted.value = false 
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage || 'Failed Send Form'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="pt-2" @submit.prevent="submit">
    <div class="flex justify-end -mt-2 -mr-2 mb-2">
      <button
        type="button"
        class="text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full w-8 h-8 inline-flex justify-center items-center cursor-pointer transition-colors"
        aria-label="Close"
        @click="closeModal(props.id)"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span class="sr-only">Close modal</span>
      </button>
    </div>

    <div v-if="!isLogin" class="px-2 pb-2">
      <div class="text-center mb-5">
        <div class="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-2 text-slate-700 shadow-2xs">
          <UIcon name="material-symbols:person-outline" class="size-6" />
        </div>
        <h4 class="font-bold text-lg text-slate-800 tracking-tight">Register as member</h4>
        <p class="text-xs text-slate-500 mt-0.5">Enter your data to continue</p>
      </div>

      <div class="space-y-3.5 mb-5">
        <div>
          <UiInput
            id="fullName"
            v-model="form.fullName"
            type="text"
            name="fullName"
            label="Fullname"
            placeholder="Your Fullname"
          />
          <p v-if="errors.fullName" class="mt-1 text-xs text-red-600">{{ errors.fullName }}</p>
        </div>
        <div>
          <UiInput
            id="email"
            v-model="form.email"
            type="email"
            name="email"
            label="Email"
            placeholder="Your Email"
          />
          <p v-if="errors.email" class="mt-1 text-xs text-red-600">{{ errors.email }}</p>
        </div>
        <div>
          <UiInput
            id="phoneNumber"
            v-model="form.phoneNumber"
            type="text"
            name="phoneNumber"
            label="Phone Number"
            placeholder="Your Phone Number"
          />
          <p v-if="errors.phoneNumber" class="mt-1 text-xs text-red-600">{{ errors.phoneNumber }}</p>
        </div>
        <div>
          <UiInput
            id="password"
            v-model="form.password"
            type="password"
            name="password"
            label="Password"
            placeholder="••••••••"
          />
          <p v-if="errors.password" class="mt-1 text-xs text-red-600">{{ errors.password }}</p>
        </div>
        <div>
          <UiInput
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            name="confirmPassword"
            label="Confirm Password"
            placeholder="••••••••"
          />
          <p v-if="errors.confirmPassword" class="mt-1 text-xs text-red-600">{{ errors.confirmPassword }}</p>
        </div>
      </div>

      <UiButton
        type="submit"
        variant="outline"
        class-name="w-full font-bold py-2.5 shadow-sm active:scale-95 transition-transform"
        :loading="loading"
        :disabled="loading"
      >
        {{ loading ? 'Loading...' : 'Sign Up' }}
      </UiButton>

      <p class="text-sm mt-2">Do you have an account? <a class="cursor-pointer text-sky-600 font-semibold" @click="login()">Click Here</a></p>

      <p v-if="errorMsg" class="text-xs text-red-600 text-center font-medium mt-3 bg-red-50 p-2 rounded-lg">
        {{ errorMsg }}
      </p>
    </div>

    <div v-else class="text-center py-6 px-2">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
        <UIcon name="material-symbols:check-circle" class="size-10" />
      </div>
      <p class="text-emerald-700 text-lg font-bold">Register Successful!</p>
      <p class="text-xs text-slate-500 mt-1">Redirecting...</p>
    </div>
  </form>
</template>
