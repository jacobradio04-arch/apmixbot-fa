# گزارش فارسی‌سازی — دور ۵ (فایل‌های locale/en.json)

تاریخ: ۱۳۹۷/۱۰/۲ (۲۰۲۶-۱۲-۲۳) · محدوده: همهٔ فایل‌های `locale/en.json` زیر `engine/` و `plugin/`

## خلاصه

- **۱۹۱ فایل** پردازش شد؛ **۱۹۱ فایل** تغییر کرد و **۲۰۸ مقدار** فارسی شد (کلیدها و ساختار JSON دست‌نخورده).
- همهٔ مقادیر فارسی‌شده‌اند؛ فقط لاتینِ درون برچسب‌ها (نام‌های خاص: API، MCP، Git، Ralph، cordis، LLM، Node، PTC، typert، HMR، JSONL، SQLite، HTTP، Pi AI) عمداً حفظ شد.
- پس از هر فایل با `json.load` اعتبارسنجی شد: **۰ فایل خراب، ۰ بازگردانی از بکاپ** (بکاپ‌ها با پسوند `.fa-bak` کنار هر فایل مانده‌اند).
- تغییر کلیدها، build، npm و docker انجام نشده است.

## شمارش per فایل

- ۱۷۶ فایل فقط `meta.title` داشتند (۱ مقدار هرکدام).
- ۱۵ فایل `meta.title` + `meta.description` (۲ یا ۳ مقدار).
- ۵ فایل در زیرشاخه‌های locale (`tools/`، `host/`، `list-agents/`، `model-selection-settings/`، `startup/`) — شناسهٔ مرکب مثل `plugin-manager/tools` که به برچسب مرکب فارسی تبدیل شد.
- ریز کامل: `git diff --numstat` در ریپو (۱۸۶ فایل اصلی + ۵ فایل زیرشاخه).

## ۲۰ نمونهٔ قبل/بعد

| فایل | قبل | بعد |
|---|---|---|
| engine/dsh-experimental-agent-team-profile | Enable team collaboration, team tools, the member roster, and the shared task board. | همکاری تیمی، ابزارهای تیم، فهرست اعضا و تختهٔ وظایف مشترک را فعال می‌کند. |
| engine/dsh-experimental-auto-review | Add an Auto review permission mode that uses the model to assess authorization before each tool call. | افزودن حالت مجوز «بازبینی خودکار» که پیش از هر فراخوانی ابزار، ارزیابی مجوز را به مدل می‌سپارد. |
| engine/dsh-experimental-auto-review | Auto Authorization Review | بازبینی خودکار مجوزها |
| engine/dsh-experimental-plugin-market-bundle | Adds a Discover tab to Plugins for browsing and installing bundles from plugin market indexes you add | برگهٔ «کشف» را به افزونه‌ها می‌افزاید تا بسته‌های بازارهای افزونه‌ای که خودتان اضافه می‌کنید را مرور و نصب کنید |
| engine/dsh-experimental-ralph-bundle | Ralph loops | حلقه‌های Ralph |
| engine/dsh-experimental-session-search | Session search | جست‌وجوی جلسه |
| engine/dsh-experimental-client-ui-agent-team | View team members and shared tasks, and navigate to member conversations. | مشاهدهٔ اعضای تیم و وظایف مشترک، و رفتن به گفت‌وگوی هر عضو. |
| engine/dsh-client-ui-schedule | The Automation tasks page in the sidebar, plus task cards and reminder marks in sessions. | صفحهٔ «وظایف خودکار» در نوار کناری، به‌علاوهٔ کارت وظیفه‌ها و نشان یادآور در جلسه‌ها. |
| engine/dsh-client-ui-secret-mask | Masks recognized keys, tokens, and passwords in sent messages. | کلیدها، توکن‌ها و گذرواژه‌های شناخته‌شده را در پیام‌های ارسالی ماسک می‌کند. |
| engine/dsh-agent-preset/skills/cordis-plugin-development/templates/decoration | Displays a blue circle below the message composer. | دایرهٔ آبی‌رنگی زیر نوار نوشتن پیام نشان می‌دهد. |
| engine/dsh-agent-preset/skills/cordis-plugin-development/templates/mcp | Connects a remote MCP server to make its tools available to the agent. | یک سرور MCP دوردست را وصل می‌کند تا ابزارهایش در دسترس عامل قرار گیرد. |
| engine/dsh-experimental-terminal-bundle | Keep shell processes alive across tool calls. | فرایندهای پوسته را میان فراخوانی‌های ابزار زنده نگه می‌دارد. |
| engine/dsh-experimental-tool-worktree | Let the agent create a new Git branch and worktree, then continue there. | به عامل اجازه می‌دهد یک شاخه و درخت‌کاری جدید Git بسازد و همان‌جا ادامه دهد. |
| engine/dsh-time-context | Tells the model the current time, the browser's time zone, and the time since the previous message at each step. | در هر گام، زمان جاری، منطقهٔ زمانی مرورگر و زمان سپری‌شده از پیام قبلی را به مدل می‌گوید. |
| engine/dsh-experimental-agent-team | Manage team members, member messages, and shared tasks. | مدیریت اعضای تیم، پیام‌های اعضا و وظایف مشترک. |
| engine/dsh-agent-loop/locale/en.json | "agent-loop" | "حلقهٔ عامل" |
| engine/dsh-tool-bash/locale/en.json | "tool-bash" | "ابزار بش" |
| engine/dsh-api-remotes/locale/en.json | "api-remotes" | "دوردست‌های API" |
| engine/dsh-web-app/locale/startup/en.json | "web-app/startup" | "برنامهٔ وب / راه‌اندازی" |
| engine/dsh-tool-subagent-control/locale/list-agents/en.json | "tool-subagent-control/list-agents" | "ابزار کنترل زیرعامل / فهرست عامل‌ها" |

