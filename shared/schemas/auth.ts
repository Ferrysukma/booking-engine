import { z } from 'zod'

export const authSchema = z.object({
  emailOrTelp: z.string().trim().min(1, 'Email or Phone must be filled in'),
  password: z.string().min(1, 'Password must be filled in'),
})

export const registerSchema = z.object({
  phoneNumber: z.string().trim().min(1, 'Phone must be filled in'),
  email: z.string().trim().min(1, 'Email must be filled in'),
  fullName: z.string().trim().min(1, 'Name must be filled in'),
  password: z.string().min(6, 'Password minimum 6 character'),
  confirmPassword: z.string().min(6, 'Confirm Password must be filled in'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Konfirm password must be same with password",
    path: ["confirmPassword"],
  });

export type LoginForm = z.infer<typeof authSchema>
export type RegisterForm = z.infer<typeof registerSchema>