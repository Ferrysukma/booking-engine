import { z } from 'zod'

const required = (message: string) => z.string().trim().min(1, message)

export const checkoutSchema = z.object({
  // satu entri per kamar, dan setiap tamu wajib punya nama depan
  bookingDetail: z.array(
    z.object({
      guestData: z.array(z.object({ firstName: required('First name is required') })),
    }),
  ),

  contact: z.object({
    firstName: required('First name is required'),
    phone: required('Phone number is required').refine(
      (v) => /^\d{8,13}$/.test(v.replace(/[\s-]/g, '')),
      'Phone number is not valid',
    ),
    email: required('Email is required').email('Email is not valid'),
  }),

  methodPayment: required('Please select a payment method'),
  agree: z.boolean().refine((v) => v, 'Please agree to the Terms & Conditions'),
})