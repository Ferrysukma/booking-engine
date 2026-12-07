import type { ZodError } from 'zod'

export type FieldErrors<T> = Partial<Record<keyof T & string, string>>

// ubah daftar error Zod menjadi { namaField: 'pesan pertama' }
export function toFieldErrors<T>(error: ZodError): FieldErrors<T> {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '')
    if (key && !(key in out)) out[key] = issue.message
  }
  return out as FieldErrors<T>
}