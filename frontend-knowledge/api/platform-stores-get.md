# قرارداد platformStoresGet

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

**مشاهدهٔ ۹ دسامبر ۲۰۲۶. Needs Review. این سند را Approved نمی‌کند و متن ۷ دسامبر پایین را پاک نمی‌کند.** GET فقط‌خواندنی همان نشانی، `info.version` برابر `1.30.0-platform-stores-v12` را دید. path و method این operation همان ماند: POST `/api/v1/platform/stores/get`. شکل درخواستی `oneOf` هنوز دو شیء با همان نام فیلدها بود: فهرست با `required` خالی و فیلدهای `under_store_id`، `context_area_code`، `store_type_code`، `after_id`، `limit`؛ جزئیات با `required` برابر `target_store_id` و `store_type_code`. pattern و حداقل و حداکثر در این مشاهده دوباره سنجیده نشد.

`PlatformStoreSummary` در این نسخه `additionalProperties: false` است و `required` این‌هاست: `store_id`، `store_type_code`، `name`، `name_en`، `unique_name`، `owner_name`، `domain`، `active_modules`، `created_at`، `parent_store_id`، `parent_store_name`، `parent_store_type_code`، `status`. `name_en`، `unique_name`، `owner_name`، و `domain` از نوع رشته یا `null` هستند. این با بند «هشت فیلد لازم» پایین یکی نیست. پایین، رکورد ۷ دسامبر می‌ماند تا مقایسهٔ فیلدبه فیلد تمام شود. کد `parseListItem` همان کلیدهای پهن را لازم دارد و `owner_name` و `domain` تهی را رد می‌کند. اختلاف تهی‌پذیری Needs Review است.

منبع این متن یک GET روی `https://api.joorweb.ir/openapi.json` است. زمان پاسخ سرور `Date: Mon, 07 Dec 2026 14:46:41 GMT` است، یعنی ۱۸:۱۶:۴۱ آسیا/تهران (UTC+03:30). `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` بود. `info.title` برابر `Joorweb API v1` بود. سرور spec همان `https://api.joorweb.ir` با شرح «محیط توسعه و آزمون جوروب» است.

GET دوباره در ۷ دسامبر ۲۰۲۶، با `Date: Mon, 07 Dec 2026 15:35:19 GMT` یعنی ۱۹:۰۵:۱۹ آسیا/تهران، همان `openapi`، همان `info.version`، و ۸۷ path را دید. `Last-Modified` برابر `Mon, 07 Dec 2026 14:26:29 GMT` یعنی ۱۷:۵۶:۲۹ آسیا/تهران بود. بدنهٔ همین operation با این سند یکی بود. schema اینجا تکرار نشده است.

فیلدی که در همین operation یا schemaٔ وصل به آن نیست، «در قرارداد فعلی تعریف نشده است». این سند کلاس نمی‌سازد و صفحه‌ای را عوض نمی‌کند.

## عملیات

| مورد | مقدار |
|---|---|
| `operationId` | `platformStoresGet` |
| method | `POST` |
| path | `/api/v1/platform/stores/get` |
| tag | در قرارداد فعلی تعریف نشده است |
| `x-api-ref` | `API-PLATFORM-STORE-001` |
| `x-contract-id` | در قرارداد فعلی تعریف نشده است |
| summary | فهرست و جزئیات پایهٔ فروشگاه‌ها و نمایندگی‌ها |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در قرارداد فعلی تعریف نشده است |
| `requestBody.required` | `true` |
| محتوای درخواست | فقط `application/json` با schemaٔ `PlatformStoresGetRequest` |
| پاسخ دارای schema | فقط `200` با `PlatformStoresGetResponse` |

شرح operation: «خواندن از شاخهٔ نشست سوپرادمین پلتفرم. فهرست با نشانگر شناسه صفحه‌بندی می‌شود. پیش‌فرض فروشگاه‌هاست؛ DIRECT_RESELLER یا RESELLER هر دو نوع نمایندگی را برمی‌گرداند. برای جزئیات، شناسه و کد نوع را از همان ردیف فهرست به target_store_id و store_type_code بدهید. target_store_id شناسهٔ هدف است؛ هویت نشست سمت سرور تعیین می‌شود.»

