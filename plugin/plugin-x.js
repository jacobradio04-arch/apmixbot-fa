// پلاگین ایکس (توییتر): خواندن جست‌وجو با OAuth 2.0 Bearer و پست با توکن کاربر از متغیرهای محیطی.
//   X_BEARER_TOKEN   — توکن Bearer فقط‌خواندنی برای جست‌وجو
//   X_USER_TOKEN     — توکن کاربر (User Context OAuth 2.0) برای پست کردن؛ اگر این تنظیم نباشد،
//                      پست با OAuth 1.0a از X_API_KEY/X_API_SECRET/X_ACCESS_TOKEN/X_ACCESS_SECRET انجام می‌شود.
// تنظیمات معادل در پلاگین: config.xBearerToken، config.xUserToken، ...
import { createHmac, randomUUID } from 'node:crypto'
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-x'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const API_BASE = 'https://api.x.com/2'
const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

/** امضای OAuth 1.0a برای درخواست‌های پست. */
function oauth1Header(creds, url, method) {
  const params = {
    oauth_consumer_key: creds.apiKey,
    oauth_nonce: randomUUID().replace(/-/g, ''),
    oauth_signature_method: 'HMAC-SHA256',
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_token: creds.accessToken,
    oauth_version: '1.0',
  }
  const encoded = Object.entries(params)
    .map(([key, value]) => [encodeURIComponent(key), encodeURIComponent(value)])
    .sort(([a], [b]) => a.localeCompare(b))
  const baseUrl = url.split('?')[0]
  const parameterString = encoded.map(([key, value]) => `${key}=${value}`).join('&')
  const signatureBase = [method.toUpperCase(), baseUrl, parameterString].map(part => encodeURIComponent(part)).join('&')
  const signingKey = `${encodeURIComponent(creds.apiSecret)}&${encodeURIComponent(creds.accessSecret)}`
  const signature = createHmac('sha256', signingKey).update(signatureBase).digest('base64')
  const header = { ...params, oauth_signature: signature }
  return 'OAuth ' + Object.entries(header)
    .map(([key, value]) => `${encodeURIComponent(key)}="${encodeURIComponent(value)}"`)
    .sort()
    .join(', ')
}

async function xFetch(url, options = {}) {
  let response
  try {
    response = await fetch(url, options)
  } catch (error) {
    throw new Error(`درخواست به ایکس ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
  }
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    const detail = body?.title ?? body?.detail ?? body?.errors?.[0]?.message ?? `HTTP ${response.status}`
    throw new Error(`ایکس درخواست را نپذیرفت: ${detail}`)
  }
  return body
}

export function apply(ctx, config = {}) {
  const env = name => str(config[name]) ?? str(process.env[name])
  const bearerOf = () => env('X_BEARER_TOKEN')
  const postTokenOf = () => env('X_USER_TOKEN')
  const oauth1Creds = () => {
    const creds = { apiKey: env('X_API_KEY'), apiSecret: env('X_API_SECRET'), accessToken: env('X_ACCESS_TOKEN'), accessSecret: env('X_ACCESS_SECRET') }
    return Object.values(creds).every(str) ? creds : undefined
  }
  const needBearer = () => {
    const token = bearerOf()
    if (token === undefined) throw new Error('توکن خواندن ایکس تنظیم نشده است. متغیر محیطی X_BEARER_TOKEN را مقدار بدهید.')
    return token
  }
  const needPostAuth = () => {
    const userToken = postTokenOf()
    if (userToken !== undefined) return { header: { authorization: `Bearer ${userToken}` } }
    const creds = oauth1Creds()
    if (creds !== undefined) return { oauth1: creds }
    throw new Error('احراز پست در ایکس تنظیم نشده است. متغیر محیطی X_USER_TOKEN یا چهار متغیر X_API_KEY، X_API_SECRET، X_ACCESS_TOKEN و X_ACCESS_SECRET را مقدار بدهید.')
  }

  ctx.tools.register(defineTool({
    name: 'x_post',
    description: 'انتشار یک پست تازه (توییت) در ایکس به نام حساب تنظیم‌شده. احراز با X_USER_TOKEN یا کلیدهای OAuth 1.0a انجام می‌شود.',
    parameters: {
      text: { type: 'string', required: true, description: 'متن پست (تا ۲۸۰ نویسه)' },
    },
    output,
    async execute(args) {
      if (args.text.length > 280) throw new Error(`متن پست ${args.text.length} نویسه است؛ بیش از حد ۲۸۰ نویسه‌ی ایکس.`)
      const auth = needPostAuth()
      const url = `${API_BASE}/tweets`
      const headers = { 'content-type': 'application/json', ...(auth.header ?? { authorization: oauth1Header(auth.oauth1, url, 'POST') }) }
      const body = await xFetch(url, { method: 'POST', headers, body: JSON.stringify({ text: args.text }) })
      return `پست در ایکس منتشر شد (شناسه: ${body?.data?.id ?? 'نامعلوم'}).`
    },
  }))

  ctx.tools.register(defineTool({
    name: 'x_search',
    description: 'جست‌وجوی پست‌های تازه در ایکس با یک پرس‌وجو. احراز با X_BEARER_TOKEN انجام می‌شود.',
    parameters: {
      query: { type: 'string', required: true, description: 'پرس‌وجوی جست‌وجو (قواعد ایکس: کلمات کلیدی، from:، since: و مانند آن)' },
      max_results: { type: 'integer', description: 'حداکثر نتایج (۱۰ تا ۱۰۰، پیش‌فرض ۲۰)' },
    },
    output,
    async execute(args) {
      const params = new URLSearchParams({
        query: args.query,
        max_results: String(typeof args.max_results === 'number' ? Math.min(100, Math.max(10, Math.floor(args.max_results))) : 20),
        'tweet.fields': 'created_at,public_metrics,author_id',
      })
      const body = await xFetch(`${API_BASE}/tweets/search/recent?${params}`, { headers: { authorization: `Bearer ${needBearer()}` } })
      const posts = Array.isArray(body?.data) ? body.data : []
      if (posts.length === 0) return 'نتیجه‌ای پیدا نشد.'
      const lines = posts.map(post => {
        const metrics = post.public_metrics ?? {}
        return `- [${post.id}] (${new Date(post.created_at).toLocaleDateString('fa-IR')}) ${post.text.replace(/\s+/g, ' ').slice(0, 200)} — لایک ${metrics.like_count ?? 0}، بازنشر ${metrics.retweet_count ?? 0}`
      })
      return [`تعداد ${posts.length} پست:`, ...lines].join('\n')
    },
  }))
}