## بررسی مصرف‌کننده‌ها (بند ۲ دستور)

- هر ۲۰۷ مقدار یکتای پیش از ترجمه با grep در کد JS/TS (`engine/`، `plugin/`، `app/src`) جست‌وجو شد: **هیچ مقایسهٔ رشته‌ای literal** (`===`، `startsWith`، `includes` و…) با هیچ‌کدام وجود ندارد. تنها مصرف‌کنندهٔ `meta.title` نمایش است: `resolveText(pkg.meta.title)` در `engine/dsh-client-ui-plugin-manager/lib/client.js` (۴۴۲ و ۴۵۵) و `textOf(meta?.title, …)` در `engine/dsh-app-boot/lib/index.js` (۲۱۷۷) — پس ترجمهٔ همهٔ مقادیر بی‌خطر بود و «هر دو طرف» لازم نشد.
- «Full access» در دسکتاپ مجوزها: در `engine/dsh-client-ui-permission-presets/lib/client.js` از قبل (دور ۴) «دسترسی کامل» شده است؛ در این دور هیچ locale حاوی آن نبود.

## رهاشده‌ها با دلیل

1. **مقادیر enum وضعیت (running/idle/error، polite و…)**: در این ۱۹۱ فایل اصلاً وجود نداشتند (این فایل‌ها فقط `meta.title`/`meta.description` دارند) — در دورهای قبل هم در client.js به‌دلیل مقایسه با دادهٔ موتور/مرورگر انگلیسی مانده‌اند.
2. **مقایسه‌های دوطرفه**: موردی یافت نشد (بند بالا)، پس هیچ valueای به‌دلیل مقایسهٔ کد رها نشد.
3. **نام‌های خاص/پروتکلی داخل برچسب‌های فارسی**: API، MCP، Git، Ralph، cordis، LLM، Node، PTC، typert، HMR، JSONL، SQLite، HTTP، Pi AI — ترجمه‌پذیر نیستند و رها شدند.
4. **کلیدها و ساختار JSON**: طبق دستور دست‌نخورده ماندند.

## تأیید نهایی

- `json.load` روی هر ۱۹۱ فایل: همه سالم.
- اسکن نهایی مقادیر باقی‌ماندهٔ انگلیسی: صفر (فقط لاتینِ درون برچسب‌ها، بند ۳ بالا).
- `git diff --stat`: ۱۹۱ فایل، ۲۰۸ درج/۲۰۸ حذف.
