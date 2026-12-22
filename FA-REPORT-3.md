# گزارش فارسی‌سازی سطح ۳ — بک‌اند (برچسب‌های UI تزریقی)

مسیر پروژه: `/root/apmixbot`

- کل رشته‌های ترجمه‌شده: **2455** جایگزینی در **86** فایل
- هیچ فایلی از بکاپ بازگردانده نشد (تعداد بازگشتی از .fa-bak: **0**)
- اعتبارسنجی: همهٔ فایل‌های JS تغییرکرده با `node --check` سالم (فایل‌های .ts بدون بررسی node؛ تغییرشان موردی و خطای پرتاب‌شده بود)

## نکتهٔ مهم
فایل `plugin/client.js` باندل تولیدشده از `src/client` است؛ هر دو هم‌زمان و با همان نگاشت ویرایش شدند تا همگام بمانند. در `plugin/src/client/capability-settings.js` مقایسهٔ داخلی `label === 'Name'` نیز به `label === 'نام'` تغییر کرد تا با برچسب جدید همخوان بماند.

## دست‌نخورده‌ها
- کلیدها، شناسه‌ها، نام eventها، مسیرها، کدها (`clientId`، `GONE`، …) و کلیدهای key (Enter/Escape) ترجمه نشدند.
- لاگ‌های دیباگ موتور (cordis/dsh-acp)، متن پرامپت‌ها و راهنمای CLI در `engine/dsh/lib/bin.js` عمداً دست‌نخورده ماند.
- نام‌های خاص (ApmixBot، GitHub، اپ‌های کاتالوگ مثل Notion/Slack و…) ترجمه نشد.

## شمارش per فایل

- `engine/cordis/lib/index.js`: 2
- `engine/cordis/src/fiber.ts`: 2
- `engine/dsh-acp/lib/index.js`: 24
- `plugin/client.js`: 1090
- `plugin/index.js`: 1
- `plugin/src/client/about.js`: 25
- `plugin/src/client/api.js`: 5
- `plugin/src/client/approval-dock.js`: 5
- `plugin/src/client/approval-notices.js`: 1
- `plugin/src/client/apps-page.js`: 50
- `plugin/src/client/at-menu.js`: 5
- `plugin/src/client/bot-browsers.js`: 5
- `plugin/src/client/bot-draft.js`: 1
- `plugin/src/client/bot-settings.js`: 55
- `plugin/src/client/browser-pane.js`: 22
- `plugin/src/client/capability-settings.js`: 36
- `plugin/src/client/cells.js`: 89
- `plugin/src/client/composer.js`: 6
- `plugin/src/client/connectors.js`: 9
- `plugin/src/client/context-menu.js`: 23
- `plugin/src/client/create-bot.js`: 19
- `plugin/src/client/details-drawer.js`: 45
- `plugin/src/client/diagnostics.js`: 11
- `plugin/src/client/endpoint-form.js`: 25
- `plugin/src/client/exchange.js`: 5
- `plugin/src/client/fold.js`: 4
- `plugin/src/client/folder-menu.js`: 14
- `plugin/src/client/group-settings.js`: 47
- `plugin/src/client/header.js`: 14
- `plugin/src/client/index.js`: 1
- `plugin/src/client/mark.js`: 5
- `plugin/src/client/member-status.js`: 9
- `plugin/src/client/memory-panel.js`: 28
- `plugin/src/client/model-menu.js`: 15
- `plugin/src/client/new-chat.js`: 18
- `plugin/src/client/palette.js`: 21
- `plugin/src/client/permission-picker.js`: 4
- `plugin/src/client/providers-page.js`: 30
- `plugin/src/client/questions.js`: 11
- `plugin/src/client/schedules.js`: 44
- `plugin/src/client/secret-card.js`: 39
- `plugin/src/client/settings-search.js`: 76
- `plugin/src/client/settings.js`: 55
- `plugin/src/client/sidebar.js`: 43
- `plugin/src/client/styles.js`: 16
- `plugin/src/client/text.js`: 6
- `plugin/src/client/themes.js`: 1
- `plugin/src/client/usage-page.js`: 63
- `plugin/src/client/user-message.js`: 5
- `plugin/src/client/widget-cell.js`: 18
- `plugin/src/host/agents.js`: 6
- `plugin/src/host/app-approvals.js`: 1
- `plugin/src/host/app-tools.js`: 1
- `plugin/src/host/approvals.js`: 3
- `plugin/src/host/avatar.js`: 1
- `plugin/src/host/browser.js`: 6
- `plugin/src/host/capabilities.js`: 11
- `plugin/src/host/channel.js`: 16
- `plugin/src/host/chat-index.js`: 1
- `plugin/src/host/connectors.js`: 7
- `plugin/src/host/constants.js`: 2
- `plugin/src/host/delivery.js`: 5
- `plugin/src/host/diagnostics.js`: 9
- `plugin/src/host/folders.js`: 2
- `plugin/src/host/groups.js`: 12
- `plugin/src/host/handoffs.js`: 6
- `plugin/src/host/home-lock.js`: 1
- `plugin/src/host/images.js`: 2
- `plugin/src/host/mcp-oauth.js`: 1
- `plugin/src/host/memory.js`: 25
- `plugin/src/host/models.js`: 1
- `plugin/src/host/parts.js`: 21
- `plugin/src/host/permissions.js`: 1
- `plugin/src/host/providers.js`: 8
- `plugin/src/host/resume.js`: 1
- `plugin/src/host/roster.js`: 26
- `plugin/src/host/schedules.js`: 13
- `plugin/src/host/secrets.js`: 9
- `plugin/src/host/steward.js`: 2
- `plugin/src/host/store.js`: 3
- `plugin/src/host/tools.js`: 40
- `plugin/src/host/turns.js`: 7
- `plugin/src/host/update.js`: 2
- `plugin/src/shared/app-catalog.js`: 45
- `plugin/src/shared/views.js`: 2
- `plugin/web-search.js`: 8

**جمع کل: 2455 رشته در 86 فایل**

## ۱۵ نمونهٔ قبل/بعد

| قبل | بعد |
|-----|-----|
| Loading plugins… | در حال بارگذاری افزونه‌ها… |
| Main Bot | بات اصلی |
| Cancel | لغو |
| Save changes | ذخیرهٔ تغییرات |
| Delete Bot | حذف بات |
| Settings | تنظیمات |
| Search | جست‌وجو |
| Copied | کپی شد |
| Create group chat | ایجاد گروه‌چت |
| New tab | زبانهٔ جدید |
| Try again | دوباره تلاش کنید |
| Memory updated | حافظه به‌روزرسانی شد |
| Waiting for your answer | در انتظار پاسخ شما |
| The account is out of quota | سهمیهٔ حساب تمام شده است |
| Working folder | پوشهٔ کاری |

## بکاپ‌ها
قبل از اولین تغییر هر فایل بکاپ با پسوند `.fa-bak` در همان پوشه ساخته شد (۸۳+ فایل). همهٔ فایل‌های تغییر یافته در `node --check` سالم بودند، پس هیچ فایلی از بکاپ بازگردانده نشد. دیکشنری ترجمه در فایل‌های `.fa-tr-1.py` … `.fa-tr-7.py` در ریشهٔ مخزن ذخیره شده است.