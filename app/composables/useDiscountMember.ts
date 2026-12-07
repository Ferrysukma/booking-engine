export const useDiscountMember = () => {
  const discountMember = useState<any>('discountMember', () => null);
  const profile = useCookie<string | null>('profile')

  async function getData() {
    if (!profile.value) {
      discountMember.value = null;
      return
    }

    try {
      const res = await $fetch('/api/voucher/member', {
        method: "POST",
        body: {}
      })
      if (res.status.statusCode === '000') {
        discountMember.value = res.payload?.discountPercent ?? null
      }
    } catch (error) {
      console.log(error)
    }
  }

  return {discountMember, getData}
}