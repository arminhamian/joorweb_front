# قرارداد moduleGrant و moduleGrantEdit

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع، همان GET مورخ ۷ دسامبر ۲۰۲۶ ساعت ۱۹:۰۵:۱۹ آسیا/تهران روی `https://api.joorweb.ir/openapi.json` است. `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` بود.

این دو operation تخصیص و ویرایش حق واگذاری برای عضویت مدیریتی‌اند. افزودن یا ویرایش تعریف کاتالوگ نیستند. آن دو در فهرست OpenAPI با `moduleAdd` و `moduleEdit` جدا هستند. قرارداد `moduleAdd` در [module-add.md](module-add.md) است. قرارداد تفصیلی `moduleEdit` در این استخراج نوشته نشده است. ویرایش رکورد فروشگاه، تعلیق فروشگاه، و فعال‌سازی فروشگاه در مستندات پیدا نشد. لغو در [module-revoke.md](module-revoke.md) است. صفحهٔ کاتالوگ در [../applications/pages/modules.md](../applications/pages/modules.md) است.

## moduleGrant

| مورد | مقدار |
|---|---|
| `operationId` | `moduleGrant` |
| method | `POST` |
| path | `/api/v1/modules/grant` |
| tag | `Access` |
| `x-contract-id` | `API-ACCESS-001` |
| summary | تخصیص مستقیم ماژول — API-ACCESS-001 |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در این operation نیست |
| `requestBody.required` | `true` |

شرح می‌گوید قابلیت مشخص را به همکار می‌دهد. ورودی، شناسهٔ عضویت مقصد، فهرست کدها، و حق واگذاری است. دامنه، رمز، و فروشگاه اجراکننده ورودی نیستند. سوپرادمین فقط در نشست معتبر پنل پلتفرم استثنای سراسری دارد. تکرار مجوز فعال همسان تغییری نمی‌دهد. مجوز لغوشده احیا نمی‌شود. کل فهرست اتمیک است.

`target_store_id` در درخواست در مستندات پیدا نشد. `store_id` فقط در ردیف پاسخ است و integer است، نه رشتهٔ `PlatformStoreSummary`.

### درخواست

`ModuleGrantRequest`، `additionalProperties: false`.

| فیلد | الزام | قرارداد |
|---|---|---|
| `context_area_code` | اختیاری | رشته، طول ۱ تا ۶۴، pattern برابر `^[a-z][a-z0-9_]*$` |
| `target_membership_id` | الزامی | integer، `minimum` ۱. شرح: `users_stores.id`، نه `user_id` |
| `module_codes` | الزامی | آرایه، `minItems` ۱. هر قلم رشته، طول ۱ تا ۶۴، pattern برابر `^\S(?:.*\S)?$` |
| `can_delegate` | الزامی | boolean |
| `target_area_code` | اختیاری | رشته، طول ۱ تا ۶۴، pattern برابر `^[a-z][a-z0-9_]*$` |

مثال درخواست:

```json
{
  "target_membership_id": 1000,
  "module_codes": ["goods_add"],
  "can_delegate": false
}
```

### پاسخ ۲۰۰

description: «تخصیص موفق و commit شده؛ تکرار همسان changed=false است.»

`ModuleGrantResponse`، `required` برابر `data`. `data`، `required` برابر `modules`. هر قلم `ModuleAccessRow` است و `additionalProperties: false` دارد.

`required` ردیف: `grant_id`، `users_stores_id`، `store_id`، `module_id`، `module_code`، `status`، `can_delegate`، `changed`، `outcome`، `message_fa`، `message_en`.

| فیلد | قرارداد |
|---|---|
| `grant_id` | integer یا `null`، `minimum` ۱ |
| `users_stores_id` | integer، `minimum` ۱ |
| `store_id` | integer، `minimum` ۱ |
| `module_id` | integer، `minimum` ۱ |
| `module_code` | رشته |
| `status` | enum برابر `active`، `revoked`، `not_granted` |
| `can_delegate` | boolean یا `null` |
| `changed` | boolean |
| `outcome` | enum برابر `granted`، `already_granted`، `revoked`، `already_revoked`، `not_granted` |
| `message_fa` | رشته |
| `message_en` | رشته |

مثال پاسخ در مستندات پیدا نشد.

### خطا

`401`، `403`، و `409` با `ErrorResponse` هستند. همان شکل در [store-create.md](store-create.md) آمده و اینجا تکرار schema نیست.

| وضعیت | description | schema |
|---|---|---|
| ۴۰۰ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۰۱ | نشست ورود معتبر لازم است | `ErrorResponse` |
| ۴۰۳ | عضویت مشتری، نبود module_access_manage، محدوده نامجاز یا نبود حق واگذاری | `ErrorResponse` |
| ۴۰۵ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۰۹ | مجوز قبلی لغوشده یا حق واگذاری قبلی ناسازگار؛ احیا و ویرایش در این متد نیست | `ErrorResponse` |
| ۴۱۳ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۱۵ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۲۲ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۵۰۰ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۵۰۳ | در مستندات پیدا نشد | در مستندات پیدا نشد |

## moduleGrantEdit

این operation ویرایش فروشگاه نیست.

| مورد | مقدار |
|---|---|
| `operationId` | `moduleGrantEdit` |
| method | `POST` |
| path | `/api/v1/modules/grant-edit` |
| tag | `Access` |
| `x-contract-id` | `API-ACCESS-006` |
| summary | ویرایش حق واگذاری ماژول — API-ACCESS-006 |
| security | `[{"bearerAuth":[]}]` |
| `requestBody.required` | `true` |

درخواست `ModuleGrantEditRequest` همان فیلدهای `moduleGrant` را دارد: الزامی `target_membership_id`، `module_codes`، `can_delegate`؛ اختیاری `context_area_code` و `target_area_code`. شرح می‌گوید مجوز تازه نمی‌سازد و مجوز لغوشده را احیا نمی‌کند.

مثال:

```json
{
  "target_membership_id": 103,
  "module_codes": ["order_list", "order_detail"],
  "can_delegate": false
}
```

پاسخ ۲۰۰: `data.modules` از `ModuleGrantEditRow`. `store_id` integer و `minimum` ۱ است. `status` enum فقط `active`. `can_delegate` boolean. `outcome` enum برابر `delegation_updated` و `delegation_unchanged`. `grant_id` integer با `minimum` ۱ است و `null` در این ردیف نیست.

خطای ۴۰۹ description: «گرنت مفقود یا لغوشده است؛ ویرایش ایجاد یا احیا نمی‌کند» و schema برابر `ErrorResponse` است. ۴۰۱ و ۴۰۳ هم `ErrorResponse` دارند. description ۴۰۳: «عضویت مشتری، نبود module_access_manage، محدوده نامجاز یا نبود حق واگذاری.» بدنهٔ ۴۰۰، ۴۰۵، ۴۱۳، ۴۱۵، ۴۲۲، ۵۰۰، و ۵۰۳ در مستندات پیدا نشد.
