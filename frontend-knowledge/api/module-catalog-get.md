# قرارداد moduleCatalogGet

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع این متن همان GET مورخ ۷ دسامبر ۲۰۲۶ ساعت ۱۸:۱۶:۴۱ آسیا/تهران روی `https://api.joorweb.ir/openapi.json` است. `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` بود. فیلدی که در همین operation یا schemaٔ وصل به آن نیست، «در قرارداد فعلی تعریف نشده است». این سند کلاس نمی‌سازد.

## عملیات

| مورد | مقدار |
|---|---|
| `operationId` | `moduleCatalogGet` |
| tag | `Catalog` |
| method | `POST` |
| path | `/api/v1/modules/get` |
| `x-contract-id` | `API-CATALOG-005` |
| `x-visibility` | `private` |
| `x-audience` | `super_admin` |
| summary | فهرست کاتالوگ ماژول‌ها — فقط سوپرادمین |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در قرارداد فعلی تعریف نشده است |
| `requestBody.required` | `true` |
| محتوای درخواست | فقط `application/json` با schemaٔ `ModuleCatalogRequest` |
| پاسخ دارای schema | فقط `200` با `ModuleCatalogResponse` |

شرح operation: «فقط users.id=1 با نشست معتبر platform_panel در فروشگاه PLATFORM. ماژول غیرفعال قابل مشاهده است؛ حذف‌شده برنمی‌گردد. ترتیب صعودی شناسه. after_id برای صفحه بعد؛ total_count شمار واقعی فیلتر بدون محدودیت cursor است. دریافت فهرست هیچ مجوزی ایجاد نمی‌کند و زمان فعالیت نشست را تغییر نمی‌دهد.»

## احراز و هدر

scheme همان `bearerAuth` است: `type` برابر `http`، `scheme` برابر `bearer`، شرح «توکن ۶۴ نویسه‌ای برگشتی از ورود؛ Authorization: Bearer <token>».

هدر `Authorization` از همین شرح می‌آید. کلید محتوای بدنه فقط `application/json` است. `parameters` روی operation نیست، پس هر هدر درخواستی دیگر در قرارداد فعلی تعریف نشده است. هدر پاسخ روی پاسخ‌های این operation نیست و در قرارداد فعلی تعریف نشده است.

## بدنه

`ModuleCatalogRequest` شیء است. کلید `required` در قرارداد فعلی تعریف نشده است. کلید `additionalProperties` هم در قرارداد فعلی تعریف نشده است.

| فیلد | قرارداد |
|---|---|
| `module_id` | `oneOf`: رشته با pattern برابر `^[1-9][0-9]*$` و `maxLength` برابر ۱۹، یا integer با `minimum` برابر ۱ و `format` برابر `int64`. شرح رشته: شناسه دقیق تا ۹۲۲۳۳۷۲۰۳۶۸۵۴۷۷۵۸۰۷؛ برای ایمنی BIGINT به‌شکل رشته ارسال شود. شرح integer: Exact JSON integer up to 9223372036854775807. Use a lossless JSON parser on a module-add response. |
| `after_id` | رشته با pattern برابر `^[1-9][0-9]*$` و `maxLength` برابر ۱۹. شرح: شناسه دقیق تا ۹۲۲۳۳۷۲۰۳۶۸۵۴۷۷۵۸۰۷؛ برای ایمنی BIGINT به‌شکل رشته ارسال شود |
| `limit` | integer با `minimum` برابر ۱، `maximum` برابر ۲۰۰، و `default` برابر ۱۰۰ |
| `status` | رشته با enum برابر `all`، `active`، `inactive`، و `default` برابر `all` |
| `context_area_code` | رشته با enum برابر `platform_panel` |

## پاسخ ۲۰۰

`ModuleCatalogResponse` شیء است و `required` برابر `data` است. `additionalProperties` روی این شیء در قرارداد فعلی تعریف نشده است.

`data` شیء است و `required` برابر `modules`، `total_count`، `has_more`، `next_after_id` است. `additionalProperties` روی `data` در قرارداد فعلی تعریف نشده است.

| فیلد | قرارداد |
|---|---|
| `modules` | آرایه از `ModuleCatalogItem` |
| `total_count` | رشته با pattern برابر `^(0\|[1-9][0-9]*)$` |
| `has_more` | boolean |
| `next_after_id` | `string` یا `null`، pattern برابر `^[1-9][0-9]*$`، `maxLength` برابر ۱۹. شرح: شناسه دقیق تا ۹۲۲۳۳۷۲۰۳۶۸۵۴۷۷۵۸۰۷؛ برای ایمنی BIGINT به‌شکل رشته ارسال شود |

`ModuleCatalogItem` شیء است، `additionalProperties: false`، و `required` این‌هاست: `module_id`، `module_code`، `module_name`، `description`، `category`، `parent_module_id`، `parent_module_code`، `parent_module_name`، `is_title`، `is_locked`، `isDeactive`، `isDelete`، `auto_grant_with_parent`، `reseller_grant_mode`، `store_grant_mode`، `status`.

