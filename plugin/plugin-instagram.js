// پلاگین اینستاگرام: انتشار و آمار با Graph API متا.
//   IG_ACCESS_TOKEN — توکن دسترسی Graph API
//   IG_USER_ID      — شناسه‌ی حساب کاری اینستاگرام
// انتشار محتوا در اینستاگرام دو مرحله دارد: ساخت «کانتینر» رسانه، سپس انتشار آن.
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-instagram'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const API_BASE = 'https://graph.facebook.com/v21.0'
const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

export function apply(ctx, config = {}) {
  const tokenOf = () => str(config.igAccessToken) ?? str(process.env.IG_ACCESS_TOKEN)
  const userOf = () => str(config.igUserId) ?? str(process.env.IG_USER_ID)
  const need = () => {
    const token = tokenOf()
    const user = userOf()
    if (token === undefined || user === undefined) {
      throw new Error('حساب اینستاگرام تنظیم نشده است. متغیرهای محیطی IG_ACCESS_TOKEN و IG_USER_ID را مقدار بدهید.')
    }
    return { token, user }
  }
  const graphGet = async (path, params) => {
    const { token, user } = need()
    const search = new URLSearchParams({ ...params, access_token: token })
    let response
    try {
      response = await fetch(`${API_BASE}/${user}/${path}?${search}`, { signal: AbortSignal.timeout(60_000) })
    } catch (error) {
      throw new Error(`درخواست به اینستاگرام ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
    }
    const body = await response.json().catch(() => null)
    if (!response.ok || body?.error !== undefined) {
      const detail = body?.error?.message ?? `HTTP ${response.status}`
      throw new Error(`اینستاگرام درخواست را نپذیرفت: ${detail}`)
    }
    return body
  }

  ctx.tools.register(defineTool({
    name: 'ig_publish',
    description: 'انتشار یک عکس در اینستاگرام. دو مرحله دارد: ساخت کانتینر رسانه از نشانی عکس عمومی و انتشار آن. نشانی عکس باید از اینترنت در دسترس باشد.',
    parameters: {
      image_url: { type: 'string', required: true, description: 'نشانی اینترنتی عمومیِ عکس (JPEG، حداکثر ۸ مگابایت)' },
      caption: { type: 'string', description: 'زیرنویس پست' },
    },
    output,
    async execute(args) {
      const container = await graphGet('media', {
        image_url: args.image_url,
        ...(str(args.caption) ? { caption: args.caption } : {}),
      })
      const creationId = container?.id
      if (creationId === undefined) throw new Error('اینستاگرام کانتینر رسانه نساخت؛ نشانی عکس یا توکن را بررسی کنید.')
      // چند لحظه صبر تا پردازش کانتینر به پایان برسد.
      for (let attempt = 0; attempt < 10; attempt += 1) {
        const status = await graphGet(creationId, { fields: 'status_code' })
        if (status?.status_code === 'FINISHED') break
        if (status?.status_code === 'ERROR') throw new Error('پردازش عکس در اینستاگرام خطا داد؛ عکس را بررسی کنید.')
        await new Promise(resolve => setTimeout(resolve, 3000))
      }
      const published = await graphGet('media_publish', { creation_id: creationId })
      return `پست در اینستاگرام منتشر شد (شناسه: ${published?.id ?? 'نامعلوم'}).`
    },
  }))

  ctx.tools.register(defineTool({
    name: 'ig_insights',
    description: 'خواندن آمار حساب اینستاگرام: دنبال‌کننده‌ها، بازدیدها و بازه‌ی حساب.',
    parameters: {},
    output,
    async execute(args) {
      const profile = await graphGet('', { fields: 'followers_count,media_count,username' })
      let insightsLine = 'آمار بازه‌ی حساب در دسترس نبود.'
      try {
        const insights = await graphGet('insights', {
          metric: 'views,accounts_engaged',
          period: 'day',
        })
        const rows = Array.isArray(insights?.data)
          ? insights.data.map(item => `${item.name}: ${item?.values?.[0]?.value ?? '?'}`)
          : []
        if (rows.length > 0) insightsLine = `آمار ۲۴ ساعت گذشته: ${rows.join('، ')}`
      } catch { /* برخی حساب‌ها اجازه‌ی insights ندارند؛ خطا را بی‌سر و صدا می‌گذاریم */ }
      return [
        `حساب @${profile?.username ?? 'نامعلوم'}`,
        `دنبال‌کننده‌ها: ${profile?.followers_count ?? '?'}`,
        `تعداد پست‌ها: ${profile?.media_count ?? '?'}`,
        insightsLine,
      ].join('\n')
    },
  }))
}
