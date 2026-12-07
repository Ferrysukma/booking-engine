<script setup lang="ts">
import type { CartLine, CartLineGroup } from '@/types/checkout'

/** Daftar item cart per kamar. `editable` menampilkan tombol +/− dan hapus. */
defineProps<{ groups: CartLineGroup[]; editable?: boolean }>()

const { updateQuantity, removeFromCart } = useCart()
const stockError = ref('')

function changeQty(group: CartLineGroup, line: CartLine, delta: number) {
  const res = updateQuantity(line.id, line.quantity + delta, group.stock ?? 0)
  stockError.value = res.success ? '' : (res.message ?? '')
}
</script>

<template>
  <div>
    <div v-for="group in groups" :key="group.roomId" class="mb-3">
      <h4 class="mb-1.5 text-sm font-bold text-slate-800">{{ group.name }}</h4>

      <table class="w-full">
        <tbody>
          <tr v-for="line in group.detail" :key="line.id" class="border-b border-slate-50 last:border-b-0">
            <td class="w-[45%] py-1.5 text-start text-xs font-medium text-slate-600">{{ line.paket }}</td>

            <td class="w-[25%] py-1.5 text-center">
              <UiQtyStepper
                v-if="editable"
                :value="line.quantity"
                @decrease="changeQty(group, line, -1)"
                @increase="changeQty(group, line, 1)"
              />
              <span v-else class="text-xs font-semibold text-slate-500">× {{ line.quantity }}</span>
            </td>

            <td class="w-[25%] py-1.5 text-end font-mono text-xs font-semibold text-slate-800">
              IDR {{ formatPrice(line.total) }}
            </td>

            <td v-if="editable" class="w-[5%] text-end">
              <button
                type="button"
                title="Remove item"
                class="inline-flex cursor-pointer items-center justify-center rounded-md p-1 text-slate-400 transition-all hover:bg-red-50 hover:text-red-500 active:scale-90"
                @click="removeFromCart(line.id)"
              >
                <UIcon name="material-symbols:delete-outline" class="size-4" />
              </button>
            </td>
          </tr>

          <tr>
            <td colspan="2" class="py-1.5 text-start text-xs font-medium text-slate-500">Subtotal</td>
            <td class="py-1.5 text-end font-mono text-xs font-bold text-slate-800">
              IDR {{ formatPrice(group.subtotal) }}
            </td>
            <td v-if="editable" />
          </tr>
        </tbody>
      </table>
    </div>

    <p v-if="stockError" class="text-xs font-medium text-red-600">{{ stockError }}</p>
  </div>
</template>
