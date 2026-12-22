# گزارش فارسی‌سازی — دور ۴ (ماژول‌های UI کلاینت)

## خلاصه

- فایل‌های هدف: ۵۲ فایل client.js زیر engine/ (همهٔ dsh-client-ui-*، dsh-client-locale، dsh-client-shortcuts، dsh-experimental-client-ui-agent-team)
- رشته‌های ترجمه‌شده در گذر ۱ (دیکشنری اصلی، رشته‌های Capitalized): **2335**
- رشته‌های ترجمه‌شده در گذر ۲ (lowercase، شمارنده‌ها، سرتیترهای ### و > ، مقادیر locale باقی‌مانده): **0**
- مجموع تقریبی: **2335** جایگزینی
- همهٔ فایل‌ها با `node --check` سالم‌اند؛ هیچ فایلی از بکاپ برنگشته است.
- بکاپ هر فایل با پسوند `.fa-bak` در همان پوشه ساخته شد (فقط برای فایل‌هایی که قبلاً بکاپ نداشتند).
- دیکشنری ترجمه در `/tmp/tr/p1.json` … `/tmp/tr/p10.json` ذخیره شده است.

## شمارش per فایل

| فایل | گذر ۱ | گذر ۲ |
|---|---|---|
| engine/dsh-client-locale/lib/client.js | 37 | 0 |
| engine/dsh-client-shortcuts/lib/client.js | 14 | 0 |
| engine/dsh-client-ui-agent-preset/lib/client.js | 49 | 0 |
| engine/dsh-client-ui-approval/lib/client.js | 6 | 0 |
| engine/dsh-client-ui-attachment/lib/client.js | 2 | 0 |
| engine/dsh-client-ui-chat/lib/client.js | 162 | 0 |
| engine/dsh-client-ui-commands/lib/client.js | 19 | 0 |
| engine/dsh-client-ui-conversation/lib/client.js | 331 | 0 |
| engine/dsh-client-ui-cordis/lib/client.js | 49 | 0 |
| engine/dsh-client-ui-deliverables/lib/client.js | 56 | 0 |
| engine/dsh-client-ui-directory-picker-browse/lib/client.js | 16 | 0 |
| engine/dsh-client-ui-directory-picker-native/lib/client.js | 1 | 0 |
| engine/dsh-client-ui-goal/lib/client.js | 13 | 0 |
| engine/dsh-client-ui-input-trigger/lib/client.js | 9 | 0 |
| engine/dsh-client-ui-jobs/lib/client.js | 20 | 0 |
| engine/dsh-client-ui-layout/lib/client.js | 2 | 0 |
| engine/dsh-client-ui-message-feedback/lib/client.js | 21 | 0 |
| engine/dsh-client-ui-model-selection/lib/client.js | 24 | 0 |
| engine/dsh-client-ui-open-in-app/lib/client.js | 27 | 0 |
| engine/dsh-client-ui-permission-presets/lib/client.js | 26 | 0 |
| engine/dsh-client-ui-plan/lib/client.js | 21 | 0 |
| engine/dsh-client-ui-plugin-manager/lib/client.js | 198 | 0 |
| engine/dsh-client-ui-plugin-market/lib/client.js | 76 | 0 |
| engine/dsh-client-ui-reference/lib/client.js | 9 | 0 |
| engine/dsh-client-ui-renderer/lib/client.js | 1 | 0 |
| engine/dsh-client-ui-schedule/lib/client.js | 174 | 0 |
| engine/dsh-client-ui-secret-mask/lib/client.js | 3 | 0 |
| engine/dsh-client-ui-session/lib/client.js | 2 | 0 |
| engine/dsh-client-ui-settings-agent-loop/lib/client.js | 12 | 0 |
| engine/dsh-client-ui-settings-general/lib/client.js | 40 | 0 |
| engine/dsh-client-ui-settings-models/lib/client.js | 126 | 0 |
| engine/dsh-client-ui-settings-plugin-inventory/lib/client.js | 35 | 0 |
| engine/dsh-client-ui-settings-plugins/lib/client.js | 6 | 0 |
| engine/dsh-client-ui-settings-shell/lib/client.js | 14 | 0 |
| engine/dsh-client-ui-settings-subagent/lib/client.js | 35 | 0 |
| engine/dsh-client-ui-settings/lib/client.js | 4 | 0 |
| engine/dsh-client-ui-shortcuts/lib/client.js | 52 | 0 |
| engine/dsh-client-ui-sidebar-browser/lib/client.js | 30 | 0 |
| engine/dsh-client-ui-sidebar-documentpreview/lib/client.js | 89 | 0 |
| engine/dsh-client-ui-sidebar-files/lib/client.js | 17 | 0 |
| engine/dsh-client-ui-sidebar-right/lib/client.js | 44 | 0 |
| engine/dsh-client-ui-sidebar-terminal/lib/client.js | 26 | 0 |
| engine/dsh-client-ui-sidebar/lib/client.js | 6 | 0 |
| engine/dsh-client-ui-skill/lib/client.js | 8 | 0 |
| engine/dsh-client-ui-subagent/lib/client.js | 21 | 0 |
| engine/dsh-client-ui-theme/lib/client.js | 57 | 0 |
| engine/dsh-client-ui-tool/lib/client.js | 9 | 0 |
| engine/dsh-client-ui-trajectory/lib/client.js | 166 | 0 |
| engine/dsh-client-ui-user-questions/lib/client.js | 31 | 0 |
| engine/dsh-client-ui-workflow-run/lib/client.js | 17 | 0 |
| engine/dsh-client-ui-workspace/lib/client.js | 96 | 0 |
| engine/dsh-experimental-client-ui-agent-team/lib/client.js | 26 | 0 |

## ۲۰ نمونهٔ قبل/بعد

| قبل | بعد |
|-----|-----|
| What should we build? | چه بسازیم؟ |
| New Session | جلسهٔ جدید |
| Plugins | افزونه‌ها |
| Automation tasks | وظایف خودکار |
| Workspaces | فضای‌کارها |
| Settings | تنظیمات |
| No sessions yet | هنوز جلسه‌ای نیست |
| Choose workspace | انتخاب فضای‌کاری |
| Choose a workspace to start | برای شروع یک فضای‌کاری انتخاب کنید |
| Standard mode | حالت استاندارد |
| Unable to create default workspace. Use Choose workspace to select a folder. | ساخت فضای‌کاری پیش‌فرض ممکن نشد. با «انتخاب فضای‌کاری» یک پوشه انتخاب کنید. |
| Archive session | بایگانی جلسه |
| Failed to load history: {message} ({code}) | بارگذاری تاریخچه ناموفق بود: {message} ({code}) |
| Sending images failed ({reason}); re-add them and try again | ارسال تصویرها ناموفق بود ({reason})؛ آن‌ها را دوباره اضافه و تلاش کنید |
| {count} scheduled tasks | {count} وظیفهٔ زمان‌بندی‌شده |
| {percent} of context used | {percent} از زمینه مصرف شده است |
| ### Compared with Standard mode | ### در مقایسه با حالت استاندارد |
| {days}d {hours}h {minutes}m {seconds}s | {days} روز {hours} ساعت {minutes} دقیقه {seconds} ثانیه |
| "ask.waiting": "waiting" | "ask.waiting": "در انتظار" |
| Compacted {items} history items (~{tokens} tokens) | {items} مورد تاریخچه فشرده شد (~{tokens} توکن) |

## مقایسه‌های اصلاح‌شده (الگوی `label === 'Name'`)

در گذر اول، ۳۴ خط که رشتهٔ ترجمه‌شده در مقایسه با دادهٔ خارجی/زمان‌اجرا به کار می‌رفت، از بکاپ به حالت انگلیسی بازگردانده شد. نمونه‌ها:

- `is("Date")` / `check(is("Date"))` در ۷ فایل (کد اعتبارسنجی شِما) — «Date» شناسهٔ نوع است.
- `event.key === "Dead" / "Home" / "End"` در dsh-client-shortcuts، ui-schedule، ui-shortcuts، ui-subagent — کلیدهای صفحه‌کلید.
- `dataTransfer.types.includes("Files")` در ui-attachment — مقدار DataTransfer مرورگر.
- `header.startsWith("Ralph worker reported …")` و `text.includes("Result cap reached.")` و `section.startsWith("Ancestors (nearest first):")` و `match[1] === "Created"` در ui-tool — متن خروجی ابزار که از موتور انگلیسی می‌آید.
- `"شیء"/"نقشه"/"تنظیم"/"بازه"/"حذف"` در کد vendor داخلی (ui-conversation، ui-sidebar-documentpreview) بازگردانده شد.
- در ui-tool، کلیدهای `TRACE_FIELDS` (مثل `Created`، `Best match`) عمداً انگلیسی ماندند چون کلیدِ نگاشتِ متن خروجی ابزار به کلید locale هستند.

## رشته‌هایی که عمداً انگلیسی ماندند

1. **کلیدواژه‌های alias دستورها** — `aliases: ["new session", "add workspace", "search sessions", "fork session", "archive session", "rename session", "open folder", "open in app", "open workspace locally", "new terminal", "new chat", "new browser tab", "right sidebar", "toggle left sidebar", "toggle right panel", "workspace files", "keyboard shortcuts", "filter archived sessions", …]` — مصرف‌کنندهٔ این مقادیر، ورودی تایپ‌شدهٔ کاربر است و ترجمه‌شان جست‌وجوی انگلیسی را می‌شکند. برچسب اصلی همان دستورها (t("...")) فارسی شده است.
2. **نام‌های ثبات/رجیستری داخلی** — رشته‌هایی مثل `ui-chat: dictionaries`، `shortcuts: keyboard`، `document-image: metadata`، `conversation.input: sessions service unavailable` و پیام‌های خطای invariant مثل `X start requires Y/Z`، `requires a retained Session scope`، پیام‌های sanitizer (`refusing to sanitize in place`، `volatile config …`). این‌ها فقط در کنسول توسعه‌دهنده دیده می‌شوند و برخی به‌عنوان شناسهٔ ثبت (register) به کار می‌روند.
3. **مقادیر enum/پروتکل** — `running`، `failed`، `success`، `neutral`، `idle`، `queued`، `dialog`، `menu`، `polite` (aria-live)، مقادیر `data-*`، `aria-haspopup`، `"dark"/"light"`، `"closed"/"open"`، `"dsh.sidebar-right.v1"` و مشابه — با دادهٔ موتور/مرورگر مقایسه می‌شوند.
4. **رشته‌های vendor کتابخانه‌ای** — DOMPurify/TrustedTypes (`TRUSTED_TYPES_POLICY …`، پیام‌های sanitize)، helperهای esbuild (`Invalid attempt to destructure …`)، CSS (`cubic-bezier`، selectorها، keyframes)، SVG (`rotate(...)`)، selectorهای `:scope > …`، `[data-…]`، `noopener noreferrer`، sandbox flags، `-----BEGIN PRIVATE KEY-----`، CSSOM (`grid-template-columns`، `font-face-*`).
5. **مقایسه‌های متن خروجی ابزار** — `text === "No results."` و `text === "No prior session matches found."` در ui-tool به انگلیسی برگردانده شد چون این متن‌ها از موتور می‌آیند (و «No prior event matches found.» داخل همین عبارت‌ها به‌صورت انگلیسی رها شد).
6. **محتویات کامنت‌های کد** به‌عنوان رشتهٔ نمایشی هدف نبود و دست نخورد (چند رشتهٔ داخل کامنت که در گذر ۱ جایگزین شده بود بی‌ضرر ماند).

## بازگردانی از بکاپ

هیچ فایلی به‌دلیل خطای `node --check` از بکاپ بازنگشته است. ۳۴ خطِ مقایسه‌ای که در بالا فهرست شد به‌صورت خط‌به‌خط از `.fa-bak` بازگردانده شد تا منطق مقایسه با دادهٔ خارجی حفظ شود.

## تأیید نهایی

- `node --check` روی هر ۵۲ فایل پس از هر دو گذر اجرا شد؛ همه سالم‌اند.
- اسکن نهایی برای یافتن مقایسه‌های نیمه‌ترجمه‌شده (`=== "فارسی"`، `startsWith("فارسی")`، `is("تاریخ")` و …) انجام شد: صفر مورد باقی‌مانده.
- تغییر کلیدها/شناسه‌ها/eventها/پراپ‌های فنی، build، npm و docker انجام نشده است.