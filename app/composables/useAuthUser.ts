export interface UserProfile {
  name: string
  email?: string
  urlImage?: string
  phoneNumber?: string | number
}

export const useAuthUser = () => {
  const profile = useCookie<UserProfile | null>('profile')
  const isLogin = useState('isLogin', () => !!profile.value)

  watch(profile, (val) => {
    isLogin.value = !!val
  })

  async function logout() {
    profile.value = null
    const res = await $fetch<{ success: boolean }>('/api/auth/signout')
    if (res.success) {
      isLogin.value = false
      window.location.reload()
    }
  }

  return { profile, isLogin, logout }
}