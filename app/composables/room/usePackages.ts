import type { ApiResponse } from '@/types/api'

export interface PackageItem {
  id: number
  packageName: string
}

export const usePackages = () => {
  const { slug } = useHotel()

  const { data: packages, status } = useAsyncData(
    `packages-${slug.value}`,
    () => $fetch<ApiResponse<PackageItem[]>>('/api/paket'),
    {
      server: false,
      lazy: true,
      default: () => [] as PackageItem[],
      transform: (res) => res?.payload ?? [],
    },
  )

  const loading = computed(() => status.value === 'idle' || status.value === 'pending')

  return { packages, loading }
}