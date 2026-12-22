// پلاگین دیپ‌سیک: پرسش و تحلیل متن با https://api.deepseek.com/chat/completions از راه fetch.
// کلید از متغیر محیطی DEEPSEEK_API_KEY یا تنظیمات پلاگین (config.deepseekApiKey) خوانده می‌شود؛
// مدل با config.deepseekModel یا env قابل تنظیم است و پیش‌فرض deepseek-chat است.
import { defineTool } from '@apmixbot/dsh-tools'

export const name = 'connector-deepseek'
export const inject = ['tools']

export const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: String(value) }] }

const API_URL = 'https://api.deepseek.com/chat/completions'
const str = value => (typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined)

export async function askDeepSeek({ apiKey, model, system, user, temperature, maxTokens }) {
  let response
  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        messages: [...(system ? [{ role: 'system', content: system }] : []), { role: 'user', content: user }],
        ...(typeof temperature === 'number' ? { temperature } : {}),
        ...(typeof maxTokens === 'number' ? { max_tokens: Math.floor(maxTokens) } : {}),
      }),
      signal: AbortSignal.timeout(120_000),
    })
  } catch (error) {
    throw new Error(`فراخوانی دیپ‌سیک ناموفق بود: ${error?.cause?.message ?? error?.message ?? 'خطای شبکه'}`)
  }
  let body
  try { body = await response.json() } catch { body = null }
  if (!response.ok) throw new Error(`دیپ‌سیک درخواست را نپذیرفت: ${body?.error?.message ?? `HTTP ${response.status}`}`)
  if (!body) throw new Error(`پاسخ دیپ‌سیک JSON معتبر نبود (HTTP ${response.status}).`)
  const content = body?.choices?.[0]?.message?.content
  if (typeof content !== 'string' || content === '') throw new Error('دیپ‌سیک پاسخی برنگرداند.')
  return { content, usage: body?.usage }
}

export function apply(ctx, config = {}) {
  const keyOf = () => str(config.deepseekApiKey) ?? str(process.env.DEEPSEEK_API_KEY)
  const modelOf = () => str(config.deepseekModel) ?? str(process.env.DEEPSEEK_MODEL) ?? 'deepseek-chat'
  const needKey = () => {
    const key = keyOf()
    if (key === undefined) throw new Error('کلید دیپ‌سیک تنظیم نشده است. متغیر محیطی DEEPSEEK_API_KEY یا تنظیم deepseekApiKey پلاگین را مقدار بدهید.')
    return key
  }
  const describeUsage = usage => (usage ? ` (توکن‌ها: ورودی ${usage.prompt_tokens ?? 0}، خروجی ${usage.completion_tokens ?? 0})` : '')

  ctx.tools.register(defineTool({
    name: 'ds_ask',
    description: 'پرسیدن یک پرسش از مدل دیپ‌سیک (deepseek-chat) و گرفتن پاسخ متنی. برای پرسش‌های عمومی و تولید متن.',
    parameters: {
      question: { type: 'string', required: true, description: 'پرسش یا دستور برای دیپ‌سیک' },
      system: { type: 'string', description: 'پیام سیستم اختیاری برای تعیین نقش و سبک پاسخ' },
    },
    output,
    async execute(args) {
      const { content, usage } = await askDeepSeek({ apiKey: needKey(), model: modelOf(), system: str(args.system), user: String(args.question ?? '') })
      return `${content}${describeUsage(usage)}`
    },
  }))

  ctx.tools.register(defineTool({
    name: 'ds_analyze',
    description: 'تحلیل یک متن با دیپ‌سیک: خلاصه، نقاط قوت و ضعف، ریسک‌ها و جمع‌بندی. برای بررسی متن‌های بلند یا گزارش‌ها.',
    parameters: {
      text: { type: 'string', required: true, description: 'متنی که باید تحلیل شود' },
      focus: { type: 'string', description: 'محور تحلیل، مثل «ریسک‌های حقوقی» یا «کیفیت نگارش»' },
    },
    output,
    async execute(args) {
      const system = 'تو یک تحلیل‌گر دقیق و بی‌طرف هستی. پاسخ را به فارسی روان و ساختارمند بده: خلاصه، نکات کلیدی، نقاط قوت و ضعف، و جمع‌بندی. از حدس‌های بدون سند بپرهیز.'
      const user = str(args.focus)
        ? `محور تحلیل: ${args.focus}\n\nمتن زیر را تحلیل کن:\n\n${args.text}`
        : `متن زیر را تحلیل کن:\n\n${args.text}`
      const { content, usage } = await askDeepSeek({ apiKey: needKey(), model: modelOf(), system, user })
      return `${content}${describeUsage(usage)}`
    },
  }))
}
