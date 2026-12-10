# قرارداد moduleAdd

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع، GET روی `https://api.joorweb.ir/openapi.json` بدون اعتبارنامه است. این خواندن spec است و `POST /api/v1/modules/add` صدا زده نشده است. زمان پاسخ سرور `Date: Tue, 08 Dec 2026 14:26:21 GMT` است، یعنی ۱۷:۵۶:۲۱ آسیا/تهران (UTC+03:30). `Last-Modified` برابر `Tue, 08 Dec 2026 09:58:06 GMT` است، یعنی ۱۳:۲۸:۰۶ آسیا/تهران. `openapi` برابر `3.1.1` و `info.version` برابر `1.30.0-platform-stores-v12` بود. شمار `paths` برابر ۸۷ بود. سرور spec همان `https://api.joorweb.ir` است.

## عملیات

| مورد | مقدار |
|---|---|
| `operationId` | `moduleAdd` |
| method | `POST` |
| path | `/api/v1/modules/add` |
| tag | `Catalog` |
| `x-contract-id` | `API-CATALOG-001` |
| summary | افزودن تعریف ماژول — Private · فقط سوپرادمین — API-CATALOG-001 |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در این operation نیست |
| `requestBody.required` | `true` |
| محتوای درخواست | `application/json` |
| `x-visibility` | `private` |
| `x-audience` | `super_admin` |

شرح operation می‌گوید ثبت تعریف به کاربران مجوز تازه نمی‌دهد. پاسخ ۲۰۱ ماژول ثبت‌شده، پنل‌ها و محصولات پلتفرم را برمی‌گرداند. کد تکراری ۴۰۹، اطلاعات نامعتبر ۴۲۲، و توکن نامعتبر یا متعلق به پنل دیگر ۴۰۱ است. ثبت ناقص در خطا برگشت می‌خورد. جملهٔ «تکمیل A1» در همان شرح دربارهٔ ویرایش هم حرف می‌زند؛ بدنهٔ `moduleEdit` در این سند نیست.

`additionalProperties` روی شیء درخواست `false` است.

## درخواست

| فیلد | الزام | قرارداد |
|---|---|---|
| `code` | الزامی | رشته، `minLength` ۱، `maxLength` ۶۴. شرح: کد مستقل قابلیت؛ نباید قبلاً ثبت شده باشد. نمونهٔ `x-tester`: `support_note_add` |
| `name` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۹۱. نمونه: «افزودن یادداشت پشتیبانی» |
| `category` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۹۱، enum برابر `common` و `specific`. شرح: `common` برای عمومی و `specific` برای اختصاصی |
| `area_codes` | الزامی | آرایه، `minItems` ۱. آیتم رشته با `minLength` ۱ و `maxLength` ۶۴. شرح: حداقل یک کد موجود. `maxItems` در schema نیست |
| `platform_product_codes` | الزامی | آرایه. `minItems` در schema نیست، پس آرایهٔ خالی مجاز است. آیتم رشته با `minLength` ۱ و `maxLength` ۶۴ |
| `parent_ref` | الزامی، مقدار می‌تواند `null` باشد | `type` برابر `["string","null"]`، `minLength` ۱، `maxLength` ۱۹۱. شرح: کد یا نام والد موجود؛ برای بدون والد `null` |
| `is_title` | الزامی | boolean. شرح: عنوان منو بودن ماژول. `default` در schema نیست |
| `reseller_grant_mode` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۹۱، enum برابر `manual` و `auto` |
| `store_grant_mode` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۹۱، enum برابر `manual` و `auto` |
| `auto_grant_with_parent` | الزامی | boolean. شرح: همراهی خودکار در تخصیص والد. `default` در schema نیست |
| `description` | اختیاری | `type` برابر `["string","null"]`. `x-maxUtf8Bytes` برابر ۶۵۵۳۵. `minLength` و `maxLength` نویسه‌ای در schema نیست. شرح: `null` برای پاک‌کردن، حذف فیلد برای حفظ مقدار قبلی |
| `context_area_code` | اختیاری | رشته با enum فقط `platform_panel` |

مثال operation این فیلدها را دارد و `description` و `context_area_code` را ندارد:

```json
{
  "code": "support_note_add",
  "name": "افزودن یادداشت پشتیبانی",
  "category": "common",
  "area_codes": ["admin_panel"],
  "platform_product_codes": [],
  "parent_ref": "dashboard",
  "is_title": false,
  "reseller_grant_mode": "manual",
  "store_grant_mode": "manual",
  "auto_grant_with_parent": false
}
```

## پاسخ ۲۰۱

description: «تعریف ماژول با موفقیت ثبت شد.»

شیء ریشه `additionalProperties: false` و `required` برابر `data` است. `data` شیء است، `additionalProperties: false`، و `required` برابر `module`، `areas`، `platform_product` است.

`module` شیء است و `additionalProperties: false` دارد. `required`: `module_id`، `module_code`، `module_name`، `category`، `parent_module_id`، `parent_module_code`، `is_title`، `reseller_grant_mode`، `store_grant_mode`، `auto_grant_with_parent`، `status`.

