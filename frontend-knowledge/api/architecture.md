# معماری لایهٔ API

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

این سند کد ندارد. لایه‌ها را توصیف می‌کند و فایل، بسته، یا وابسته‌ای نمی‌سازد. برچسب‌ها در [README.md](README.md) تعریف شده‌اند. وضعیت هر تصمیم در [decisions/README.md](decisions/README.md) است.

## جداسازی

**approved frontend decision.** یک لایهٔ مرکزی API وجود دارد. صفحه و UI درخواست HTTP نمی‌سازند.

چهار سطح از هم جدا می‌مانند:

| سطح | مسئولیت |
|---|---|
| زیرساخت | پیکربندی، کلاینت مرکزی، ساخت درخواست، اعتبارسنجی و سریال‌سازی مشترک، پردازش پاسخ، خطای مرکزی، احراز، Bearer، و انتقال |
| کلاس منبع | یک کلاس برای هر منبع و یک متد برای هر endpoint. کلاس فقط کلاینت مرکزی را صدا می‌زند |
| UI | صفحه فقط متد همان کلاس را صدا می‌زند. HTTP، `executeApi`، `defineApiMethod`، و تابع سطح پایین در صفحه نیست |

**approved frontend decision.** اجرای درخواست، پردازش پاسخ، و رسیدگی به خطا هر کدام یک مسیر مرکزی دارند. جزئیات در [api-client-standards.md](api-client-standards.md)، [request-response-standards.md](request-response-standards.md) و [error-handling.md](error-handling.md) است.

**proposed architecture.** تا تصویب و ساخت یک بستهٔ مشترک، این لایه محل معماری است. بخش ۲.۴ در [frontend-architecture.md](../architecture/frontend-architecture.md) بستهٔ `api-client` را به تعویق انداخته است. این سند آن بسته را ایجاد نمی‌کند.

## پیکربندی مرکزی

**approved frontend decision.** یک base URL قابل‌پیکربندی برای همهٔ متدها وجود دارد. هیچ متدی نشانی را داخل خود نگه نمی‌دارد.

مقدار شناخته‌شده و ابهام محیط در [environments.md](environments.md) است. این سند نشانی تازه‌ای معرفی نمی‌کند.

**proposed architecture.** مهلت زمانی و هدرهای پیش‌فرض هم در همین پیکربندی مرکزی می‌نشینند. عددی برای مهلت در این سند انتخاب نشده است.

## کلاینت

**Needs Review.** اجرای درخواست در یک کلاینت مرکزی است. کلاس منبع و UI هر کدام مسیر HTTP جدا نمی‌سازند.

**proposed architecture.** کلاینت method، path، بدنهٔ سریال‌شده، سیگنال لغو، و زمینهٔ احراز را از متد کلاس منبع می‌گیرد و یک نتیجهٔ پردازش‌شده برمی‌گرداند. نام بستهٔ HTTP همچنان Open است، مطابق بخش ۹.۲ در [frontend-rules.md](../frontend-rules.md).

## ساخت درخواست

**verified backend fact.** هر ۸۱ operation این spec با method برابر `POST` ثبت شده و `requestBody` با کلید `application/json` دارد.

**proposed architecture.** کلاینت مرکزی method و path را از فهرست همان operation می‌گذارد، بدنه را یک‌بار سریال می‌کند، و base URL را از پیکربندی مرکزی به path وصل می‌کند. قواعد در [api-client-standards.md](api-client-standards.md) است.

## اعتبارسنجی و سریال‌سازی

**approved frontend decision.** ورودی و خروجی تایپ‌شده‌اند.

**proposed architecture.** اعتبارسنجی ورودی اختیاری است و خود متد آن را می‌دهد. زیرساخت همان تابع را پیش از سریال‌سازی صدا می‌زند. قاعدهٔ سراسری و کتابخانهٔ اعتبارسنجی تازه‌ای در این لایه نیست. اگر این تابع ورودی را رد کند، درخواست شبکه ساخته نمی‌شود. جایی که OpenAPI برای آن operation یک schema داده، نوع از همان schema می‌آید. جایی که schema نیست، متد کلاس نوع بدنه اختراع نمی‌کند.

**proposed architecture.** سریال‌سازی JSON مسیر عادی و مشترک است: شیء، آرایه، `null`، و رشتهٔ صریح یک‌بار در کلاینت مرکزی به JSON تبدیل می‌شوند. `undefined` بدنه نمی‌فرستد. `null` روی متدی که بدنه می‌پذیرد مقدار JSON است و با `undefined` یکی نیست. `FormData` با `JSON.stringify` فرستاده نمی‌شود و کلاینت برایش `Content-Type` نمی‌گذارد تا مرز multipart را خود محیط HTTP بگذارد. هدرهای داده‌شدهٔ فراخوان کپی می‌شوند و شیء اصلی تغییر نمی‌کند. شکست `JSON.stringify` خطای سریال‌سازی درخواست است، نه خطای شبکه. علتی که به مصرف‌کننده می‌رسد تازه ساخته می‌شود و متن اصلی، ورودی، رمز، توکن، و کوکی را کپی نمی‌کند.

**proposed architecture.** `GET` بدنه ندارد. ورودی غیر از `undefined` برای آن، از جمله `null`، خطای `validation` است و پیش از fetch رد می‌شود. مسیر حل‌شده باید روی همان میزبان و داخل pathname همان `baseUrl` بماند. خارج شدن با `..` پیش از fetch رد می‌شود. query و encoding یک مسیر معتبر حفظ می‌شود.

