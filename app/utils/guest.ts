import type { GuestData } from '@/types/booking'

export const emptyGuest = (): GuestData => ({
  firstName: '',
  lastName: '',
  estimatedArrivalTime: '14:00',
  specialRequest: '',
})

export const fitGuests = (guests: GuestData[], isDelete: boolean): GuestData[] => {
  const qty = isDelete ? guests.length - 1 : guests.length + 1
  return Array.from({ length: qty }, (_, i) => guests[i] ?? emptyGuest())
}
  

