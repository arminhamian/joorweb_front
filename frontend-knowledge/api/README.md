# API

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

**مشاهدهٔ ۹ دسامبر ۲۰۲۶، بدون بازشماری فیلدبه فیلد.** GET فقط‌خواندنی `https://api.joorweb.ir/openapi.json` نسخهٔ `1.30.0-platform-stores-v12` را برگرداند: `openapi` برابر `3.1.1`، ۸۸ path، ۸۸ operation، method همه `POST`. هدر `Date` این GET ضبط نشد. جدول [api-catalog.md](api-catalog.md) هنوز متن ۷ دسامبر و نسخهٔ `1.29.0-phase1-order-state-cod-module-catalog-a1` است و ۸۲ ردیف `POST` دارد، در حالی که یادداشت همان فایل از ۸۷ path می‌گوید و می‌گوید جدول کامل بازشماری نشده است. اختلاف ۵ ردیف بین آن یادداشت و جدول، Unknown است. شش `operationId` در spec ۹ دسامبر در جدول نیستند. شرح در همان فایل است. این پاراگراف هیچ سندی را Approved نمی‌کند.

این پوشه مرجع مرکزی مستندات API داخل `frontend-knowledge` است. نام فایل‌ها با قرارداد همین درخت یکی است: حروف کوچک و خط تیره، مانند `architecture/frontend-architecture.md`. جدول آخر، نام هر سند را با نقش درخواستی‌اش جفت می‌کند.

## هدف

**approved frontend decision.** فرانت‌اند یک لایهٔ مرکزی API دارد. این پوشه قانون همان لایه، مرز آن با قرارداد بک‌اند، و فهرست عملیات منتشرشده را نگه می‌دارد تا سندهای بعدی قرارداد را از روی کد فرانت حدس نزنند.

## دامنه

در دامنهٔ این پوشه:

- پیکربندی مرکزی، کلاینت، ساخت درخواست، پردازش پاسخ، خطای مرکزی، و قواعد نوع‌داده.
- طرح امنیت هدف برای نشست.
- فهرست عملیات، همان‌طور که در OpenAPI ثبت شده است.

بیرون از دامنه:

- پیاده‌سازی BFF و کوکی. قرارداد `authLogin` در [auth-login.md](auth-login.md) است و آن معماری را پیاده‌شده اعلام نمی‌کند.
- پیاده‌سازی، نصب وابستگی، و انتخاب بستهٔ کلاینت.
- رفتار برنامهٔ فعلی. آدرسی که فقط در کد فرانت باشد قرارداد بک‌اند نیست.

**verified backend fact.** منبع قرارداد، OpenAPI عمومی است. صفحهٔ `https://api.joorweb.ir/docs` به `https://api.joorweb.ir/openapi.json` پیوند می‌دهد. هر دو نشانی با GET خوانده شده‌اند. قطعهٔ `#/Authentication/authLogin` منبع HTTP جداگانه‌ای نیست؛ در همین سند `operationId` برابر `authLogin` است.

| فیلد | مقدار |
|---|---|
| `openapi` | `3.1.1` |
| `info.title` | `Joorweb API v1` |
| `info.version` | `1.29.0-phase1-order-state-cod-module-catalog-a1` |
| تعداد `paths` در GET مورخ ۲۰۲۶-۱۲-۰۲ | ۸۱ |
| تعداد `paths` در GET مورخ ۲۰۲۶-۱۲-۰۷ ساعت ۱۸:۱۶ آسیا/تهران | ۸۷. جدول فهرست در این تغییر بازشماری نشده است |
| تعداد `paths` در GET مورخ ۲۰۲۶-۱۲-۰۷ ساعت ۱۹:۰۵ آسیا/تهران | ۸۷. همان نسخه. جدول دوباره بازشماری نشده است |
| method همهٔ operationها | `POST` |

## سلسله‌مراتب

1. [decisions/README.md](decisions/README.md) فهرست APPROVED و PENDING است. سندهای دیگر این دو فهرست را جابه‌جا نمی‌کنند.
2. [architecture.md](architecture.md) لایه‌ها را جدا می‌کند و کد ندارد.
3. [api-client-standards.md](api-client-standards.md)، [request-response-standards.md](request-response-standards.md) و [error-handling.md](error-handling.md) قاعدهٔ لایهٔ مرکزی‌اند.
4. [authentication-security.md](authentication-security.md)، [token-and-session-lifecycle.md](token-and-session-lifecycle.md) و [environments.md](environments.md) امنیت هدف و محیط را جدا از جزئیات فیلد Login نگه می‌دارند. فیلدها در [auth-login.md](auth-login.md) هستند.
5. [api-catalog.md](api-catalog.md) فهرست است و برای `authLogin` به همان سند قرارداد پیوند می‌دهد.

