<script setup lang="ts">
  interface Props {
    id: string
  }
  defineProps<Props>()

  const isLogin = ref<boolean>(true)

  const setIsLogin = (data: boolean) => {
    isLogin.value = data
  }
</script>

<template>
  <FragmentModal :id="id" size="sm" :title="isLogin ? 'Login to your account' : 'Register as member'" no-header>
    <Transition
      :name="isLogin ? 'slide-right' : 'slide-left'"
      mode="out-in"
    >
      <ModuleAuthSignin v-if="isLogin" :id="id" key="signin" @set-auth="setIsLogin" />
      <ModuleAuthSignup v-else :id="id" key="signup" @set-auth="setIsLogin" />
    </Transition>
  </FragmentModal>
</template>

<style scoped>
  /* Base transition */
  .slide-left-enter-active,
  .slide-left-leave-active,
  .slide-right-enter-active,
  .slide-right-leave-active {
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;
  }

  /* Signin -> Signup */
  .slide-left-enter-from {
    opacity: 0;
    transform: translateX(30px);
  }

  .slide-left-leave-to {
    opacity: 0;
    transform: translateX(-30px);
  }

  /* Signup -> Signin */
  .slide-right-enter-from {
    opacity: 0;
    transform: translateX(-30px);
  }

  .slide-right-leave-to {
    opacity: 0;
    transform: translateX(30px);
  }
</style>
