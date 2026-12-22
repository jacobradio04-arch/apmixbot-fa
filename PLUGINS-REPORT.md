# گزارش پلاگین‌های اتصالی اپ‌میکس‌بات

شش پلاگین اتصالی به `plugin/` افزوده شد و همه در `plugin/index.js` از راه `CONNECTOR_PLUGINS` ثبت می‌شوند.
الگو دقیقاً همان سبک `plugin/web-search.js` است: هر پلاگین `name`، `inject = ['tools']` و `apply(ctx, config)`
را صادر می‌کند و ابزارهایش با `ctx.tools.register(defineTool(...))` از `@apmixbot/dsh-tools` ثبت می‌شوند.
همه‌ی توکن‌ها و کلیدها از متغیرهای محیطی یا `config` خوانده می‌شوند؛ هیچ وابستگی جدیدی به package.json اضافه نشد.
همه‌ی رشته‌های رابط کاربری و پیام‌های خطا فارسی‌اند.

## فایل‌ها

| پلاگین | فایل | ابزارها |
|---|---|---|
| تلگرام | `plugin/plugin-telegram.js` | `tg_send`، `tg_get_updates`، `tg_send_photo` |
| دیپ‌سیک | `plugin/plugin-deepseek.js` | `ds_ask`، `ds_analyze` |
| بله | `plugin/plugin-bale.js` | `bale_send` |
| ایتا | `plugin/plugin-eitaa.js` | `eitaa_send` |
| ایکس | `plugin/plugin-x.js` | `x_post`، `x_search` |
| اینستاگرام | `plugin/plugin-instagram.js` | `ig_publish`، `ig_insights` |
| دیسکورد | `plugin/plugin-discord.js` | `discord_send` |

## متغیرهای محیطی لازم

| پلاگین | متغیرها | جایگزین در config پلاگین |
|---|---|---|
| تلگرام | `TELEGRAM_BOT_TOKEN` | `telegramToken` |
| دیپ‌سیک | `DEEPSEEK_API_KEY`، (اختیاری) `DEEPSEEK_MODEL` | `deepseekApiKey`، `deepseekModel` |
| بله | `BALE_BOT_TOKEN` | `baleToken` |
| ایتا | `EITAA_TOKEN` | `eitaaToken`، `eitaaBase` |
| ایکس | `X_BEARER_TOKEN` (خواندن) و برای پست: `X_USER_TOKEN` یا چهار متغیر `X_API_KEY`، `X_API_SECRET`، `X_ACCESS_TOKEN`، `X_ACCESS_SECRET` | `xBearerToken`، `xUserToken` |
| اینستاگرام | `IG_ACCESS_TOKEN`، `IG_USER_ID` | `igAccessToken`، `igUserId` |
| دیسکورد | `DISCORD_WEBHOOK_URL` | `discordWebhookUrl` |

## نکات

- **تلگرام**: با `fetch` خام روی REST Bot API (`https://api.telegram.org/bot{token}/...`) کار می‌کند؛ grammY یا
  telegraf لازم نیست و هیچ وابستگی اضافه نشده است. اگر به‌روزرسانی‌ها را می‌خوانید، «آفست بعدی» که خروجی
  `tg_get_updates` می‌دهد را در فراخوانی بعدی بدهید تا پیام‌ها دوباره خوانده نشوند. `tg_send_photo` نشانی عمومی
  عکس یا `data:` (با ارسال multipart) می‌پذیرد.
- **دیپ‌سیک**: نقطه‌ی پایانی `https://api.deepseek.com/chat/completions` با قالب سازگار OpenAI. مدل پیش‌فرض
  `deepseek-chat` است و با `DEEPSEEK_MODEL` یا `config.deepseekModel` تغییر می‌کند. `ds_analyze` پیام سیستم
  فارسی با ساختار خلاصه/نقاط کلیدی/قوت و ضعف/جمع‌بندی می‌دهد و محور اختیاری می‌پذیرد. مصرف توکن در پایان هر پاسخ
  گزارش می‌شود.
- **بله**: همان‌ساختار Bot API تلگرام روی `https://tapi.bale.ai/bot{token}/...`؛ فقط `bale_send` دارد.
- **ایتا**: دو پایگاه شناخته‌شده دارد: `eitaasy` (`https://eitaasy.com/api/v1`) پیش‌فرض و `messenger`
  (`https://messenger.eitaa.ir/eitaa/v1`)؛ انتخاب با `config.eitaaBase` (`'eitaasy'` یا `'messenger'`) انجام می‌شود. پاسخ ایتا ساختار ثابتی ندارد، پس هم قالب `{ok}` و هم `status: success` پذیرفته می‌شود.
- **ایکس**: خواندن (`x_search`) با OAuth 2.0 Bearer روی جست‌وجوی `recent` (۷ روز اخیر، حداقل ۱۰ نتیجه در هر درخواست).
  پست (`x_post`) اولویت‌بندی دارد: اگر `X_USER_TOKEN` باشد با آن (OAuth 2.0 کاربر) و وگرنه با OAuth 1.0a از
  چهار متغیر کلید (امضا HMAC-SHA256 در خود پلاگین ساخته می‌شود). حد ۲۸۰ نویسه پیش از ارسال بررسی می‌شود.
- **اینستاگرام**: انتشار دو مرحله‌ای است (ساخت کانتینر، سپس `media_publish`) و پلاگین تا آماده شدن کانتینر
  (حداکثر ۳۰ ثانیه) منتظر می‌ماند؛ `image_url` باید عمومی و در دسترس اینستاگرام باشد. `ig_insights` ممکن است روی
  برخی حساب‌ها اجازه نداشته باشد؛ در آن‌جا فقط خط این بخش حذف می‌شود و بقیه‌ی آمار برمی‌گردد.
- **دیسکورد**: فقط وب‌هوک؛ بدون توکن ربات. حد ۲۰۰۰ نویسه پیش از ارسال بررسی می‌شود.
- **ثبت در index.js**: پلاگین‌ها پس از ماژول‌های میزبان در `createRuntime` با همان `ctx` و `config` ثبت می‌شوند،
  پس ابزارها مثل بقیه‌ی ابزارها در UI بات‌ها ظاهر می‌شوند.
- **احتیاط**: ایکس با جست‌وجوی recent و اینستاگرام با Graph API v21.0 پیاده شده‌اند؛ اگر متا نسخه‌ی Graph را جابه‌جا
  کرد، ثابت `API_BASE` در `plugin-instagram.js` را به‌روز کنید.
- بررسی نحوی همه‌ی فایل‌ها با `node --check` انجام شده و گذشت؛ build و docker اجرا نشد (طبق خواسته).
=== خلاصه تست ===
