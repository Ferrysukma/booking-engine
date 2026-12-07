import { appendFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

type Level = 'info' | 'warn' | 'error'

const LOG_DIR = process.env.LOG_DIR || join(process.cwd(), 'logs')
const pad = (n: number) => String(n).padStart(2, '0')

// tanggal mengikuti zona waktu proses (di Docker: TZ=Asia/Jakarta)
const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

let dirReady: Promise<unknown> | null = null

async function write(level: Level, msg: string, meta: Record<string, unknown> = {}) {
  const line = JSON.stringify({ time: new Date().toLocaleString('sv-SE'), level, msg, ...meta })

  // 1. console (stdout/stderr), dibaca docker compose logs
  if (level === 'info') console.log(line)
  else console.error(line)

  // 2. file harian; gagal menulis tidak boleh menjatuhkan aplikasi
  try {
    dirReady ??= mkdir(LOG_DIR, { recursive: true })
    await dirReady
    await appendFile(join(LOG_DIR, `app-${today()}.log`), line + '\n')
  } catch (e: any) {
    dirReady = null
    console.error(JSON.stringify({ level: 'error', msg: 'log file write failed', reason: e?.message }))
  }
}

export const logger = {
  info: (msg: string, meta?: Record<string, unknown>) => void write('info', msg, meta),
  warn: (msg: string, meta?: Record<string, unknown>) => void write('warn', msg, meta),
  error: (msg: string, meta?: Record<string, unknown>) => void write('error', msg, meta),
}