// پلاگین بله: ارسال پیام با API بله (https://tapi.bale.ai/bot{token}/...) که همان‌ساختار Bot API تلگرام است.
// توکن از متغیر محیطی BALE_BOT_TOKEN یا تنظیمات پلاگین (config.baleToken) خوانده می‌شود.
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-bale'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const API_BASE = 'https://tapi.bale.ai'
const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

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
    throw new Error(`ارسال به بله ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
  }
  const text = await response.text()
  let parsed = {}
  try { parsed = JSON.parse(text) } catch { parsed = {} }
  if (!response.ok || parsed.ok !== true) {
    const detail = parsed.description ?? `HTTP ${response.status}`
    throw new Error(`بله درخواست را نپذیرفت (${method}): ${detail}`)
  }
  return parsed.result
}

export function apply(ctx, config = {}) {
  const tokenOf = () => str(config.baleToken) ?? str(process.env.BALE_BOT_TOKEN)
  const needToken = () => {
    const token = tokenOf()
    if (token === undefined) throw new Error('توکن ربات بله تنظیم نشده است. متغیر محیطی BALE_BOT_TOKEN یا تنظیم baleToken پلاگین را مقدار بدهید.')
    return token
  }

  ctx.tools.register(defineTool({
    name: 'bale_send',
    description: 'ارسال پیام متنی در پیام‌رسان بله به یک چت با شناسه‌ی عددی چت. توکن ربات از BALE_BOT_TOKEN می‌آید.',
    parameters: {
      chat_id: { type: 'string', required: true, description: 'شناسه‌ی چت مقصد در بله' },
      text: { type: 'string', required: true, description: 'متن پیام' },
      reply_to_message_id: { type: 'integer', description: 'شناسه‌ی پیام برای پاسخ دادن به آن' },
    },
    output,
    async execute(args) {
      const result = await callApi(needToken(), 'sendMessage', {
        chat_id: args.chat_id,
        text: args.text,
        ...(typeof args.reply_to_message_id === 'number' ? { reply_to_message_id: args.reply_to_message_id } : {}),
      })
      return `پیام در بله فرستاده شد (شناسه‌ی پیام: ${result?.message_id ?? 'نامعلوم'}).`
    },
  }))
}