| فیلد | قرارداد |
|---|---|
| `module_id` | رشته، pattern برابر `^[1-9][0-9]*$`، `maxLength` برابر ۱۹. شرح همان جملهٔ شناسهٔ BIGINT است |
| `module_code` | رشته. pattern و طول در قرارداد فعلی تعریف نشده است |
| `module_name` | رشته. pattern و طول در قرارداد فعلی تعریف نشده است |
| `description` | `string` یا `null`. شرح: متن ساده؛ حداکثر ۶۵۵۳۵ بایت UTF-8. null برای پاک‌کردن، حذف فیلد برای حفظ مقدار قبلی. مسیر یا مجوز اجرایی نیست. `x-maxUtf8Bytes` برابر ۶۵۵۳۵ |
| `category` | رشته با enum برابر `common` یا `specific` |
| `parent_module_id` | `string` یا `null`، pattern برابر `^[1-9][0-9]*$`، `maxLength` برابر ۱۹، با همان شرح BIGINT |
| `parent_module_code` | `string` یا `null`. pattern در قرارداد فعلی تعریف نشده است |
| `parent_module_name` | `string` یا `null`. pattern در قرارداد فعلی تعریف نشده است |
| `is_title` | boolean |
| `is_locked` | boolean |
| `isDeactive` | boolean |
| `isDelete` | boolean با enum برابر `false` |
| `auto_grant_with_parent` | boolean |
| `reseller_grant_mode` | رشته با enum برابر `manual` یا `auto` |
| `store_grant_mode` | رشته با enum برابر `manual` یا `auto` |
| `status` | رشته با enum برابر `active` یا `inactive` |

## خطا

برای وضعیت‌های زیر `content` و schema در operation نیست. شکل فیلدها در قرارداد فعلی تعریف نشده است. `description` همهٔ این ردیف‌ها یک جمله است: «خطای امن با code، message_fa، message_en و request_id.»

وضعیت‌ها: ۴۰۰، ۴۰۱، ۴۰۳، ۴۰۵، ۴۱۳، ۴۱۵، ۴۲۲، ۵۰۰، ۵۰۳.

وضعیت ۴۰۴ روی این operation نیست و در قرارداد فعلی تعریف نشده است.

## مثال

spec یک example برای بدنه دارد و example برای پاسخ ندارد. مثال پاسخ در قرارداد فعلی تعریف نشده است.

```json
{
  "limit": 100,
  "status": "all"
}
```

کلاس `ModulesApi` متد `get` دارد و همان `POST /api/v1/modules/get` را می‌پوشاند. نوع‌ها همان schemaٔ این سند است. صفحهٔ `/dashboard/modules` این متد را صدا می‌زند. انتقال، احراز، و خطا در کلاینت مرکزی می‌ماند. تصمیم معماری در [architecture.md](architecture.md) است. صفحه در [../applications/pages/modules.md](../applications/pages/modules.md) است. وضعیت هر دو سند Needs Review می‌ماند.

صفحهٔ اول بدون فیلتر بدنهٔ `{}` می‌فرستد. «فعال» فقط `{ "status": "active" }` و «غیرفعال» فقط `{ "status": "inactive" }` است. مقدار `all`، `limit`، `module_id`، و `context_area_code` فرستاده نمی‌شوند. اگر `has_more` درست باشد و `next_after_id` رشتهٔ تازه باشد، همان رشته به‌عنوان `after_id` صفحهٔ بعد را می‌گیرد. `afterId` ذخیره‌شده در پوسته بدنهٔ این get نیست. نمایش جدول جدا است: حداکثر ۱۰ ردیف، شمارهٔ ردیف از ۱ ادامه دارد، و `total_count` بزرگ‌تر صفحهٔ خالی نمی‌سازد. جست‌وجوی نام پارامتری به این بدنه اضافه نمی‌کند. ستون تخصیص فعال روی هر ردیف «-» است چون این پاسخ فیلد تعداد تخصیص ندارد. توضیح از `description` همان قلم است و get تازه‌ای نیست. کوئری با `staleTime` و `gcTime` برابر `Infinity` کش می‌شود. اگر بارگذاری بیش از ۱۵۰ میلی‌ثانیه بماند، اسکلت هشت ستون و ده ردیف می‌آید. خطا جملهٔ «دریافت ماژول‌ها انجام نشد.» است و فهرست خالی «ماژولی نیست» است.

## مرز

این operation فهرست تعریف کاتالوگ است. `moduleGrant`، `moduleGrantEdit`، و `moduleRevoke` عضویت و حق واگذاری‌اند و CRUD این کاتالوگ نیستند. `active_modules` روی فروشگاه نمایش عضویت است و این فهرست نیست. بدنهٔ `moduleAdd` در [module-add.md](module-add.md) و بدنهٔ `platformModuleFormOptionsGet` در [module-form-options.md](module-form-options.md) است. بدنهٔ `moduleEdit` در این سند نیست.
