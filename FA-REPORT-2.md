# گزارش فارسی‌سازی سطح ۲ — Web UI آپ‌میکسبات

مسیر پروژه: `/root/apmixbot/engine/dsh-web-frontend/dist`

## ۱. کارهای انجام‌شده

### فونت وزیرمتن
- سه فایل woff2 دانلود و ذخیره شد (هر سه با موفقیت، از jsdelivr v33.003):
  - `dist/assets/fonts/vazirmatn/Vazirmatn-Regular.woff2` (50 KB)
  - `dist/assets/fonts/vazirmatn/Vazirmatn-Medium.woff2` (50 KB)
  - `dist/assets/fonts/vazirmatn/Vazirmatn-Bold.woff2` (50 KB)

### index.html
- `<html lang="fa" dir="rtl">`
- سه قاعدهٔ `@font-face` وزیرمتن (وزن 400/500/700) با مسیر محلی woff2 اضافه شد.
- `body { font-family: 'Vazirmatn', sans-serif; direction: rtl; }` به‌صورت inline style.
- عنوان تب: «اپ‌میکسبات» + متای description فارسی اضافه شد.
- فایل CSS دست نخورده ماند.

### manifest.webmanifest
- `name` و `short_name` → «اپ‌میکسبات» و `description` فارسی اضافه شد.

### باندل JS (`assets/index-CN7NIWNw.js`)
- بکاپ: `assets/index-CN7NIWNw.js.bak` (قبل از هر تغییری گرفته شد).
- رشته‌ها با اسکریپت Python به‌صورت دقیق string-to-string جایگزین شدند (بدون sed عمومی).
- **یافتهٔ مهم:** این باندل عمدتاً کد کتابخانه‌ای است (React، Zod، KaTeX، Shiki، dock-layout و …). پس از جست‌وجوی کامل تمام رشته‌های quoted (دابل‌کوت، تک‌کوت، template literal) در هر دو باندل index و vendor، تنها رشته‌های واقعاً کاربرمواجهِ انگلیسی همین چهار مورد بودند. رشته‌هایی مثل Settings/Chat/New bot/Copy/Save در باندل به‌صورت literal وجود ندارند (برچسب‌ها از props/آرایه‌های داینامیک می‌آیند)، بنابراین برای جلوگیری از شکستن کد دست نخوردند.

| # | قبل | بعد |
|---|-----|-----|
| 1 | `"Loading plugins…"` | `"در حال بارگذاری افزونه‌ها…"` |
| 2 | `"Failed to load plugins"` | `"بارگذاری افزونه‌ها ناموفق بود"` |
| 3 | `children: "ApmixBot"` (وردمارک صفحهٔ بوت) | `children: "اپ‌میکسبات"` |
| 4 | `"Invalid input"` (پیام اعتبارسنجی Zod که در UI نمایش داده می‌شود) | `"ورودی نامعتبر"` |

- تعداد کل رشته‌های ترجمه‌شده: **۴ رشته** (هر یک یک تکرار؛ جمعاً ۴ جایگزینی).
- کلیدها/شناسه‌های کد، نام کامپوننت‌ها و کلمات JSON/i18n دست نخورده‌اند.

## ۲. اعتبارسنجی
- `node --check index-CN7NIWNw.js` → **SYNTAX_OK** (سینتکس سالم است؛ طول فایل 903,372 → 903,488 بایت، فقط به اندازهٔ تفاوت رشته‌ها).
- `index.html` و `manifest.webmanifest` به‌صورت کامل بازنویسی شدند.

## ۳. فایل‌های تغییر/ایجادشده
- `dist/index.html` — تغییر (RTL، lang=fa، @font-face، font-family، عنوان و توضیح فارسی)
- `dist/manifest.webmanifest` — تغییر (نام و توضیح فارسی)
- `dist/assets/index-CN7NIWNw.js` — تغییر (۴ رشتهٔ فارسی)
- `dist/assets/index-CN7NIWNw.js.bak` — بکاپ نسخهٔ اصلی
- `dist/assets/fonts/vazirmatn/Vazirmatn-{Regular,Medium,Bold}.woff2` — جدید (۳ فایل)
- `FA-REPORT-2.md` — همین گزارش

## ۴. محدودیت‌ها و نکات
- ساخت از سورس، npm و docker ممنوع بود و رعایت شد؛ فقط فایل‌های بیلدشدهٔ dist ویرایش شدند.
- بقیهٔ متون UI این اپ به‌صورت literal در باندل نیستند (به‌صورت props از پلاگین‌ها/بک‌اند می‌آیند یا در کامپوننت‌های icon-only هستند)؛ بنابراین دامنهٔ ترجمهٔ امن در باندل همین ۴ رشتهٔ تأییدشده است. اگر متن‌های UI از سمت بک‌اند/پلاگین‌ها تزریق می‌شوند، فارسی‌سازی کامل آن‌ها نیازمند دسترسی به سمت سرو است.