هر موضوع یک سند صاحب دارد. سندهای دیگر به همان سند پیوند می‌دهند.

## معماری فرانت‌اند در برابر قرارداد بک‌اند

**verified backend fact.** قرارداد بک‌اند همین OpenAPI است.

**approved frontend decision.** لایهٔ مرکزی همین قرارداد را مصرف می‌کند. صفحه و UI درخواست HTTP نمی‌سازند.

**proposed architecture.** «لایهٔ مرکزی» در این پوشه یک محل معماری است. [frontend-architecture.md](../architecture/frontend-architecture.md) در بخش ۲.۴ بستهٔ جداگانهٔ `api-client` را به تعویق انداخته است. این پوشه آن تعویق را برنمی‌دارد و بسته‌ای معرفی نمی‌کند.

بخش ۹.۲ در [frontend-rules.md](../frontend-rules.md) انتخاب بستهٔ کلاینت را Open گذاشته است. آن فایل در این تغییر دست نخورده است.

## برچسب ادعا

- **verified backend fact.** در OpenAPI یا صفحهٔ عمومی مستندات دیده شده است.
- **approved frontend decision.** زیر APPROVED در [decisions/README.md](decisions/README.md) ثبت شده است.
- **proposed architecture.** پیشنهاد ساخت بعدی است و به‌معنی قابلیت موجود بک‌اند نیست.
- **PENDING BACKEND CONFIRMATION.** تا تأیید بک‌اند، قابلیت موجود حساب نمی‌شود.

## مستندسازی ماژول‌های بعدی

سند هر ماژول بعدی زیر همین پوشه می‌آید و متن سندهای مرکزی را کپی نمی‌کند. آن سند فقط operationهایی را باز می‌کند که در [api-catalog.md](api-catalog.md) هستند. فیلد، مثال، و کد خطا از همان operation در OpenAPI نقل می‌شود. جایی که spec برای بدنه schema نداده، سند ماژول شکلی برای بدنه نمی‌سازد و موضوع را PENDING می‌گذارد.

ترتیب پیشنهادی داخل سند ماژول: `operationId`، method، path، نیاز احراز، نوع ورودی اگر schema دارد، پاسخ‌های اعلام‌شده، و موردهای PENDING.

**proposed architecture.** این ترتیب، قالب سند ماژول است و خودش قرارداد بک‌اند نیست.

## وضعیت فعلی

لایهٔ مرکزی، فهرست، و قرارداد `authLogin` نوشته شده‌اند. قرارداد `platformStoresGet` و `moduleCatalogGet` از روی GET مورخ ۷ دسامبر ۲۰۲۶ در [platform-stores-get.md](platform-stores-get.md) و [module-catalog-get.md](module-catalog-get.md) است. GET ساعت ۱۹:۰۵ آسیا/تهران همان نسخه را دید و قرارداد `storeCreate`، `moduleGrant`، `moduleRevoke`، و انتخاب کاتالوگ فروشگاه از همان بدنه نوشته شد. همه Needs Review هستند. `StoresApi`، `StoreCatalogSelectionsApi`، و `ModulesApi` در کد هستند. کلاس عضویت ساخته نشده است. `ModulesApi.add` و `ModulesApi.formOptions` وصل‌اند. متد ویرایش ندارد. قرارداد افزودن در [module-add.md](module-add.md) و گزینه‌های فرم در [module-form-options.md](module-form-options.md) است.

زیرساخت عمومی در `src/api` بستهٔ ریشهٔ Vite پیاده شده است: پیکربندی مرکزی با یک `baseUrl`، متغیر `VITE_API_BASE_URL` و مقدار اولیهٔ `https://api.joorweb.ir`، ساخت URL داخل همان پیشوند، اجرای HTTP، بدنهٔ JSON و `FormData`، پردازش پاسخ با `successStatuses` صریح، خطای نرمال‌شده، و اعتبارسنجی اختیاری پیش از ارسال. این توضیح وضعیت کد است و تصمیم APPROVED تازه‌ای نیست. بستهٔ جداگانهٔ `api-client` ساخته نشده است.

`authLogin` با `auth: "none"` به کلاینت وصل است و Bearer روی همان درخواست نیست. پاسخ موفق Login نشست پنل را در `localStorage` کلید `joorweb.panel.session.v1` می‌سازد. رمز ذخیره نمی‌شود. واقعیت نشست در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) است. BFF و کوکی هنوز **PENDING BACKEND CONFIRMATION** هستند و این کلید را حذف نمی‌کنند.

