# قرارداد storeCreate

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع، GET روی `https://api.joorweb.ir/openapi.json` بدون اعتبارنامه است. زمان پاسخ سرور `Date: Mon, 07 Dec 2026 15:35:19 GMT` است، یعنی ۱۹:۰۵:۱۹ آسیا/تهران (UTC+03:30). `Last-Modified` برابر `Mon, 07 Dec 2026 14:26:29 GMT` است، یعنی ۱۷:۵۶:۲۹ آسیا/تهران. `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` بود. شمار `paths` برابر ۸۷ بود. سرور spec همان `https://api.joorweb.ir` با شرح «محیط توسعه و آزمون جوروب» است.

این operation ساخت فروشگاه برای مشتری موجود است. فرم نمونهٔ صفحهٔ فروشگاه‌ها به این بدنه نگاشت نشده است. آن نگاشت در مستندات پیدا نشد.

## عملیات

| مورد | مقدار |
|---|---|
| `operationId` | `storeCreate` |
| method | `POST` |
| path | `/api/v1/stores` |
| tag | `Stores` |
| `x-contract-id` | `API-STORE-001` |
| summary | ساخت فروشگاه برای مشتری موجود — API-STORE-001 |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در این operation نیست |
| `requestBody.required` | `true` |
| محتوای درخواست | `application/json` با `StoreCreateRequest` |
| مثال operation | در مستندات پیدا نشد. نمونهٔ `x-tester` روی فیلد است و مثال کامل بدنه نیست |

`bearerAuth`: `type` برابر `http`، `scheme` برابر `bearer`، شرح «توکن ۶۴ نویسه‌ای برگشتی از ورود؛ Authorization: Bearer <token>».

شرح operation: «فروشگاه برای مشتری موجود نزد فروشنده ساخته می‌شود؛ حساب و رمز مشتری حفظ و مدیریت مستقل ایجاد می‌شود. اجراکننده فقط توکن می‌فرستد؛ رمز ورودی متعلق به مدیریت تازه است. داشتن store_create کافی نیست: حق واگذاری Area و ماژول‌های انتخابی و مدیریت تخصیص نیز بررسی می‌شود. کد محصول/پکیج داخل SQL حل می‌شود. شکست هر مرحله کل ساخت را برمی‌گرداند. خروجی فقط پس از commit؛ host_status=active وضعیت DB است. این عرضه برای آزمون توسعه است؛ امن‌سازی رمز مدیریت JOO-35 و بررسی آدرس/ورود مالک هنوز باقی‌اند. فاکتور/انقضا فعلاً معوق‌اند.»

`target_store_id` در این operation در مستندات پیدا نشد.

## درخواست

`StoreCreateRequest` شیء است و `additionalProperties: false` دارد.

| فیلد | الزام | قرارداد | نمونهٔ `x-tester` |
|---|---|---|---|
| `context_area_code` | اختیاری | رشته، `minLength` ۱، `maxLength` ۶۴، pattern برابر `^[a-z][a-z0-9_]*$`. نبود آن یعنی ناحیهٔ ورود | رشتهٔ خالی |
| `parent_store_id` | الزامی | integer با `minimum` ۱. pattern در این فیلد نیست | `"2"` در `x-tester`؛ نوع schema عدد است |
| `owner_customer_id` | الزامی | integer با `minimum` ۱. شرح نمونه: `user_customers.id`، نه شناسهٔ `users` | `"104"` در `x-tester` |
| `name` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۹۱ | «فروشگاه آزمایشی» |
| `unique_name` | الزامی | رشته، `minLength` ۱، `maxLength` ۶۳، pattern برابر `^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$` | `fixture-shop` |
| `owner_username` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۹۱ | `fixture_owner` |
| `owner_password` | الزامی | رشته، `minLength` ۱، `maxLength` ۱۰۲۴، `format` برابر `password`، `writeOnly` برابر `true` | متن نمونهٔ spec، نه رمز واقعی |
| `platform_product_code` | الزامی | رشته، `minLength` ۱، `maxLength` ۶۴ | `goods_store` |
| `module_package_code` | الزامی، مقدار می‌تواند `null` باشد | `type` برابر `["string","null"]`، `minLength` ۱، `maxLength` ۶۴ | `"null"` در `x-tester` |
| `grant_from_platform_product` | الزامی | boolean. شرح نمونه: `false` همراه پکیج `null` مجاز نیست | `true` |
| `store_type_code` | اختیاری | رشته با enum برابر `STORE_SHOP`، `DIRECT_RESELLER`، `RESELLER`، و `default` برابر `STORE_SHOP` | `STORE_SHOP` |
| `owner_can_delegate` | الزامی | boolean | `false` |

