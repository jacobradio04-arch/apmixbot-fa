// پلاگین تلگرام: ارسال پیام، عکس و دریافت به‌روزرسانی‌ها با Bot API خام (بدون وابستگی خارجی).
// توکن از متغیر محیطی TELEGRAM_BOT_TOKEN یا تنظیمات پلاگین (config.telegramToken) خوانده می‌شود.
// اگر grammY یا telegraf نصب باشد، تلاش می‌کنیم با import داینامیک لود کنیم؛ در نبود آن، fetch خام
// روی REST Bot API کار می‌کند که مسیر اصلی و بدون وابستگی است.
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-telegram'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const API_BASE = 'https://api.telegram.org'
const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

/** یک درخواست به Bot API؛ خطاها را با پیام فارسی و کد وضعیت برمی‌گرداند. */
async function callApi(token, method, body = {}, timeoutMs = 30_000) {
  let response
  try {
    response = await fetch(`${API_BASE}/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch (error) {
    throw new Error(`ارسال به تلگرام ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
  }
  const text = await response.text()
  let parsed = {}
  try { parsed = JSON.parse(text) } catch { parsed = {} }
  if (!response.ok || parsed.ok !== true) {
    const detail = parsed.description ?? `HTTP ${response.status}`
    throw new Error(`تلگرام درخواست را نپذیرفت (${method}): ${detail}`)
  }
  return parsed.result
}

export function apply(ctx, config = {}) {
  const tokenOf = () => str(config.telegramToken) ?? str(process.env.TELEGRAM_BOT_TOKEN)
  const needToken = () => {
    const token = tokenOf()
    if (token === undefined) throw new Error('توکن ربات تلگرام تنظیم نشده است. متغیر محیطی TELEGRAM_BOT_TOKEN یا تنظیم telegramToken پلاگین را مقدار بدهید.')
    return token
  }

  ctx.tools.register(defineTool({
    name: 'tg_send',
    description: 'ارسال پیام متنی به یک چت تلگرام با شناسه‌ی چت (مثلاً 123456789 یا @نام‌کانال). توکن از TELEGRAM_BOT_TOKEN می‌آید.',
    parameters: {
      chat_id: { type: 'string', required: true, description: 'شناسه‌ی چت مقصد' },
      text: { type: 'string', required: true, description: 'متن پیام (تا ۴۰۹۶ نویسه)' },
      reply_to_message_id: { type: 'integer', description: 'شناسه‌ی پیام برای پاسخ دادن به آن' },
    },
    output,
    async execute(args) {
      const result = await callApi(needToken(), 'sendMessage', {
        chat_id: args.chat_id,
        text: args.text,
        ...(typeof args.reply_to_message_id === 'number' ? { reply_to_message_id: args.reply_to_message_id } : {}),
      })
      return `پیام به تلگرام رسید (شناسه‌ی پیام: ${result?.message_id ?? 'نامعلوم'}).`
    },
  }))

  ctx.tools.register(defineTool({
    name: 'tg_send_photo',
    description: 'ارسال عکس به یک چت تلگرام؛ نشانی اینترنتی عمودی عکس یا مسیر/داده‌ی پایه‌عکس‌۶۴ محلی می‌پذیرد.',
    parameters: {
      chat_id: { type: 'string', required: true, description: 'شناسه‌ی چت مقصد' },
      photo: { type: 'string', required: true, description: 'نشانی اینترنتی عکس یا data:base64؛ اگر data: باشد با multipart ارسال می‌شود' },
      caption: { type: 'string', description: 'زیرنویس عکس (تا ۱۰۲۴ نویسه)' },
    },
    output,
    async execute(args) {
      const token = needToken()
      const photo = str(args.photo)
      let messageId
      if (photo.startsWith('data:')) {
        const comma = photo.indexOf(',')
        const meta = photo.slice(5, comma < 0 ? undefined : comma)
        const data = photo.slice(comma < 0 ? photo.length : comma + 1)
        const form = new FormData()
        form.append('chat_id', String(args.chat_id))
        if (str(args.caption)) form.append('caption', args.caption)
        form.append('photo', new Blob([Buffer.from(data, 'base64')], { type: meta.split(';')[0] || 'image/png' }), 'photo.png')
        const response = await fetch(`${API_BASE}/bot${token}/sendPhoto`, { method: 'POST', body: form, signal: AbortSignal.timeout(60_000) })
        const parsed = await response.json().catch(() => null)
        if (!response.ok || parsed.ok !== true) throw new Error(`تلگرام عکس را نپذیرفت: ${parsed.description ?? `HTTP ${response.status}`}`)
        messageId = parsed.result?.message_id
      } else {
        const result = await callApi(token, 'sendPhoto', {
          chat_id: args.chat_id,
          photo,
          ...(str(args.caption) ? { caption: args.caption } : {}),
        })
        messageId = result?.message_id
      }
      return `عکس به تلگرام رسید (شناسه‌ی پیام: ${messageId ?? 'نامعلوم'}).`
    },
  }))

  ctx.tools.register(defineTool({
    name: 'tg_get_updates',
    description: 'خواندن پیام‌ها و به‌روزرسانی‌های تازه‌ی ربات تلگرام (long polling کوتاه). برای شروع از آفستِ آخرین پاسخ استفاده کنید.',
    parameters: {
      offset: { type: 'integer', description: 'آفستِ به‌روزرسانی: شناسه‌ی آخرین به‌روزرسانی‌ی خوانده‌شده به‌علاوه‌ی یک' },
      limit: { type: 'integer', description: 'حداکثر تعداد به‌روزرسانی (۱ تا ۱۰۰، پیش‌فرض ۲۰)' },
    },
    output,
    async execute(args) {
      const result = await callApi(needToken(), 'getUpdates', {
        ...(typeof args.offset === 'number' ? { offset: args.offset } : {}),
        ...(typeof args.limit === 'number' ? { limit: Math.min(100, Math.max(1, Math.floor(args.limit))) } : { limit: 20 }),
        timeout: 25,
      }, 40_000)
      if (!Array.isArray(result) || result.length === 0) return 'به‌روزرسانی تازه‌ای نیست.'
      const lines = result.map(update => {
        const message = update.message ?? update.edited_message
        const who = message?.from ? `${message.from.first_name ?? ''} (@${message.from.username ?? message.from.id})` : 'ناشناس'
        const chat = message?.chat ? ` در چت ${message.chat.id}${message.chat.title ? ` (${message.chat.title})` : ''}` : ''
        return `- [${update.update_id}] ${who}${chat}: ${message?.text ?? message?.caption ?? '(بدون متن)'}`
      })
      return [`تعداد ${result.length} به‌روزرسانی:`, ...lines, `آفست بعدی: ${result[result.length - 1].update_id + 1}`].join('\n')
    },
  }))
}
