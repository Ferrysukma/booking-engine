<script setup lang="ts">
import { useAuthUser } from '~/composables/useAuthUser';

withDefaults(defineProps<{ variant?: 'desktop' | 'mobile' }>(), { variant: 'desktop' })

const { profile, isLogin, logout } = useAuthUser()
const { openModal } = useModal()
const { open, el, toggle, close } = useDropdown()

const firstName = computed(() => profile.value?.name?.split(' ')[0] ?? '')

async function onLogout() {
  close()
  await logout()
}
</script>

<template>
  <!-- DESKTOP -->
  <template v-if="variant === 'desktop'">
    <button v-if="!isLogin" type="button"
      class="flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text_color transition-all hover:bg-white/10 cursor-pointer"
      @click="openModal('modal-auth')">
      <UIcon name="material-symbols:person-outline" class="size-4" />
      Sign In
    </button>

    <div v-else-if="profile" ref="el" class="relative">
      <button type="button"
        class="flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold text_color transition-all hover:bg-white/20"
        @click="toggle">
        <UIcon name="andrsrxn:user-circle" class="size-6" />
        <span>{{ firstName }}</span>
        <UIcon name="material-symbols:keyboard-arrow-down"
          :class="['size-4 transition-transform duration-200', open && 'rotate-180']" />
      </button>

      <Transition name="dropdown-fade">
        <div v-if="open"
          class="absolute inset-e-0 top-full z-200 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl">
          <div class="flex items-center gap-2.5 border-b border-slate-100 bg-slate-50/80 px-4 py-3.5">
            <NuxtImg :src="profile.urlImage" :alt="profile.name" class="h-9 w-9 rounded-full object-cover" />
            <div class="min-w-0">
              <p class="truncate text-xs font-bold text-slate-800">{{ profile.name }}</p>
              <p v-if="profile.email" class="truncate text-2xs text-slate-500">{{ profile.email }}</p>
            </div>
          </div>
          <div class="py-1.5">
            <button type="button"
              class="flex w-full items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50"
              @click="onLogout">
              <UIcon name="material-symbols:logout-rounded" class="size-4" />
              Sign Out
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </template>

  <!-- MOBILE -->
  <template v-else>
    <button v-if="!isLogin" type="button"
      class="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 px-4 py-3 text-sm font-semibold text_color transition-all hover:bg-white/10"
      @click="openModal('modal-auth')">
      <UIcon name="material-symbols:person-outline" class="size-5" />
      Sign In
    </button>

    <div v-else-if="profile" ref="el" class="relative">
      <button type="button"
        class="flex w-full items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text_color transition-all hover:bg-white/20"
        @click="toggle">
        <UIcon name="andrsrxn:user-circle" class="size-6" />
        <div class="min-w-0 flex-1 text-start">
          <p class="truncate text-sm font-semibold">{{ profile.name }}</p>
          <p class="text-xs opacity-70">My Account</p>
        </div>
        <UIcon name="material-symbols:keyboard-arrow-down"
          :class="['size-5 transition-transform', open && 'rotate-180']" />
      </button>

      <Transition name="dropdown-fade">
        <div v-if="open" class="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
          <div class="bg-slate-50 px-4 py-3">
            <p class="text-xs font-bold text-slate-800">{{ profile.name }}</p>
            <p v-if="profile.email" class="text-xs text-slate-500">{{ profile.email }}</p>
          </div>
          <button type="button"
            class="flex w-full items-center gap-2 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
            @click="onLogout">
            <UIcon name="material-symbols:logout-rounded" class="size-4" />
            Sign Out
          </button>
        </div>
      </Transition>
    </div>
  </template>
</template>

<style scoped>
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.97);
}
</style>