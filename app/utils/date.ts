const TIME_ZONE = 'Asia/Jakarta'

/** Hari ini (YYYY-MM-DD) di WIB */
export const todayString = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: TIME_ZONE }).format(new Date())

export const plusDays = (date: string, days: number) => {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** 'dd/mm/yyyy' (format di URL) -> 'yyyy-mm-dd'. undefined jika tidak valid. */
export const parseSlashDate = (value: unknown): string | undefined => {
  const raw = Array.isArray(value) ? value[0] : value
  const m = typeof raw === 'string' ? /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(raw) : null
  if (!m) return undefined
  const iso = `${m[3]}-${m[2]}-${m[1]}`
  try {
    return plusDays(iso, 0) === iso ? iso : undefined // tolak tanggal seperti 31/02
  } catch {
    return undefined
  }
}