| فیلد | قرارداد |
|---|---|
| `module_id` | integer |
| `module_code` | رشته |
| `module_name` | رشته |
| `category` | رشته. enum در پاسخ این operation نیست |
| `parent_module_id` | integer یا `null` |
| `parent_module_code` | رشته یا `null` |
| `is_title` | boolean |
| `reseller_grant_mode` | رشته. enum در پاسخ این operation نیست |
| `store_grant_mode` | رشته. enum در پاسخ این operation نیست |
| `auto_grant_with_parent` | boolean |
| `status` | رشته. enum در پاسخ این operation نیست |
| `description` | اختیاری. رشته یا `null`. `x-maxUtf8Bytes` برابر ۶۵۵۳۵ |

`areas` آرایه است. آیتم شیء است، `additionalProperties: false`، و `required` برابر `area_id` (integer)، `area_code` (رشته)، `area_name` (رشته) است.

`platform_product` آرایه است. آیتم شیء است، `additionalProperties: false`، و `required` برابر `platform_product_id` (integer)، `platform_product_code` (رشته)، `platform_product_name` (رشته) است.

مثال پاسخ ۲۰۱ در spec نیست. این سند نمونهٔ پاسخ نمی‌سازد.

## خطا

هر وضعیت زیر، جز نکتهٔ ۴۱۳، بدنهٔ `application/json` با شیء `additionalProperties: false` و `required` برابر `error` دارد. `error` شیء است، `additionalProperties: false`، و `required` برابر `code`، `message`، `message_fa`، `message_en`، `request_id` است. هر چهار مقدار رشته‌اند. شرح `message`: پیام عمومی فارسی و بدون جزئیات SQL یا اعتبارنامه. `message_fa` همان مقدار `message` است. `message_en` شرح انگلیسی است. `request_id` مطابق `X-Request-ID` است. enum برای `code` در schema نیست.

| وضعیت | description در spec |
|---|---|
| ۴۰۰ | JSON نامعتبر — invalid_json |
| ۴۰۱ | توکن معتبر نشست پنل پلتفرم لازم است. |
| ۴۰۳ | فقط سوپرادمین اجازه دارد. |
| ۴۰۵ | روش درخواست باید POST باشد. هدر `Allow` با `const` برابر `POST` |
| ۴۰۹ | کد ماژول قبلاً ثبت شده است. |
| ۴۱۳ | بدنه بیش از ۱۶ KiB. شرح می‌گوید Apache ممکن است پیش از PHP درخواست را رد کند و بدنهٔ خطای وب‌سرور JSON نباشد |
| ۴۱۵ | Content-Type باید application/json باشد. |
| ۴۲۲ | فیلد الزامی، نوع/طول/دامنه نامعتبر یا فیلد اضافه. `store_id` و `token_hash` ورودی عمومی نیستند |
| ۵۰۰ | اختلال DB یا خطای غیرمنتظره |
| ۵۰۳ | اتصال دیتابیس یا زمینهٔ خصوصی پلتفرم تنظیم نشده است. |

وضعیت ۴۰۴ در responses این operation نیست.

کلاینت مرکزی بدنهٔ خطا را به فیلد تجزیه نمی‌کند. خطای HTTP با دستهٔ `http`، پیام ثابت انگلیسی، و `status` برمی‌گردد. صفحه همان را شکست ثبت می‌داند و `message_fa` را جدا نمی‌خواند.

## اتصال صفحه

`ModulesApi.add` همین operation است و فرم `/dashboard/modules` آن را با `POST /api/v1/modules/add` صدا می‌زند. `defineApiMethod` در `src/api/modulesApi.ts` است. موفقیت فقط وضعیت ۲۰۱ است. صفحه `executeApi` و `defineApiMethod` را صدا نمی‌زند. فیلدهای فرم همان جدول درخواست این سند هستند و فیلد تازه‌ای ندارند. توضیح خالی و `context_area_code` انتخاب‌نشده حذف می‌شوند. گزینه‌های `area_codes` و `platform_product_codes` از [module-form-options.md](module-form-options.md) می‌آیند. والد از `ModulesApi.get` بدون `status` است و مقدار ارسالی `module_code` یا `null` است. جملهٔ «ماژول ثبت شد.» فقط بعد از ۲۰۱ است و فهرست همان فیلتر دوباره خوانده می‌شود. ردیف پاسخ در جدول درج نمی‌شود. شکست، «ثبت ماژول انجام نشد.» است.

دیالوگ با `createPortal` روی `.platform-panel` می‌نشیند، بیرون از `main`، با `z-index: 80`، تا سرصفحه روی آن نیاید. از ۷۲۰px فیلدهای کوتاه دو ستون‌اند. انتخاب پنل و محصول از ۹۶۰px سه ستون، از ۶۴۰px دو ستون، و پایین‌تر یک ستون است. نمای کوتاه خود دیالوگ را می‌لغزاند. صفحه در [../applications/pages/modules.md](../applications/pages/modules.md) است. وضعیت این سند Needs Review می‌ماند.
