// پلاگین دیسکورد: ارسال پیام با Webhook — ساده‌ترین راه بدون توکن ربات و بدون وابستگی.
// نشانی وب‌هوک از متغیر محیطی DISCORD_WEBHOOK_URL یا تنظیمات پلاگین (config.discordWebhookUrl) خوانده می‌شود.
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-discord'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

export function apply(ctx, config = {}) {
  const webhookOf = () => str(config.discordWebhookUrl) ?? str(process.env.DISCORD_WEBHOOK_URL)
  const needWebhook = () => {
    const webhook = webhookOf()
    if (webhook === undefined) throw new Error('وب‌هوک دیسکورد تنظیم نشده است. متغیر محیطی DISCORD_WEBHOOK_URL یا تنظیم discordWebhookUrl پلاگین را مقدار بدهید.')
    return webhook
  }

  ctx.tools.register(defineTool({
    name: 'discord_send',
    description: 'ارسال پیام متنی به کانال دیسکورد از راه وب‌هوک. نام فرستنده و نشانی عکس فرستنده اختیاری است.',
    parameters: {
      content: { type: 'string', required: true, description: 'متن پیام (تا ۲۰۰۰ نویسه)' },
      username: { type: 'string', description: 'نامی که فرستنده با آن دیده می‌شود (اختیاری)' },
      avatar_url: { type: 'string', description: 'نشانی عکس فرستنده (اختیاری)' },
    },
    output,
    async execute(args) {
      if (args.content.length > 2000) throw new Error(`متن پیام ${args.content.length} نویسه است؛ دیسکورد بیشتر از ۲۰۰۰ نویسه را نمی‌پذیرد.`)
      let response
      try {
        response = await fetch(needWebhook(), {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            content: args.content,
            ...(str(args.username) ? { username: args.username } : {}),
            ...(str(args.avatar_url) ? { avatar_url: args.avatar_url } : {}),
          }),
          signal: AbortSignal.timeout(30_000),
        })
      } catch (error) {
        throw new Error(`ارسال به دیسکورد ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
      }
      if (!response.ok) throw new Error(`دیسکورد درخواست را نپذیرفت: HTTP ${response.status}`)
      return 'پیام در دیسکورد فرستاده شد.'
    },
  }))
}
