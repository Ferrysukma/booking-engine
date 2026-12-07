import { formatPrice } from '../../utils/formatPrice';
<script setup lang="ts">
  interface Props {
    services: any
    isPayment?: boolean
  }
  const props = defineProps<Props>()
  const openCart = ref(false)
  const { items, totalItem, removeCart, totalPrice, addToCart } = useCartService()
  const route = useRoute();
  const key = route.params.hotel;

  const closeDrawer = () => {
    openCart.value = false
  }

  const getService = (id: any) => {
    return props.services.flatMap((category: any) => category.data).find((item: any) => item.id === id)
  }

  const updateCart = (id: any, type: string) => {
    const data = getService(id)
    addToCart(data, type);
  }
</script>

<template>
  <div>
    <FragmentCard v-if="props.isPayment" class="mb-5">
      <div class="flex flex-col space-x-2 mb-6 w-full justify-center">
        <h4 class="text-slate-800 font-bold text-lg mb-3">Booking Details</h4>

        <div class="flex flex-col space-y-3">
          <div class="flex flex-col space-y-2 border-b border-slate-100 mb-2 pb-3">
            <table v-if="totalItem > 0" class="w-full">
              <tbody>
                <tr v-for="item in items" :key="item.id">
                  <th class="py-1 text-slate-600 font-medium text-sm text-start w-[45%]">{{ item.name }}</th>
                  <th class="py-1 text-center w-[25%]">
                    <div class="inline-flex items-center gap-1.5">
                      <button type="button"
                        class="w-6 h-6 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 active:scale-90 transition-all inline-flex items-center justify-center font-bold text-sm cursor-pointer" @click="updateCart(item.id, 'minus')">−</button>
                      <span class="text-sm font-bold text-slate-800 w-4 text-center">{{ item.quantity }}</span>
                      <button type="button"
                        class="w-6 h-6 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 active:scale-90 transition-all inline-flex items-center justify-center font-bold text-sm cursor-pointer" @click="updateCart(item.id, 'add')">+</button>
                    </div>
                  </th>
                  <th class="py-1 font-semibold text-sm text-slate-900 text-end w-[25%] font-mono">
                    IDR {{ formatPrice(item.price) }}
                  </th>
                  <th class="w-[5%] text-end">
                    <button type="button" class="text-slate-400 hover:text-red-500 rounded p-1 cursor-pointer transition-colors" @click="removeCart(item.id)">
                      <UIcon name="material-symbols:delete-outline" class="size-5" />
                    </button>
                  </th>
                </tr>
              </tbody>
            </table>
            <NuxtImg v-else src="/images/empty-search.png" alt="Empty" class="mx-auto h-30" />
          </div>
        </div>

        <!-- Promo / Voucher -->
        <div v-if="props.isPayment" class="flex flex-col space-y-2 border-t border-slate-100 pt-3">
          <div class="w-full border border-dashed border-emerald-300 py-2.5 px-4 bg-emerald-50/60 rounded-xl text-slate-800 flex justify-between items-center cursor-pointer hover:bg-emerald-50 hover:border-emerald-400 active:scale-[0.99] transition-all">
            <div class="flex items-center gap-2">
              <UIcon name="energy-icons:coupon-48" class="size-5 text-emerald-600" />
              <span :class="['text-xs font-semibold','text-slate-600']">
                Apply Promo Code
              </span>
            </div>
            <span class="text-2xs text-emerald-600 font-bold uppercase tracking-wider">
              Select
            </span>
          </div>
        </div>

        <hr class="border-t border-slate-100 my-3" />

        <!-- Ringkasan Harga -->
        <div class="flex flex-col space-y-1.5 py-1">
          <table class="w-full">
            <tbody>
              <tr>
                <th class="py-1 text-emerald-600 font-medium text-sm text-start w-[65%]">Discount Voucher</th>
                <th class="py-1 text-emerald-600 font-bold text-sm text-end w-[35%] font-mono">
                  - IDR 0
                </th>
              </tr>
              <tr>
                <th class="py-1 text-emerald-600 font-medium text-sm text-start w-[65%]">Discount Member</th>
                <th class="py-1 text-emerald-600 font-bold text-sm text-end w-[35%] font-mono">
                  - IDR 0
                </th>
              </tr>
              <tr>
                <th class="py-1 text-slate-600 font-medium text-sm text-start w-[65%]">Total</th>
                <th class="py-1 text-slate-800 font-bold text-sm text-end w-[35%] font-mono">
                  IDR 500.000
                </th>
              </tr>
              <tr v-if="props.isPayment" class="border-t border-slate-100">
                <th class="pt-2 text-slate-900 font-bold text-sm text-start w-[65%]">Total Payment</th>
                <th class="pt-2 text-slate-900 font-bold text-base text-end w-[35%] font-mono">
                  IDR 500.000
                </th>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Bagian Pembayaran di Checkout -->
        <div v-if="props.isPayment">
          <div class="flex flex-col space-y-2 mt-4 mb-4">
            <h5 class="font-bold text-xs uppercase tracking-wider text-slate-400">Payment Method</h5>
            <div class="w-full flex flex-row border border-slate-200 hover:border-slate-300 items-center justify-between p-3 rounded-xl bg-slate-50/60 transition-colors cursor-pointer">
              <div class="flex items-center gap-2">
                <UIcon name="material-symbols:credit-card-outline" class="size-5 text-slate-400" />
                <p class="text-slate-700 text-xs font-semibold">Select Payment Method</p>
              </div>
              <UiButton variant="custom" class-name="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
                Select
              </UiButton>
            </div>

            <div class="mt-3">
              <UiCheckBox id="terms" name="terms" required>
                By booking, you have agreed to our <a :href="'#'" target="blank" class="text-emerald-400 hover:underline font-semibold">Terms &amp;
                  Conditions</a>
              </UiCheckBox>
            </div>
          </div>

          <UiButton class="w-full mt-3 active:scale-[0.98] transition-transform font-bold" variant="theme">
            Pay Now
          </UiButton>

          <NuxtLink :to="`/${key}/service`">
            <UiButton class="w-full mt-2.5" variant="outline">Change Order</UiButton>
          </NuxtLink>
        </div>
      </div>
    </FragmentCard>

    <div v-else>
      <button v-if="!openCart && totalItem > 0"
        class="fixed bottom-6 right-6 h-13 w-13 flex justify-center items-center text-white rounded-full shadow-xl hover:opacity-95 focus:outline-none z-100 transition-all duration-300 bg_theme active:scale-105 cursor-pointer animate-bounce"
        type="button" aria-label="View Cart" @click="openCart = true">
        <UIcon name="material-symbols:shopping-cart-rounded" class="size-6" />
        <span class="sr-only">Cart</span>
        <div class="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-1.5 -inset-e-1 shadow-sm animate-bounce">
          {{ totalItem }}
        </div>
      </button>

      <!-- Drawer Cart Mobile -->
      <FragmentDrawer v-model="openCart" title="Booking Details">
        <div class="flex flex-col space-y-3">
          <div class="flex flex-col space-y-2 border-b border-slate-100 mb-2 pb-3">
            <table v-if="totalItem > 0" class="w-full">
              <tbody>
                <tr v-for="item in items" :key="item.id">
                  <th class="py-1 text-slate-600 font-medium text-sm text-start w-[45%]">{{ item.name }}</th>
                  <th class="py-1 text-center w-[25%]">
                    <div class="inline-flex items-center gap-1.5">
                      <button type="button"
                        class="w-6 h-6 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 active:scale-90 transition-all inline-flex items-center justify-center font-bold text-sm cursor-pointer" @click="updateCart(item.id, 'minus')">−</button>
                      <span class="text-sm font-bold text-slate-800 w-4 text-center">{{ item.quantity }}</span>
                      <button type="button"
                        class="w-6 h-6 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 active:scale-90 transition-all inline-flex items-center justify-center font-bold text-sm cursor-pointer" @click="updateCart(item.id, 'add')">+</button>
                    </div>
                  </th>
                  <th class="py-1 font-semibold text-sm text-slate-900 text-end w-[25%] font-mono">
                    IDR {{ formatPrice(item.price) }}
                  </th>
                  <th class="w-[5%] text-end">
                    <button type="button" class="text-slate-400 hover:text-red-500 rounded p-1 cursor-pointer transition-colors" @click="removeCart(item.id)">
                      <UIcon name="material-symbols:delete-outline" class="size-5" />
                    </button>
                  </th>
                </tr>
              </tbody>
            </table>
            <NuxtImg v-else src="/images/empty-search.png" alt="Empty" class="mx-auto h-30" />
          </div>
        </div>
        <template #footer>
          <div class="flex justify-between mb-2">
            <p class="text-slate-600 font-bold text-sm text-start">Total</p>
            <p class="text-slate-900 font-bold text-sm text-end font-mono">IDR {{ formatPrice(totalPrice) }}</p>
          </div>
          <NuxtLink v-if="totalItem > 0" :to="`/${key}/service/checkout`">
            <UiButton class="w-full mt-3 active:scale-95 transition-transform" variant="theme">
              Complete Booking
            </UiButton>
          </NuxtLink>
          <UiButton v-else class="w-full mt-3 active:scale-95 transition-transform" variant="theme" @clicked="closeDrawer()">
            Close
          </UiButton>
        </template>
      </FragmentDrawer>
    </div>
  </div>
</template>