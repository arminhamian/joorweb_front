# قرارداد moduleRevoke

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع، همان GET مورخ ۷ دسامبر ۲۰۲۶ ساعت ۱۹:۰۵:۱۹ آسیا/تهران روی `https://api.joorweb.ir/openapi.json` است. `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` بود.

این operation لغو دسترسی یک همکار به قابلیت‌های مشخص است. حذف تعریف کاتالوگ نیست. operation حذف تعریف در این استخراج نیست. دکمهٔ «لغو» روی جدول تخصیص نمونهٔ جزئیات فروشگاه به این بدنه نگاشت نشده است. آن نگاشت در مستندات پیدا نشد. صفحهٔ کاتالوگ در [../applications/pages/modules.md](../applications/pages/modules.md) است.

## عملیات

| مورد | مقدار |
|---|---|
| `operationId` | `moduleRevoke` |
| method | `POST` |
| path | `/api/v1/modules/revoke` |
| tag | `Access` |
| `x-contract-id` | `API-ACCESS-002` |
| summary | لغو تخصیص ماژول — API-ACCESS-002 |
| security | `[{"bearerAuth":[]}]` |
| `parameters` | در این operation نیست |
| `requestBody.required` | `true` |

شرح می‌گوید شناسهٔ عضویت مقصد و فهرست کدهای ماژول فرستاده می‌شود. دامنه، نام کاربری، رمز، و فروشگاه اجراکننده ورودی نیستند. داشتن خود ماژول یا حق واگذاری آن شرط لغو نیست. سوپرادمین فقط در نشست معتبر پنل پلتفرم استثنای سراسری دارد.

`target_store_id` در درخواست در مستندات پیدا نشد.

## درخواست

`ModuleRevokeRequest`، `additionalProperties: false`.

| فیلد | الزام | قرارداد |
|---|---|---|
| `context_area_code` | اختیاری | رشته، طول ۱ تا ۶۴، pattern برابر `^[a-z][a-z0-9_]*$` |
| `target_membership_id` | الزامی | integer، `minimum` ۱ |
| `module_codes` | الزامی | آرایه، `minItems` ۱. هر قلم رشته، طول ۱ تا ۶۴، pattern برابر `^\S(?:.*\S)?$` |
| `target_area_code` | اختیاری | رشته، طول ۱ تا ۶۴، pattern برابر `^[a-z][a-z0-9_]*$` |

مثال:

```json
{
  "target_membership_id": 1000,
  "module_codes": ["goods_add"]
}
```

## پاسخ ۲۰۰

description: «لغو موفق پس از commit؛ تغییر تازه changed=true، لغو قبلی یا نبود گرنت changed=false.»

`ModuleRevokeResponse` همان شکل `ModuleGrantResponse` است: `data.modules` آرایه‌ای از `ModuleAccessRow`. فیلدهای ردیف در [module-grant.md](module-grant.md) است و اینجا تکرار نمی‌شود. `store_id` ردیف integer است و مال عضویت است. با هویت رشته‌ای فروشگاه در `platformStoresGet` یکی گرفته نمی‌شود. منبع `target_membership_id` در مستندات پیدا نشد و اینجا حدس زده نمی‌شود.

مثال پاسخ در مستندات پیدا نشد.

## خطا

| وضعیت | description | schema |
|---|---|---|
| ۴۰۰ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۰۱ | نشست ورود معتبر لازم است | `ErrorResponse` |
| ۴۰۳ | عضویت مشتری یا نبود مجوز module_access_manage یا محدوده نامجاز | `ErrorResponse` |
| ۴۰۵ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۱۳ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۱۵ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۴۲۲ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۵۰۰ | در مستندات پیدا نشد | در مستندات پیدا نشد |
| ۵۰۳ | در مستندات پیدا نشد | در مستندات پیدا نشد |

وضعیت ۴۰۹ روی این operation در مستندات پیدا نشد.
