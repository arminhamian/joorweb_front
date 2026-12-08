# فهرست API

این سند فقط موجودی است. قرارداد تفصیلی هیچ operationی اینجا نیست. اولین ماژول برای سند تفصیلی بعدی، Authentication / Login است و در این تغییر نوشته نمی‌شود.

**verified backend fact.** منبع، GET روی `https://api.joorweb.ir/openapi.json` است. `openapi` برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` است. ۸۱ path و ۸۱ operation وجود دارد و method همه `POST` است.

## tagها

**verified backend fact.** آرایهٔ `tags` این نام‌ها را دارد: Authentication، Catalog، Access، Management، Customer Registration، Customer SMS Login.

**verified backend fact.** سه tag دیگر روی operationها هست و در آرایهٔ ریشه نیست: Goods، ModulePackages، Stores. ۶۱ operation فیلد `tags` ندارند. در جدول، جای tag آن‌ها خط تیره است. این خط تیره یک ماژول اعلام‌شده نیست و از روی path برایشان نام ماژول ساخته نشده است.

شرح tagهای ریشه، همان متن spec:

| tag | description |
|---|---|
| Authentication | ورود و دریافت نشست و دسترسی‌های مؤثر |
| Catalog | تعریف قابلیت‌های سامانه توسط سوپرادمین |
| Access | تخصیص و مدیریت دسترسی اعضای مدیریتی |
| Management | ساخت همکار، راه‌اندازی اولیه و ثبت یکپارچهٔ دسترسی همکار موجود؛ با مجوز واقعی اجراکننده |
| Customer Registration | ثبت‌نام پیامکی مشتری؛ درخواست و تأیید کد به‌تنهایی حساب ایجاد نمی‌کنند. |
| Customer SMS Login | ورود پیامکی مشتری موجود بدون رمز؛ حساب تازه ساخته نمی‌شود. |

## نیاز احراز

ستون auth یکی از سه مقدار زیر است. معنی‌شان در [authentication-security.md](authentication-security.md) است.

| مقدار ستون | شمار | برچسب |
|---|---|---|
| `bearerAuth` | ۳۰ | **verified backend fact.** Bearer صریح. `security` برابر `[{"bearerAuth":[]}]` |
| `security: []` | ۸ | **verified backend fact.** `security: []` صریح. جدا از ردیف `security absent` |
| `security absent` | ۴۳ | **verified backend fact.** فیلد operation نیست و `security` ریشه نیست، پس `bearerAuth` به ارث نمی‌رسد. الزام منتشرشده: هیچ / not specified. این ردیف Bearer نیست. زمان اجرا **PENDING BACKEND CONFIRMATION** است |

کلید `401` یا `403` الزام احراز را ثابت نمی‌کند و ستون auth را به `bearerAuth` عوض نمی‌کند. ردیف‌های `security absent` از هشت ردیف `security: []` جدا می‌مانند. همان شمارها در [authentication-security.md](authentication-security.md) و [api-client-standards.md](api-client-standards.md) است.

## وضعیت مستند

`authLogin` تنها عضو tag برابر Authentication است. قراردادش در [auth-login.md](auth-login.md) است. GET مورخ ۲۰۲۶-۱۲-۰۲ ساعت ۱۹:۱۳:۴۲ آسیا/تهران همان `openapi` `3.1.1` و همان `info.version` این فهرست را برگرداند. برای بقیه، وضعیت «فقط فهرست» است.

## موجودی

| tag | operationId | method | path | auth | summary | وضعیت مستند |
|---|---|---|---|---|---|---|
| Authentication | `authLogin` | POST | `/api/v1/auth/login` | security: [] | ورود کاربر — API-AUTH-001 | قرارداد در [auth-login.md](auth-login.md). نسخهٔ spec با این فهرست یکی بود |
| Catalog | `moduleAdd` | POST | `/api/v1/modules/add` | bearerAuth | افزودن تعریف ماژول — Private · فقط سوپرادمین — API-CATALOG-001 | قرارداد در [module-add.md](module-add.md). Needs Review |
| Catalog | `moduleEdit` | POST | `/api/v1/modules/edit` | bearerAuth | ویرایش تعریف ماژول — Private · فقط سوپرادمین — API-CATALOG-004 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Catalog | `moduleCatalogGet` | POST | `/api/v1/modules/get` | bearerAuth | فهرست کاتالوگ ماژول‌ها — فقط سوپرادمین | قرارداد در [module-catalog-get.md](module-catalog-get.md). Needs Review |
| Access | `areaGrant` | POST | `/api/v1/areas/grant` | bearerAuth | اعطای حق ورود به Area — API-ACCESS-004 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Access | `moduleGrant` | POST | `/api/v1/modules/grant` | bearerAuth | تخصیص مستقیم ماژول — API-ACCESS-001 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Access | `moduleGrantEdit` | POST | `/api/v1/modules/grant-edit` | bearerAuth | ویرایش حق واگذاری ماژول — API-ACCESS-006 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Access | `moduleRevoke` | POST | `/api/v1/modules/revoke` | bearerAuth | لغو تخصیص ماژول — API-ACCESS-002 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Management | `managementAccessSave` | POST | `/api/v1/management/access/save` | bearerAuth | ثبت یکپارچهٔ دسترسی همکار موجود — API-MANAGEMENT-002 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Management | `managementCreate` | POST | `/api/v1/management/add` | bearerAuth | ساخت همکار و راه‌اندازی حق ورود — API-MANAGEMENT-001 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer Registration | `customerSmsRequest` | POST | `/api/v1/customers/register/otp/request` | security: [] | درخواست کد پیامکی مشتری — API-CUSTOMER-002 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer Registration | `customerSmsVerify` | POST | `/api/v1/customers/register/otp/verify` | security: [] | تأیید کد پیامکی مشتری — API-CUSTOMER-003 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer Registration | `customerPasswordRegister` | POST | `/api/v1/customers/register/password` | security: [] | ثبت‌نام مشتری بدون پیامک — API-CUSTOMER-004 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer Registration | `customerSmsRegister` | POST | `/api/v1/customers/register/sms` | security: [] | ثبت نام نهایی مشتری با پیامک — API-CUSTOMER-001 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer SMS Login | `customerSmsLoginRequest` | POST | `/api/v1/customers/login/otp/request` | security: [] | درخواست کد ورود پیامکی مشتری — API-CUSTOMER-005 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer SMS Login | `customerSmsLoginVerify` | POST | `/api/v1/customers/login/otp/verify` | security: [] | تأیید کد ورود پیامکی مشتری — API-CUSTOMER-006 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Customer SMS Login | `customerSmsLogin` | POST | `/api/v1/customers/login/sms` | security: [] | ورود نهایی مشتری با پیامک — API-CUSTOMER-007 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Goods | `goodsAdd` | POST | `/api/v1/goods/add` | bearerAuth | افزودن کالا با گزینه‌ها، ویژگی‌ها و قیمت‌ها — API-GOODS-001 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| ModulePackages | `modulePackageSave` | POST | `/api/v1/module-packages/save` | bearerAuth | ساخت و ویرایش پکیج ماژول فروشگاه — API-PACKAGE-001 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| Stores | `storeCreate` | POST | `/api/v1/stores` | bearerAuth | ساخت فروشگاه برای مشتری موجود — API-STORE-001 | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `actionGet` | POST | `/api/v1/actions/get` | security absent | راهنمای اکشن نسخه‌دار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformAttributeDefinitionAdd` | POST | `/api/v1/attributes/add` | bearerAuth | افزودن تعریف ویژگی مرکزی | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformAttributeDefinitionGet` | POST | `/api/v1/attributes/get` | bearerAuth | خواندن تعریف ویژگی مرکزی | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `attributeValueSchemasGet` | POST | `/api/v1/attributes/value-schemas/get` | bearerAuth | خواندن قالب‌های مقدار اتریبیوت در پنل پلتفرم | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `formGet` | POST | `/api/v1/forms/get` | security absent | تعریف مستقل فرم | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `formList` | POST | `/api/v1/forms/list` | security absent | فهرست فرم‌های نسخه‌دار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `formLoad` | POST | `/api/v1/forms/load` | security absent | بارگذاری فرم و داده اولیه مجاز | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `formOptions` | POST | `/api/v1/forms/options` | security absent | گزینه‌های وابسته و جست‌وجوی محدود | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `goodsAttributesGet` | POST | `/api/v1/goods/attributes/get` | bearerAuth | قرارداد ویژگی‌های استاندارد | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `goodsCategoriesGet` | POST | `/api/v1/goods/categories/get` | bearerAuth | دسته‌های مرکزی قابل انتخاب | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-009` | POST | `/api/v1/goods/collections/join` | security absent | عضویت کالکشن | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-010` | POST | `/api/v1/goods/collections/leave` | security absent | خروج از کالکشن | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-007` | POST | `/api/v1/goods/collections/save` | security absent | ذخیرهٔ کالکشن | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-008` | POST | `/api/v1/goods/collections/state` | security absent | وضعیت کالکشن | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-004` | POST | `/api/v1/goods/components/state` | security absent | وضعیت واحد یا قیمت | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-002` | POST | `/api/v1/goods/get` | security absent | خواندن کالا | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-005` | POST | `/api/v1/goods/groups/save` | security absent | ذخیرهٔ گروه | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-006` | POST | `/api/v1/goods/groups/state` | security absent | وضعیت گروه | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `goodsPrerequisitesGet` | POST | `/api/v1/goods/prerequisites/get` | bearerAuth | پیش‌نیازهای جاری کالا | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-001` | POST | `/api/v1/goods/save` | security absent | ذخیرهٔ کالا | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `goodsSelectionAdd` | POST | `/api/v1/goods/selections/add` | bearerAuth | انتخاب دسته و ویژگی برای فروشگاه | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-003` | POST | `/api/v1/goods/state` | security absent | وضعیت کالا | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-014` | POST | `/api/v1/goods/tags/assign` | security absent | تخصیص تگ | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-012` | POST | `/api/v1/goods/tags/save` | security absent | ذخیرهٔ تگ | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-013` | POST | `/api/v1/goods/tags/state` | security absent | وضعیت تگ | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-CATALOG-011` | POST | `/api/v1/goods/taxonomy/get` | security absent | درخت کاتالوگ | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-009` | POST | `/api/v1/inventory/documents/cancel` | security absent | لغو پیش‌نویس انبار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-007` | POST | `/api/v1/inventory/documents/get` | security absent | خواندن سند انبار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-008` | POST | `/api/v1/inventory/documents/post` | security absent | قطعی سند انبار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-006` | POST | `/api/v1/inventory/documents/save` | security absent | ذخیرهٔ سند انبار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-010` | POST | `/api/v1/inventory/fiscal-years/add` | security absent | دورهٔ انبار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-011` | POST | `/api/v1/inventory/get` | security absent | موجودی | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-003` | POST | `/api/v1/inventory/identities/add` | security absent | هویت کالا | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-004` | POST | `/api/v1/inventory/packages/pack` | security absent | بستن عدل | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-005` | POST | `/api/v1/inventory/packages/unpack` | security absent | بازکردن عدل | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-013` | POST | `/api/v1/inventory/reconcile` | security absent | تطبیق موجودی | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-012` | POST | `/api/v1/inventory/scan` | security absent | اسکن | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-002` | POST | `/api/v1/inventory/warehouses/ensure-default` | security absent | انبار پیش‌فرض | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-INVENTORY-001` | POST | `/api/v1/inventory/warehouses/save` | security absent | ذخیرهٔ انبار | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-007` | POST | `/api/v1/orders/cancel` | security absent | لغو سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-005` | POST | `/api/v1/orders/checkout/check` | security absent | آمادگی سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-006` | POST | `/api/v1/orders/customer/link` | security absent | اتصال سبد مهمان | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-008` | POST | `/api/v1/orders/delivery/save` | security absent | ارسال سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-004` | POST | `/api/v1/orders/events/get` | security absent | رخداد سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-003` | POST | `/api/v1/orders/get` | security absent | جزئیات سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-002` | POST | `/api/v1/orders/list` | security absent | فهرست سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-001` | POST | `/api/v1/orders/save` | security absent | ذخیرهٔ سبد | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-009` | POST | `/api/v1/orders/settings/get` | security absent | خواندن تنظیم سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-010` | POST | `/api/v1/orders/settings/save` | security absent | ذخیرهٔ تنظیم سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `API-P1-ORDER-011` | POST | `/api/v1/orders/state/save` | security absent | تغییر مرکزی وضعیت سفارش | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformDashboardGet` | POST | `/api/v1/platform/dashboard/get` | bearerAuth | خواندن داشبورد شبکهٔ پلتفرم | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformCategoryAttributeTemplateGet` | POST | `/api/v1/platform/goods/categories/attribute-template/get` | bearerAuth | خواندن الگو و ویژگی‌ها | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformCategoryAttributeTemplateSave` | POST | `/api/v1/platform/goods/categories/attribute-template/save` | bearerAuth | ذخیرهٔ رابطهٔ ویژگی | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformGoodsCategoriesGet` | POST | `/api/v1/platform/goods/categories/get` | bearerAuth | فهرست و جزئیات دستهٔ مرکزی پلتفرم | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformGoodsCategoriesSave` | POST | `/api/v1/platform/goods/categories/save` | bearerAuth | افزودن و ویرایش دستهٔ مرکزی پلتفرم | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformGoodsCategoriesState` | POST | `/api/v1/platform/goods/categories/state` | bearerAuth | فعال‌سازی یا غیرفعال‌سازی دستهٔ مرکزی | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformModuleFormOptionsGet` | POST | `/api/v1/platform/modules/form-options/get` | bearerAuth | گزینه‌های فرم افزودن ماژول | قرارداد در [module-form-options.md](module-form-options.md). Needs Review |
| — | `platformStoreCatalogSelectionAdd` | POST | `/api/v1/platform/stores/catalog/selections/add` | bearerAuth | افزودن انتخاب‌های کاتالوگ فروشگاه مقصد | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `platformStoreCatalogSelectionGet` | POST | `/api/v1/platform/stores/catalog/selections/get` | bearerAuth | خواندن انتخاب‌های کاتالوگ فروشگاه مقصد | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `workflowGet` | POST | `/api/v1/workflows/get` | bearerAuth | دریافت قرارداد نسخه‌دار فرآیند | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |
| — | `workflowList` | POST | `/api/v1/workflows/list` | bearerAuth | فهرست فرآیندهای قابل دریافت | فقط فهرست؛ قرارداد تفصیلی نوشته نشده است |

## پیوندها

لایه و تصمیم‌ها در [README.md](README.md) و [decisions/README.md](decisions/README.md) هستند. این فهرست را سند ماژول بعدی باریک‌تر نمی‌کند و operationی به آن اضافه نمی‌شود مگر اینکه در نسخهٔ بعدی همین OpenAPI باشد.
