// What went wrong in this browser.
// Calls whose failures the interface swallows (polls, previews) still land here.
import { t } from './i18n.js'

const MAX = 30
// The same failure again within this window bumps a count instead of a new line.
const REPEAT_MS = 5 * 60 * 1000
const entries = []
// An API failure is noted where it happens; the menu or form that shows it must not add it again.
const noted = new WeakSet()
export const markNoted = (error) => {
  if (error !== null && typeof error === 'object') noted.add(error)
  return error
}

export function noteClientError(where, error) {
  if (error !== null && typeof error === 'object') {
    if (noted.has(error)) return
    noted.add(error)
  }
  const message = String(error?.message ?? error ?? 'error').slice(0, 300)
  const code = typeof error?.code === 'string' ? error.code : undefined
  const text = `${where}: ${message}`
  const now = Date.now()
  const last = entries.at(-1)
  if (last && last.text === text && now - last.time < REPEAT_MS) {
    last.time = now
    last.count = (last.count ?? 1) + 1
    return
  }
  entries.push({ time: now, level: 'error', text, ...(code ? { code } : {}) })
  if (entries.length > MAX) entries.splice(0, entries.length - MAX)
}

// A catch handler that keeps the failure without bothering the user.
export const quietly = where => error => noteClientError(where, error)

export const clearClientErrors = () => { entries.length = 0 }

export const clientErrors = () => entries.map(entry => (entry.count > 1 ? { ...entry, text: `${entry.text} (×${entry.count})` } : { ...entry }))

// Short words for the provider-neutral failure codes of the engine's LLM layer.
const FAILURES = {
  AUTH: 'کلید API رد شد',
  QUOTA: 'سهمیهٔ حساب تمام شده است',
  ACCOUNT_QUOTA: 'سهمیهٔ حساب تمام شده است',
  RATE_LIMIT: 'درخواست‌های بیش از حد به مدل',
  CONTEXT_WINDOW_EXCEEDED: 'گفتگو برای این مدل بیش از حد طولانی است',
  INVALID_REQUEST: 'سرویس مدل درخواست را رد کرد',
  SERVER: 'سرویس مدل خطا داد',
  TIMEOUT: 'پاسخ مدل بیش از حد طول کشید',
  TRANSPORT: 'سرویس مدل در دسترس نبود',
  SESSION: 'گفتگوی گروهی‌اش باز نشد',
  SESSION_RESET: 'Its group conversation could not open, so it starts a new one next time',
}

export function failureLabel(code, message) {
  if (FAILURES[code]) return t(FAILURES[code])
  return message || code || t('خطای ناشناخته')
}
