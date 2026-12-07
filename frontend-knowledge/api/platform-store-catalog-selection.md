# قرارداد انتخاب کاتالوگ فروشگاه

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

منبع، همان GET مورخ ۷ دسامبر ۲۰۲۶ ساعت ۱۹:۰۵:۱۹ آسیا/تهران روی `https://api.joorweb.ir/openapi.json` است. `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` بود.

این دو operation انتخاب دسته و ویژگی کاتالوگ برای فروشگاه مقصد هستند. فهرست فروشگاه، جزئیات پایه، ساخت، ویرایش، تعلیق، فعال‌سازی، و لغو تخصیص ماژول نیستند. صفحهٔ فروشگاه‌ها و جزئیات فروشگاه آن‌ها را صدا نمی‌زنند.

هر دو `security` برابر `[{"bearerAuth":[]}]` دارند. `parameters` روی operation نیست. `requestBody.required` برابر `true` است. `target_store_id` در هر دو رشته است با pattern برابر `^[1-9][0-9]{0,18}(?![\s\S])` و شرح «Positive signed BIGINT as a decimal string.» این همان رشتهٔ `store_id` فهرست است فقط اگر مقدار ردیف همین pattern را داشته باشد. تبدیل به integer در این schema نیست.

## platformStoreCatalogSelectionGet

| مورد | مقدار |
|---|---|
| `operationId` | `platformStoreCatalogSelectionGet` |
| method | `POST` |
| path | `/api/v1/platform/stores/catalog/selections/get` |
| `x-api-ref` | `API-PLATFORM-STORE-002` |
| summary | خواندن انتخاب‌های کاتالوگ فروشگاه مقصد |
| tag | در operation نیست |

شرح: «شناسهٔ فروشگاه مقصد را از فهرست فروشگاه‌ها بگیرید. بدون category_id دسته‌ها و با آن ویژگی‌های دسته و وضعیت انتخاب، پیشنهاد و الزام آن‌ها برمی‌گردند.»

`PlatformStoreCatalogSelectionGetRequest`، `required` فقط `target_store_id`.

| فیلد | الزام | قرارداد |
|---|---|---|
| `target_store_id` | الزامی | رشته با pattern بالا |
| `category_id` | اختیاری | رشته با همان pattern |
| `after_id` | اختیاری | رشته با همان pattern |
| `limit` | اختیاری | integer، `minimum` ۱، `maximum` ۱۰۰، `default` ۵۰ |

مثال:

```json
{
  "target_store_id": "125",
  "category_id": "42",
  "limit": 50
}
```

پاسخ ۲۰۰ schema دارد و description برابر «خواندن انتخاب‌های کاتالوگ فروشگاه مقصد» است. `data` یک `oneOf` از دو شیء است. هر دو `additionalProperties: false` دارند و `required` برابر `target_store_id`، `category_id`، `items`، `next_after_id` است.

شاخهٔ بدون دسته: `category_id` نوع `null` است. قلم `items` فیلدهای الزامی `id`، `title`، `label`، `is_selected` را دارد. `id` رشته با همان pattern است. `title` و `label` رشته‌اند. `is_selected` boolean است.

شاخهٔ با دسته: `category_id` رشته با همان pattern است. قلم `items` علاوه بر چهار فیلد بالا، `is_suggested` و `is_required` از نوع boolean را الزامی دارد.

`next_after_id` در هر دو شاخه `anyOf` رشته با همان pattern، یا `null` است. `has_more` در این پاسخ در مستندات پیدا نشد.

خطاها schema ندارند. descriptionها: ۴۰۰ Malformed JSON، ۴۰۱ Valid management session required، ۴۰۳ Platform role or active capability required، ۴۰۴ Target shop outside permitted scope or missing، ۴۰۵ POST required، ۴۱۳ Body exceeds the operation limit، ۴۱۵ JSON request required، ۴۲۲ Invalid input or unavailable category، ۵۰۰ Safe internal error. وضعیت ۵۰۳ در این operation در مستندات پیدا نشد.

## platformStoreCatalogSelectionAdd

| مورد | مقدار |
|---|---|
| `operationId` | `platformStoreCatalogSelectionAdd` |
| method | `POST` |
| path | `/api/v1/platform/stores/catalog/selections/add` |
| `x-api-ref` | `API-PLATFORM-STORE-003` |
| summary | افزودن انتخاب‌های کاتالوگ فروشگاه مقصد |
| tag | در operation نیست |

شرح: «دسته و ویژگی‌های انتخابی در یک تراکنش به فروشگاه مقصد اضافه می‌شوند. ویژگی الزامی باید از قبل انتخاب شده باشد یا در همین بدنه قرار بگیرد.»

`required`: `target_store_id`، `category_id`، `attribute_ids`.

| فیلد | قرارداد |
|---|---|
| `target_store_id` | رشته با pattern بالا |
| `category_id` | رشته با pattern بالا |
| `attribute_ids` | آرایه، `maxItems` ۱۰۰۰، `uniqueItems` برابر `true`. هر قلم رشته با pattern بالا. `minItems` در مستندات پیدا نشد |

مثال:

```json
{
  "target_store_id": "125",
  "category_id": "42",
  "attribute_ids": ["17", "18"]
}
```

پاسخ ۲۰۰: `data` شیء است، `additionalProperties: false`، و `required` برابر `target_store_id`، `category_id`، `attribute_ids` است. دو شناسه رشته با pattern بالا هستند. `attribute_ids` آرایه با `maxItems` ۱۰۰۰ است و قلم‌ها همان pattern را دارند.

خطاها schema ندارند. descriptionها همان خواندن هستند، به‌علاوهٔ ۴۰۹ Inactive target or selection conflict و ۵۰۳ Retryable write contention.
