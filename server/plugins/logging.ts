import { readdir, unlink } from 'node:fs/promises'
import { join } from 'node:path'

const LOG_DIR = process.env.LOG_DIR || join(process.cwd(), 'logs')
const KEEP_DAYS = Number(process.env.LOG_RETENTION_DAYS) || 14

async function cleanOldLogs() {
  try {
    const limit = Date.now() - KEEP_DAYS * 86_400_000
    for (const name of await readdir(LOG_DIR)) {
      const m = name.match(/^app-(\d{4}-\d{2}-\d{2})\.log$/)
      if (m && new Date(`${m[1]}T00:00:00`).getTime() < limit) await unlink(join(LOG_DIR, name))
    }
  } catch { /* folder belum ada */ }
}

export default defineNitroPlugin((nitroApp) => {
  cleanOldLogs()
  setInterval(cleanOldLogs, 6 * 60 * 60 * 1000).unref()

  nitroApp.hooks.hook('request', (event) => {
    event.context._start = Date.now()
  })

  nitroApp.hooks.hook('error', (error: any, { event }) => {
    const status = error?.statusCode ?? 500
    logger.error('unhandled', {
      path: event ? getRequestURL(event).pathname : undefined,
      status,
      message: error?.message,
      stack: status >= 500 ? error?.stack : undefined,
    })
  })
})