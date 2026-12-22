# گزارش فارسی‌سازی سطح ۱ — بخش Electron (/root/apmixbot)

## خلاصه

تمام رشته‌های متنی قابل نمایش به کاربر در `app/src/*.mjs` و `app/src/preload.cjs` به فارسی روان ترجمه شدند؛ اسناد ریشه (README.md، CHANGELOG.md) و هر شش فایل Markdown پوشهٔ `docs/` کامل به فارسی ترجمه شدند (ساختار Markdown حفظ شد). فیلدهای `productName` و `description` در `app/package.json` فارسی شدند. شناسه‌ها، کلیدهای config، مسیرها، نام فایل‌ها، نام بسته‌ها، کامندهای CLI و پیام‌های console (لاگ) دست‌نخورده ماندند.

## تعداد رشته‌های ترجمه‌شده per فایل

| فایل | تعداد رشته |
|---|---|
| `app/src/first-run.mjs` | ۲۰ (کل شیء TEXT + ۱ دکمهٔ «تأیید») |
| `app/src/updates.mjs` | ۸ (کل شیء UPDATE_TEXT) |
| `app/src/main.mjs` | ۲ (۱ دکمهٔ «تأیید»، ۱ پیام خطای IPC) |
| `app/src/host-port.mjs` | ۱ (پیام خطای نبود پورت آزاد) |
| `app/src/host-process.mjs` | ۱ (پیام توقف میزبان DSH) |
| `app/src/profile.mjs` | ۱ (پیام خطای بارگذاری بسته‌ها) |
| `app/src/host.mjs` | ۱ (پیام خطای پروفایل) |
| `app/src/preload.cjs` | ۰ — رشتهٔ قابل نمایش ندارد |
| `app/src/move-data.mjs`, `copy-tree.mjs`, `team-lock.mjs`, `window-frame.mjs` | ۰ — رشتهٔ قابل نمایش ندارند (فقط منطق/کامنت) |
| `app/package.json` | ۲ فیلد (productName، description) |
| `README.md` | ترجمهٔ کامل (۱۱۸ سطر) |
| `CHANGELOG.md` | ترجمهٔ کامل (۳۵ سطر) |
| `docs/apps.md` | ترجمهٔ کامل |
| `docs/attributions.md` | ترجمهٔ کامل |
| `docs/known-issues.md` | ترجمهٔ کامل |
| `docs/release-checklist.md` | ترجمهٔ کامل |
| `docs/settings-search.md` | ترجمهٔ کامل |
| `docs/vision.md` | ترجمهٔ کامل |

**جمع رشته‌های UI ترجمه‌شده: ۳۴** (به‌علاوهٔ ۲ فیلد package.json و ۸ سند کامل).

## ۵ نمونهٔ قبل/بعد

1. `first-run.mjs`
   - قبل: `welcome: 'Welcome to ApmixBot'`
   - بعد: `welcome: 'به ApmixBot خوش آمدید'`
2. `first-run.mjs`
   - قبل: `move: 'Move and restart', cancel: 'Cancel'`
   - بعد: `move: 'انتقال و راه‌اندازی دوباره', cancel: 'انصراف'`
3. `updates.mjs`
   - قبل: `restart: 'Restart now', later: 'Later'`
   - بعد: `restart: 'راه‌اندازی دوباره', later: 'بعداً'`
4. `main.mjs` / `first-run.mjs`
   - قبل: `buttons: ['OK']`
   - بعد: `buttons: ['تأیید']`
5. `host-process.mjs`
   - قبل: `` `The DSH Host stopped (exit ${code})` ``
   - بعد: `` `میزبان DSH متوقف شد (کد خروج ${code})` ``

## اعتبارسنجی

- `node --check` روی همهٔ ۷ فایل تغییر‌یافتهٔ `.mjs` با موفقیت اجرا شد (سینتکس سالم).
- هیچ بیلد یا تستی اجرا نشد (طبق دستور: بیلد با والد است).

## نکات و ریسک‌ها

- `productName` در `app/package.json` به «اپ‌میکس‌بات» تغییر کرد؛ electron-builder از این فیلد برای نام فایل نصب‌کننده/اپ استفاده می‌کند و ممکن است نام فایل خروجی (مثل `ApmixBot-<version>-win-x64.exe` که در README و منطق به‌روزرسانی مک در `updates.mjs` به‌شکل `ApmixBot-<version>-mac-<arch>.zip` چک می‌شود) تغییر کند. اگر والد بیلد نام‌گذاری فایل را می‌شناسد، این تغییر را بازبینی کند؛ در غیر این صورت productName می‌تواند به "ApmixBot" برگردد.
- عنوان پنجره‌ها و دیالوگ‌ها (`title: 'ApmixBot'`) عمداً لاتین ماند چون نام محصول/برند است.
- پیام‌های `console.error/info` (لاگ) ترجمه نشدند — فقط متن visible ترجمه می‌شود؛ اما پیام‌های `throw new Error(...)` که از طریق دیالوگ خطای fail() به کاربر نمایش داده می‌شوند ترجمه شدند.
- preload.cjs و مابقی فایل‌های src هیچ رشتهٔ نمایشی نداشتند.
