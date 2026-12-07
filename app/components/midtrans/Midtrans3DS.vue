
<script setup lang="ts">
interface Props {
  redirectUrl: string
  clientKey: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  success: [response: any]
  failure: [response: any]
  pending: [response: any]
}>()

const { loadScript } = useMidtrans()

const modalOpen = ref(false)
const iframeUrl = ref('')
const loading = ref(false)
const errorMessage = ref('')

// Open 3DS Authentication
const openAuthentication = async () => {
  if (!props.redirectUrl || loading.value) return

  loading.value = true
  errorMessage.value = ''

  try {
    await loadScript(props.clientKey)

    window.MidtransNew3ds.authenticate(
      props.redirectUrl,
      {
        performAuthentication: (url) => {
          iframeUrl.value = url
          modalOpen.value = true
        },

        onSuccess: (response) => {
          closeModal()
          emit('success', response)
        },

        onFailure: (response) => {
          closeModal()
          emit('failure', response)
        },

        onPending: (response) => {
          closeModal()
          emit('pending', response)
        }
      }
    )
  } catch (error: any) {
    errorMessage.value = error.message
    loading.value = false
  }
}

const closeModal = () => {
  modalOpen.value = false
  iframeUrl.value = ''
  loading.value = false
}

defineExpose({
  openAuthentication,
  closeModal
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modalOpen"
      class="fixed inset-0 z-9999 flex items-center justify-center bg-black/70 p-4"
    >
      <div
        class="relative w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl"
      >
        <div class="flex items-center justify-between border-b p-4">
          <h3 class="font-semibold text-lg">
            3D Secure Authentication
          </h3>

          <span class="text-sm text-gray-500">
            Verification
          </span>
        </div>

        <iframe
          v-if="iframeUrl"
          :src="iframeUrl"
          frameborder="0"
          class="h-[80vh] max-h-163 w-full"
          title="Midtrans 3DS Authentication"
          allow="payment *"
        />
      </div>
    </div>
  </Teleport>

  <p v-if="errorMessage" class="text-sm text-red-500">
    {{ errorMessage }}
  </p>
</template>