اعتبارسنجی فرم در UI همان قاعدهٔ موجود React Hook Form و Zod در بخش ۹.۱ [frontend-rules.md](../frontend-rules.md) است. آن قاعده بستهٔ کلاینت API را انتخاب نمی‌کند.

## پردازش پاسخ

**approved frontend decision.** پردازش پاسخ مرکزی است.

**proposed architecture.** زیرساخت وضعیت HTTP را می‌خواند، بدنه را طبق [request-response-standards.md](request-response-standards.md) تجزیه می‌کند، و نتیجهٔ قابل‌مصرف را به متد کلاس منبع می‌دهد. موفقیت HTTP و موفقیت سطح برنامه در همان سند از هم جدا شده‌اند.

## خطای مرکزی

**approved frontend decision.** رسیدگی به خطا مرکزی است.

**proposed architecture.** زیرساخت خطای فنی را به یک خطای نرمال‌شده برای سرویس کسب‌وکار تبدیل می‌کند. سرویس کسب‌وکار پیام قابل‌نمایش را می‌سازد. UI همان پیام را نشان می‌دهد و بدنهٔ خام را تفسیر نمی‌کند. دسته‌ها در [error-handling.md](error-handling.md) هستند.

## اتصال احراز هویت

**verified backend fact.** طرح امنیتی اعلام‌شده در spec، `bearerAuth` با scheme برابر `bearer` است. شرح scheme می‌گوید توکن با هدر `Authorization: Bearer <token>` فرستاده می‌شود.

**approved frontend decision.** اتصال این scheme در لایهٔ مرکزی انجام می‌شود، نه در هر صفحه.

**Needs Review.** کوکی HttpOnly و BFF هنوز هدف تأییدنشدهٔ بک‌اند هستند. نشست پنل فعلی همان کلید `localStorage` در بخش توکن و نشست همین سند است. این هدف آن کلید را لغو نمی‌کند. مرز scheme در [authentication-security.md](authentication-security.md) است.

## کلاس منبع

**Needs Review.** این تصمیم در همین سند ثبت شده و برچسب Approved ندارد. `StoresApi`، `StoreCatalogSelectionsApi`، و `ModulesApi` در کد هستند. متدهای عضویت در کد نیستند. `ModulesApi.get` همان `moduleCatalogGet` است. `ModulesApi.add` همان `moduleAdd` است و `ModulesApi.formOptions` همان `platformModuleFormOptionsGet` است. متد ویرایش ندارد.

- هر منبع یک کلاس است و هر endpoint یک متد. `StoresApi.get` متد `POST /api/v1/platform/stores/get` است. `ModulesApi.get` متد `POST /api/v1/modules/get` است. `ModulesApi.add` متد `POST /api/v1/modules/add` است. قراردادها در [platform-stores-get.md](platform-stores-get.md)، [module-catalog-get.md](module-catalog-get.md)، و [module-add.md](module-add.md) هستند و اینجا تکرار نمی‌شوند.
- صفحه فقط همان متد را صدا می‌زند.
- صفحه `executeApi`، `defineApiMethod`، یا تابع سطح پایین را صدا نمی‌زند.
- کلاس از کلاینت مرکزی استفاده می‌کند.
- احراز، Bearer، خطا، و انتقال در کلاینت می‌مانند.
- نوع درخواست و نوع پاسخ با قرارداد بک‌اند یکی است. فیلد غایب از صفحه ساخته نمی‌شود.
- هر API یک مسئولیت دارد.
- کلاس موازی و منطق درخواست تکراری ساخته نمی‌شود.

## توکن و نشست

**Needs Review.** نشست پنل در `localStorage` با کلید `joorweb.panel.session.v1` است. مقدار، `token`، `token_type`، `expires_at`، `username`، `user`، و ناحیهٔ انتخاب‌شده را نگه می‌دارد. رمز ذخیره نمی‌شود. نشست معتبر بعد از تازه‌سازی صفحه برمی‌گردد. نشست منقضی یا نامعتبر پاک می‌شود. پاسخ HTTP با وضعیت ۴۰۱ نشست را پاک می‌کند. جزئیات و مرزش با هدف کوکی در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) است و اینجا تکرار نمی‌شود. این واقعیت، جملهٔ قدیمی «توکن نشست پنل نمی‌سازد» را برمی‌دارد.

## سرویس‌های ماژول

**Needs Review.** سطح عمومی هر منبع همان کلاس و متدهایش است. صفحه به کلاینت خام دسترسی ندارد. سرویس جدا، اگر بعداً لازم شود، منطق درخواست را دوباره نمی‌سازد.

## صادرات عمومی

**Needs Review.** سطح عمومی هر منبع همان کلاس و متدهایش است، همان ایدهٔ `index` در بخش ۴.۲ [project-structure.md](../architecture/project-structure.md). صادرات عمومی شامل آن متدها و خطای نرمال‌شده است. پیکربندی خام، سازندهٔ درخواست، و توکن در این سطح عمومی قرار نمی‌گیرند.

## آنچه این سند نمی‌سازد

از این متن هیچ فایل برنامه‌ای، مسیر، بسته، یا درخواست شبکه‌ای به وجود نمی‌آید. موردهای PENDING در [decisions/README.md](decisions/README.md) قابلیت موجود نیستند.