## احراز و هدر

`bearerAuth` در `components.securitySchemes` این است: `type` برابر `http`، `scheme` برابر `bearer`، و شرح «توکن ۶۴ نویسه‌ای برگشتی از ورود؛ Authorization: Bearer <token>».

هدر `Authorization` از همین شرح scheme می‌آید. کلید محتوای بدنه فقط `application/json` است. آرایهٔ `parameters` روی operation نیست، پس هر هدر درخواستی دیگر در قرارداد فعلی تعریف نشده است. هدر پاسخ هم روی پاسخ‌های این operation نیست و در قرارداد فعلی تعریف نشده است.

## بدنه

`PlatformStoresGetRequest` یک `oneOf` از دو شیء است. هر دو `additionalProperties: false` دارند.

شکل فهرست: `required` آرایهٔ خالی است. ویژگی‌ها همه اختیاری‌اند.

| فیلد | قرارداد |
|---|---|
| `under_store_id` | `oneOf`: رشته با pattern برابر `^[1-9][0-9]{0,18}$`، یا integer با `minimum` برابر ۱ و `maximum` برابر ۹۰۰۷۱۹۹۲۵۴۷۴۰۹۹۱، یا `null` |
| `context_area_code` | `string` با `const` برابر `platform_panel` |
| `store_type_code` | `oneOf`: رشته با pattern برابر `^[A-Za-z][A-Za-z0-9_-]{0,31}$`، یا `null` |
| `after_id` | `oneOf`: رشته با pattern برابر `^(0\|[1-9][0-9]{0,18})$`، یا integer با `minimum` برابر ۰ و `maximum` برابر ۹۰۰۷۱۹۹۲۵۴۷۴۰۹۹۱، یا `null` |
| `limit` | integer با `minimum` برابر ۱، `maximum` برابر ۱۰۰، و `default` برابر ۵۰ |

شکل جزئیات: `required` برابر `target_store_id` و `store_type_code` است.

| فیلد | قرارداد |
|---|---|
| `under_store_id` | همان `oneOf` شکل فهرست |
| `context_area_code` | `string` با `const` برابر `platform_panel` |
| `target_store_id` | `oneOf`: رشته با pattern برابر `^[1-9][0-9]{0,18}$`، یا integer با `minimum` برابر ۱ و `maximum` برابر ۹۰۰۷۱۹۹۲۵۴۷۴۰۹۹۱. `null` در این فیلد نیست |
| `store_type_code` | رشته با pattern برابر `^[A-Za-z][A-Za-z0-9_-]{0,31}$`. `null` در این شکل نیست |

`after_id` و `limit` در شکل جزئیات نیستند و در قرارداد فعلی تعریف نشده است.

## پاسخ ۲۰۰

`PlatformStoresGetResponse` شیء است، `additionalProperties: false`، و `required` برابر `data` است. `data` یک `oneOf` از دو شیء است. هر دو `additionalProperties: false` دارند.

صفحهٔ فهرست، `required` برابر `items`، `total_count`، `has_more`، `next_after_id`:

| فیلد | قرارداد |
|---|---|
| `items` | آرایه از `PlatformStoreSummary` |
| `total_count` | رشته با pattern برابر `^(0\|[1-9][0-9]*)$` |
| `has_more` | boolean |
| `next_after_id` | `oneOf`: رشته با pattern برابر `^[1-9][0-9]{0,18}$`، یا `null` |

جزئیات، `required` برابر `store` است و `store` یک `PlatformStoreSummary` است.

`PlatformStoreSummary` شیء است، `additionalProperties: false`، و `required` این‌هاست: `store_id`، `name`، `status`، `store_type_code`، `parent_store_id`، `parent_store_name`، `parent_store_type_code`، `created_at`.

