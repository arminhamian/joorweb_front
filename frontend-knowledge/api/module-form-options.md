# قرارداد platformModuleFormOptionsGet

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع همان GET مورخ ۸ دسامبر ۲۰۲۶ ساعت ۱۷:۵۶:۲۱ آسیا/تهران روی `https://api.joorweb.ir/openapi.json` است که در [module-add.md](module-add.md) ثبت شده است. این خواندن spec است و خود این operation در آن استخراج صدا زده نشده است.

## عملیات

| مورد | مقدار |
|---|---|
| `operationId` | `platformModuleFormOptionsGet` |
| method | `POST` |
| path | `/api/v1/platform/modules/form-options/get` |
| summary | گزینه‌های فرم افزودن ماژول |
| `x-api-ref` | `API-CATALOG-007` |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در این operation نیست |
| `requestBody.required` | `true` |
| محتوای درخواست | `application/json` |
| tag | در operation نیست |

شرح: گزینه‌های خصوصی برای سوپرادمین پلتفرم: کد پنل‌ها و محصولات پلتفرم فعال و حذف‌نشده. والد از کاتالوگ ماژول می‌آید، نه از این پاسخ.

## درخواست

شیء، `additionalProperties: false`، و `required` برابر آرایهٔ خالی است.

| فیلد | الزام | قرارداد |
|---|---|---|
| `context_area_code` | اختیاری | `const` برابر `platform_panel` |

مثال operation برابر `{}` است.

## پاسخ ۲۰۰

description: «Two ordered option collections».

شیء ریشه `additionalProperties: false` و `required` برابر `data` است. `data` شیء است، `additionalProperties: false`، و `required` برابر `areas` و `platform_products` است. هر کدام آرایه‌اند. آیتم شیء است، `additionalProperties: false`، و `required` برابر `id`، `code`، `name` است.

| فیلد | قرارداد |
|---|---|
| `id` | رشته با pattern برابر `^[1-9][0-9]{0,18}$` |
| `code` | رشته، `minLength` ۱. `maxLength` در این پاسخ نیست |
| `name` | رشته، `minLength` ۱. `maxLength` در این پاسخ نیست |

مثال پاسخ در spec نیست.

## خطا

این وضعیت‌ها description دارند و `content` در spec ندارند: ۴۰۰ «Malformed JSON»، ۴۰۱ «Invalid management session»، ۴۰۳ «Platform superadmin required»، ۴۰۵ «POST required»، ۴۱۳ «Body exceeds limit»، ۴۱۵ «JSON body required»، ۴۲۲ «Unknown or invalid fields»، ۵۰۰ «Safe internal error». schema بدنهٔ خطا در این operation نیست. وضعیت ۴۰۹ و ۵۰۳ در responses این operation نیستند.

صفحه بدنهٔ خطای این operation را به فیلد تجزیه نمی‌کند. اگر پاسخ ۲۰۰ با همین schema نیاید، کد پنل و کد محصول ساخته نمی‌شود.

## اتصال

`ModulesApi.formOptions` همین operation است و با باز شدن فرم افزودن، بدنهٔ `{}` را به `POST /api/v1/platform/modules/form-options/get` می‌فرستد. موفقیت فقط وضعیت ۲۰۰ است. فرم، `code` هر قلم `areas` را در `area_codes` و `code` هر قلم `platform_products` را در `platform_product_codes` می‌گذارد. `id` و `name` در بدنهٔ `moduleAdd` نیستند. `name` برچسب گزینه است. نمایش از ۹۶۰px سه ستون، از ۶۴۰px دو ستون، و پایین‌تر یک ستون است. این چیدمان فیلد schema نیست. والد از این پاسخ نیست و از فهرست کاتالوگ می‌آید. اگر ۲۰۰ با همین schema نیاید، کد پنل یا محصول ساخته نمی‌شود. وضعیت این سند Needs Review می‌ماند.
