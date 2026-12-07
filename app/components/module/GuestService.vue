<script setup lang="ts">
  const defaultGuest = () => ({
    first_name: '',
    last_name: '',
    phone: '',
    email: '',
  })
  
  const guestList = ref([defaultGuest()])
  const addGuest = (isDelete = false, index?: number) => {
    if (isDelete) {
      return guestList.value.splice(index ?? 1, 1)
    }
    return guestList.value.push(defaultGuest())
  }

</script>

<template>
  <FragmentCard class="mb-4">
    <div class="w-full flex flex-col gap-4">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div class="flex items-center gap-2">
          <UIcon name="material-symbols:contact-phone-outline" class="size-5 text-slate-400" />
          <h3 class="text-slate-800 font-bold text-base tracking-tight">Contact Details</h3>
        </div>
        <UiButton type="button" variant="theme" @clicked="addGuest()"><UIcon name="akar-icons:plus" class="size-4 mr-2" /> Add Guest</UiButton>
      </div>

      <table class="w-full">
        <tr v-for="(guest, i) in guestList" :key="i">
          <td class="px-2 py-4">
            <div class="block">
              <UiInput
                id="contact_first_name"
                v-model="guest.first_name"
                type="text"
                name="contact_first_name"
                placeholder="First Name"
                label="First Name"
                required
              />
            </div>
          </td>
          <td class="px-2 py-4">
            <div class="block">
              <UiInput
                id="contact_last_name"
                v-model="guest.last_name"
                type="text"
                name="contact_last_name"
                placeholder="Last Name"
                label="Last Name"
              />
            </div>
          </td>
          <td class="px-2 py-4">
            <div class="block">
              <UiInput id="phone" v-model="guest.phone" type="text" name="phone" placeholder="081234455"
                variant="withicon" icon="phone" label="Phone Number" required />
            </div>
          </td>
          <td class="px-2 py-4">
            <div class="block">
              <UiInput
                id="email"
                v-model="guest.email"
                type="email"
                name="email"
                placeholder="name@example.com"
                variant="withicon"
                icon="email"
                label="Email Address"
                required
              />
            </div>
          </td>
          <td class="px-2 py-4 text-center align-bottom">
            <button v-if="guestList.length > 1" class="text-red-500 font-bold w-7 h-7 cursor-pointer" @click="addGuest(true, i)"><UIcon name="ep:delete" class="size-6" /></button>
          </td>
        </tr>
      </table>
    </div>
  </FragmentCard>
</template>