| فیلد | قرارداد |
|---|---|
| `store_id` | رشته با pattern برابر `^[1-9][0-9]{0,18}$` |
| `name` | رشته. pattern، طول، و enum در قرارداد فعلی تعریف نشده است |
| `status` | رشته. فهرست مقدارهای مجاز در این قرارداد نوشته نشده است |
| `store_type_code` | رشته با pattern برابر `^[A-Za-z][A-Za-z0-9_-]{0,31}$` |
| `parent_store_id` | رشته با pattern برابر `^[1-9][0-9]{0,18}$` |
| `parent_store_name` | رشته. pattern در قرارداد فعلی تعریف نشده است |
| `parent_store_type_code` | رشته با pattern برابر `^[A-Za-z][A-Za-z0-9_-]{0,31}$` |
| `created_at` | رشته با `format` برابر `date-time` |

فهرست وضعیت معتبر فروشگاه در این operation نوشته نشده است. `host_status` در `storeCreate` فیلد دیگری است و enum آن فقط `active` است. وضعیت ردیف `moduleGrant` هم وضعیت فروشگاه نیست.

schemaٔ منتشرشدهٔ `PlatformStoreSummary` همان هشت فیلد بالاست. یک نمونهٔ واقعی فهرست، که در spec نیست و این سند را Approved نمی‌کند، `data.items` را پهن‌تر از آن schema نشان داد. هر آیتم این کلیدها را دارد: `store_id`، `store_type_code`، `name`، `name_en`، `unique_name`، `owner_name`، `domain`، `active_modules`، `created_at`، `parent_store_id`، `parent_store_name`، `parent_store_type_code`، `status`. `name_en` و `unique_name` در آن نمونه `null` بودند. `active_modules` آرایه‌ای از `module_code` و `module_name` است. `total_count` همان رشته ماند، از جمله `"5"`. `status` در نمونه `active` بود و فهرست مقدار نساخت. `store_id` رشته ماند. `after_id` و `next_after_id` عوض نشدند.

نمونهٔ `target_store_id` در این مشاهده نبود. شکل جزئیاتِ نوشته‌شده هنوز `data.store` از نوع `PlatformStoreSummary` است. اگر همان شیء فهرست در جزئیات برسد، همان فیلدها خوانده می‌شوند. فیلدی که در هیچ‌کدام نیست ساخته نمی‌شود. `active_modules` فهرست نمایش است و endpoint مدیریت ماژول فروشگاه نیست. شهر و تلفن در این نمونه نیستند.

## خطا

برای این وضعیت‌ها schema یا `content` در operation نیست. `ErrorResponse` به این operation وصل نیست. شکل مشترک آن schema در [error-handling.md](error-handling.md) است و بدنهٔ این پاسخ‌ها را ثابت نمی‌کند. فقط `description` هست:

| وضعیت | description |
|---|---|
| ۴۰۰ | بدنهٔ JSON نامعتبر |
| ۴۰۱ | نشست معتبر لازم است |
| ۴۰۳ | نقش، ناحیه یا شاخهٔ فروشگاه نامجاز است |
| ۴۰۴ | شناسهٔ دقیق با فیلتر پیدا نشد |
| ۴۰۵ | فقط POST |
| ۴۱۳ | بدنه بزرگ‌تر از ۸۱۹۲ بایت |
| ۴۱۵ | application/json لازم است |
| ۴۲۲ | فیلتر یا ورودی نامعتبر |
| ۵۰۰ | خطای داخلی |

وضعیت ۵۰۳ روی این operation نیست و در قرارداد فعلی تعریف نشده است.

## مثال

spec برای بدنه دو example دارد.

`list`، خلاصهٔ «فهرست نمایندگی‌ها»:

```json
{
  "limit": 20,
  "store_type_code": "DIRECT_RESELLER"
}
```

`detail`، خلاصهٔ «جزئیات یکی از ردیف‌های فهرست»:

```json
{
  "target_store_id": "3",
  "store_type_code": "DIRECT_RESELLER"
}
```

مثال پاسخ در spec نیست و در قرارداد فعلی تعریف نشده است.

کلاس متناظر در تصمیم معماری `StoresApi.get` است. این فایل آن کلاس را نمی‌سازد. تصمیم در [architecture.md](architecture.md) است.