فایل [api-integration.md](../development/api-integration.md) دیگر خالی نیست. فقط به همین پوشه اشاره می‌کند و جای فهرست یا قرارداد را نمی‌گیرد.

## ترتیب الزامی کارهای بعدی

1. Authentication / Login. قرارداد `authLogin` در [auth-login.md](auth-login.md) است. نشست پنل در کلید `joorweb.panel.session.v1` است و به مسیر `apps/admin` وابسته نیست.
2. قراردادهای بعدی فقط از روی فهرست [api-catalog.md](api-catalog.md) و spec همان operation. شکل کلاس در [architecture.md](architecture.md) است و هنوز پیاده نشده است.

## اسناد این پوشه

| نقش | فایل |
|---|---|
| README | [README.md](README.md) |
| ARCHITECTURE | [architecture.md](architecture.md) |
| API-CLIENT-STANDARDS | [api-client-standards.md](api-client-standards.md) |
| REQUEST-RESPONSE-STANDARDS | [request-response-standards.md](request-response-standards.md) |
| ERROR-HANDLING | [error-handling.md](error-handling.md) |
| AUTHENTICATION-SECURITY | [authentication-security.md](authentication-security.md) |
| TOKEN-AND-SESSION-LIFECYCLE | [token-and-session-lifecycle.md](token-and-session-lifecycle.md) |
| ENVIRONMENTS | [environments.md](environments.md) |
| API-CATALOG | [api-catalog.md](api-catalog.md) |
| AUTH-LOGIN | [auth-login.md](auth-login.md) |
| PLATFORM-STORES-GET | [platform-stores-get.md](platform-stores-get.md) |
| MODULE-CATALOG-GET | [module-catalog-get.md](module-catalog-get.md) |
| STORE-CREATE | [store-create.md](store-create.md) |
| MODULE-GRANT | [module-grant.md](module-grant.md) |
| MODULE-REVOKE | [module-revoke.md](module-revoke.md) |
| PLATFORM-STORE-CATALOG-SELECTION | [platform-store-catalog-selection.md](platform-store-catalog-selection.md) |
| MODULE-ADD | [module-add.md](module-add.md) |
| MODULE-FORM-OPTIONS | [module-form-options.md](module-form-options.md) |
| decisions | [decisions/README.md](decisions/README.md) |

## آنچه صفحهٔ این درخت صدا می‌زند

جزئیات فیلد در سند هر operation است و Needs Review می‌ماند. کلاس‌ها در `src/api` هستند.

| operationId | method و path | فراخوان فرانت | صفحه |
|---|---|---|---|
| `authLogin` | POST `/api/v1/auth/login` | تابع `authLogin`، نه یک کلاس | ورود پنل |
| `platformStoresGet` | POST `/api/v1/platform/stores/get` | `StoresApi.get` | فهرست و جزئیات فروشگاه |
| `storeCreate` | POST `/api/v1/stores` | `StoresApi.create` | دیالوگ ساخت. ادامه فقط بعد از ۲۰۱ |
| `moduleCatalogGet` | POST `/api/v1/modules/get` | `ModulesApi.get` | ماژول‌ها و فهرست والد در دیالوگ افزودن |
| `moduleAdd` | POST `/api/v1/modules/add` | `ModulesApi.add` | دیالوگ افزودن |
| `platformModuleFormOptionsGet` | POST `/api/v1/platform/modules/form-options/get` | `ModulesApi.formOptions` | دیالوگ افزودن |

`StoreCatalogSelectionsApi.get` و `.add` به `platformStoreCatalogSelectionGet` و `platformStoreCatalogSelectionAdd` وصل‌اند. آزمون آن‌ها را صدا می‌زند. صفحه‌ای صدا نمی‌زند.

`moduleCatalogGet` تابع سطح پایین است و `ModulesApi.get` همان را صدا می‌زند. صفحه تابع شل را مستقیم برای فهرست صدا نمی‌زند. این مسیر دوم HTTP نیست.

شکل `authLogin` به‌صورت تابع، با قاعدهٔ «یک کلاس برای هر منبع» یکی نیست. کلاس دومی برای ورود در این ممیزی ساخته نشد.

## اسناد مرتبط

- [frontend-rules.md](../frontend-rules.md)، بخش‌های ۹.۲، ۹.۴ و ۱۰
- [frontend-architecture.md](../architecture/frontend-architecture.md)، بخش ۲.۷
- [project-structure.md](../architecture/project-structure.md)
