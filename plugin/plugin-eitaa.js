// پلاگین ایتا: ارسال پیام با API ایتا. دو پایگاه شناخته‌شده دارد:
//   eitaasy: https://eitaasy.com/api/v1/{token}/sendMessage (پست در کانال/چت ثبت‌شده)
//   messenger: https://messenger.eitaa.ir/eitaa/v1/{token}/sendMessage
// توکن از متغیر محیطی EITAA_TOKEN یا تنظیمات پلاگین (config.eitaaToken) خوانده می‌شود؛
// پایگاه با config.eitaaBase ('eitaasy' پیش‌فرض، یا 'messenger') انتخاب می‌شود.
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-eitaa'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const BASES = {
  eitaasy: 'https://eitaasy.com/api/v1',
  messenger: 'https://messenger.eitaa.ir/eitaa/v1',
}
const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

export function apply(ctx, config = {}) {
  const tokenOf = () => str(config.eitaaToken) ?? str(process.env.EITAA_TOKEN)
  const baseOf = () => BASES[str(config.eitaaBase)] ?? BASES.eitaasy
  const needToken = () => {
    const token = tokenOf()
    if (token === undefined) throw new Error('توکن ایتا تنظیم نشده است. متغیر محیطی EITAA_TOKEN یا تنظیم eitaaToken پلاگین را مقدار بدهید.')
    return token
  }

  ctx.tools.register(defineTool({
    name: 'eitaa_send',
    description: 'ارسال پیام متنی در پیام‌رسان ایتا به یک چت با شناسه‌ی چت (مثل آی‌دی کانال). توکن از EITAA_TOKEN می‌آید.',
    parameters: {
      chat_id: { type: 'string', required: true, description: 'شناسه‌ی چت یا کانال مقصد در ایتا' },
      text: { type: 'string', required: true, description: 'متن پیام' },
      title: { type: 'string', description: 'عنوان پیام (پشتیبانی‌شده در API ایتا)' },
    },
    output,
    async execute(args) {
      const url = `${baseOf()}/${needToken()}/sendMessage`
      let response
      try {
        response = await fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            chat_id: args.chat_id,
            text: args.text,
            ...(str(args.title) ? { title: args.title } : {}),
          }),
          signal: AbortSignal.timeout(30_000),
        })
      } catch (error) {
        throw new Error(`ارسال به ایتا ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
      }
      const body = await response.json().catch(() => null)
      if (!response.ok || body?.ok === false || (body?.status !== undefined && body.status !== 'success' && body?.ok === undefined)) {
        const detail = body?.description ?? body?.message ?? `HTTP ${response.status}`
        throw new Error(`ایتا درخواست را نپذیرفت: ${detail}`)
      }
      return 'پیام در ایتا فرستاده شد.'
    },
  }))
}