شرح فیلد `store_type_code`: «نوع Store؛ نبود آن رفتار قبلی فروشگاه عادی را حفظ می‌کند. نمایندگی مستقیم زیر فروشگاه پلتفرم و نمایندگی پایین‌تر زیر نمایندگی ساخته می‌شود؛ پنل پلتفرم قابل انتخاب نیست.»

این enum مال `PlatformStoresGetRequest` نیست. آنجا `store_type_code` pattern دارد و enum ندارد.

## پاسخ ۲۰۱

description: «فروشگاه و مدیریت مستقل پس از commit کامل ساخته شدند.»

`StoreCreateResponse` شیء است، `additionalProperties: false`، و `required` برابر `data` است. `data` شیء است، `additionalProperties: false`، و `required` برابر `store` است. `store` شیء است و `additionalProperties: false` دارد.

`required` شیء `store`: `store_id`، `parent_store_id`، `owner_customer_id`، `owner_user_id`، `owner_membership_id`، `store_name`، `platform_product_code`، `store_host`، `store_path`، `admin_host`، `admin_path`، `customer_host`، `customer_path`، `store_type_code`، `host_status`.

| فیلد | قرارداد |
|---|---|
| `store_id` | integer، `minimum` ۱ |
| `parent_store_id` | integer، `minimum` ۱ |
| `owner_customer_id` | integer، `minimum` ۱ |
| `owner_user_id` | integer، `minimum` ۱ |
| `owner_membership_id` | integer، `minimum` ۱ |
| `store_name` | رشته، `minLength` ۱ |
| `platform_product_code` | رشته، `minLength` ۱ |
| `store_host` | رشته، `minLength` ۱ |
| `store_path` | رشته، `minLength` ۱ |
| `admin_host` | رشته، `minLength` ۱ |
| `admin_path` | رشته، `minLength` ۱ |
| `customer_host` | رشته، `minLength` ۱ |
| `customer_path` | رشته، `minLength` ۱ |
| `store_type_code` | enum برابر `STORE_SHOP`، `DIRECT_RESELLER`، `RESELLER` |
| `reseller_host` | اختیاری. رشته، `minLength` ۱. شرح: فقط برای نمایندگی |
| `reseller_path` | اختیاری. رشته، `minLength` ۱. شرح: فقط برای نمایندگی |
| `host_status` | enum فقط `active`. شرح: فقط وضعیت نگاشت در دیتابیس؛ تضمین DNS/TLS یا آماده‌بودن پنل نیست. این فیلد فهرست وضعیت فروشگاه در `platformStoresGet` نیست |

`store_id` اینجا integer است. `store_id` در `PlatformStoreSummary` رشته با pattern برابر `^[1-9][0-9]{0,18}$` است. تصمیم تأییدشده، و این سند همچنان Needs Review است: این دو شناسهٔ همان فروشگاه‌اند. تبدیل عدد پاسخ به رشتهٔ فهرست فقط در مرز نگاشت انجام می‌شود و هویت را عوض نمی‌کند. این تبدیل، شناسه را به شناسهٔ عددی نمونهٔ `DemoDb` بدل نمی‌کند. schemaهای OpenAPI عوض نشده‌اند. شناسهٔ عضویت، `store_id` نیست.

مثال پاسخ در مستندات پیدا نشد.

## خطا

schemaٔ دارای `content` از `ErrorResponse` است: شیء، `additionalProperties: false`، `required` برابر `error`. شیء `error` هم `additionalProperties: false` است و `required` برابر `code`، `message`، `message_fa`، `message_en`، `request_id` است. هر پنج فیلد رشته‌اند. شرح `message`: پیام عمومی فارسی و جزئیات SQL و اعتبارنامه افشا نمی‌شود. شرح `message_fa`: همان مقدار `message`. شرح `request_id`: شناسهٔ پیگیری مطابق `X-Request-ID`.

| وضعیت | description | schema |
|---|---|---|
| ۴۰۰ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۰۱ | توکن یا نشست نامعتبر | `ErrorResponse` |
| ۴۰۳ | نداشتن مجوز ساخت، واگذاری یا محدوده مجاز | `ErrorResponse` |
| ۴۰۵ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۰۹ | تکرار نام/زیردامنه یا تعارض ثبت | `ErrorResponse` |
| ۴۱۳ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۱۵ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۲۲ | ورودی یا کد محصول/پکیج نامعتبر | `ErrorResponse` |
| ۵۰۰ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۵۰۳ | در مستندات پیدا نشد | در مستندات پیدا نشد |

کدهای خطای `error.code` در مستندات پیدا نشد.
