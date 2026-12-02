# معماری لایهٔ API

این سند کد ندارد. لایه‌ها را توصیف می‌کند و فایل، بسته، یا وابسته‌ای نمی‌سازد. برچسب‌ها در [README.md](README.md) تعریف شده‌اند. وضعیت هر تصمیم در [decisions/README.md](decisions/README.md) است.

## جداسازی

**approved frontend decision.** یک لایهٔ مرکزی API وجود دارد. صفحه و UI درخواست HTTP نمی‌سازند.

چهار سطح از هم جدا می‌مانند:

| سطح | مسئولیت |
|---|---|
| زیرساخت | پیکربندی، کلاینت، ساخت درخواست، اعتبارسنجی و سریال‌سازی مشترک، پردازش پاسخ، خطای مرکزی، اتصال احراز هویت |
| متد ماژول | یک متد با ورودی و خروجی تایپ‌شده برای یک operation، که فقط زیرساخت را صدا می‌زند |
| سرویس کسب‌وکار | مورد کاربرد را با متدهای ماژول انجام می‌دهد و پیام قابل‌نمایش را از خطای نرمال‌شده می‌سازد |
| UI | ترکیب و نمایش. بدون HTTP |

**approved frontend decision.** اجرای درخواست، پردازش پاسخ، و رسیدگی به خطا هر کدام یک مسیر مرکزی دارند. جزئیات در [api-client-standards.md](api-client-standards.md)، [request-response-standards.md](request-response-standards.md) و [error-handling.md](error-handling.md) است.

**proposed architecture.** تا تصویب و ساخت یک بستهٔ مشترک، این لایه محل معماری است. بخش ۲.۴ در [frontend-architecture.md](../architecture/frontend-architecture.md) بستهٔ `api-client` را به تعویق انداخته است. این سند آن بسته را ایجاد نمی‌کند.

## پیکربندی مرکزی

**approved frontend decision.** یک base URL قابل‌پیکربندی برای همهٔ متدها وجود دارد. هیچ متدی نشانی را داخل خود نگه نمی‌دارد.

مقدار شناخته‌شده و ابهام محیط در [environments.md](environments.md) است. این سند نشانی تازه‌ای معرفی نمی‌کند.

**proposed architecture.** مهلت زمانی و هدرهای پیش‌فرض هم در همین پیکربندی مرکزی می‌نشینند. عددی برای مهلت در این سند انتخاب نشده است.

## کلاینت

**approved frontend decision.** اجرای درخواست در یک کلاینت مرکزی است. متد ماژول و سرویس کسب‌وکار و UI هر کدام مسیر HTTP جدا نمی‌سازند.

**proposed architecture.** کلاینت method، path، بدنهٔ سریال‌شده، سیگنال لغو، و زمینهٔ احراز را از متد ماژول می‌گیرد و یک نتیجهٔ پردازش‌شده برمی‌گرداند. نام بستهٔ HTTP همچنان Open است، مطابق بخش ۹.۲ در [frontend-rules.md](../frontend-rules.md).

## ساخت درخواست

**verified backend fact.** هر ۸۱ operation این spec با method برابر `POST` ثبت شده و `requestBody` با کلید `application/json` دارد.

**proposed architecture.** کلاینت مرکزی method و path را از فهرست همان operation می‌گذارد، بدنه را یک‌بار سریال می‌کند، و base URL را از پیکربندی مرکزی به path وصل می‌کند. قواعد در [api-client-standards.md](api-client-standards.md) است.

## اعتبارسنجی و سریال‌سازی

**approved frontend decision.** ورودی و خروجی تایپ‌شده‌اند.

**proposed architecture.** اعتبارسنجی ورودی اختیاری است و خود متد آن را می‌دهد. زیرساخت همان تابع را پیش از سریال‌سازی صدا می‌زند. قاعدهٔ سراسری و کتابخانهٔ اعتبارسنجی تازه‌ای در این لایه نیست. اگر این تابع ورودی را رد کند، درخواست شبکه ساخته نمی‌شود. جایی که OpenAPI برای آن operation یک schema داده، نوع از همان schema می‌آید. جایی که schema نیست، متد ماژول نوع بدنه اختراع نمی‌کند و تا سند ماژول وضعیتش PENDING می‌ماند.

**proposed architecture.** سریال‌سازی JSON مسیر عادی و مشترک است: شیء، آرایه، `null`، و رشتهٔ صریح یک‌بار در کلاینت مرکزی به JSON تبدیل می‌شوند. `undefined` بدنه نمی‌فرستد. `null` روی متدی که بدنه می‌پذیرد مقدار JSON است و با `undefined` یکی نیست. `FormData` با `JSON.stringify` فرستاده نمی‌شود و کلاینت برایش `Content-Type` نمی‌گذارد تا مرز multipart را خود محیط HTTP بگذارد. هدرهای داده‌شدهٔ فراخوان کپی می‌شوند و شیء اصلی تغییر نمی‌کند. شکست `JSON.stringify` خطای سریال‌سازی درخواست است، نه خطای شبکه. علتی که به مصرف‌کننده می‌رسد تازه ساخته می‌شود و متن اصلی، ورودی، رمز، توکن، و کوکی را کپی نمی‌کند.

**proposed architecture.** `GET` بدنه ندارد. ورودی غیر از `undefined` برای آن، از جمله `null`، خطای `validation` است و پیش از fetch رد می‌شود. مسیر حل‌شده باید روی همان میزبان و داخل pathname همان `baseUrl` بماند. خارج شدن با `..` پیش از fetch رد می‌شود. query و encoding یک مسیر معتبر حفظ می‌شود.

اعتبارسنجی فرم در UI همان قاعدهٔ موجود React Hook Form و Zod در بخش ۹.۱ [frontend-rules.md](../frontend-rules.md) است. آن قاعده بستهٔ کلاینت API را انتخاب نمی‌کند.

## پردازش پاسخ

**approved frontend decision.** پردازش پاسخ مرکزی است.

**proposed architecture.** زیرساخت وضعیت HTTP را می‌خواند، بدنه را طبق [request-response-standards.md](request-response-standards.md) تجزیه می‌کند، و نتیجهٔ قابل‌مصرف را به متد ماژول می‌دهد. موفقیت HTTP و موفقیت سطح برنامه در همان سند از هم جدا شده‌اند.

## خطای مرکزی

**approved frontend decision.** رسیدگی به خطا مرکزی است.

**proposed architecture.** زیرساخت خطای فنی را به یک خطای نرمال‌شده برای سرویس کسب‌وکار تبدیل می‌کند. سرویس کسب‌وکار پیام قابل‌نمایش را می‌سازد. UI همان پیام را نشان می‌دهد و بدنهٔ خام را تفسیر نمی‌کند. دسته‌ها در [error-handling.md](error-handling.md) هستند.

## اتصال احراز هویت

**verified backend fact.** طرح امنیتی اعلام‌شده در spec، `bearerAuth` با scheme برابر `bearer` است. شرح scheme می‌گوید توکن با هدر `Authorization: Bearer <token>` فرستاده می‌شود.

**approved frontend decision.** اتصال این scheme در لایهٔ مرکزی انجام می‌شود، نه در هر صفحه.

**approved frontend decision.** معماری امنیت هدف، BFF به‌همراه کوکی HttpOnly است. این هدف قابلیت تأییدشدهٔ بک‌اند نیست. مرز واقعیت و هدف در [authentication-security.md](authentication-security.md) است.

## توکن و نشست

**proposed architecture.** چرخهٔ هدف، از تحویل اطلاعات ورود تا بازاحراز هویت، ده گام دارد و در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) نوشته شده است. نام فیلد انقضا، قالب، و واحد در این پوشه نقل نشده‌اند.

## سرویس‌های ماژول

**proposed architecture.** هر ناحیهٔ محصول که سند ماژولش نوشته شود، متدهای همان operationها را پشت یک سطح عمومی جمع می‌کند. سرویس کسب‌وکار این سطح را صدا می‌زند. صفحه به کلاینت خام دسترسی ندارد.

اولین سند ماژول، Authentication / Login است و هنوز نوشته نشده است. تا آن زمان متد Login از این سند استخراج نمی‌شود.

## صادرات عمومی

**proposed architecture.** سطح عمومی هر ماژول عمدی و کوچک است، همان ایدهٔ `index` در بخش ۴.۲ [project-structure.md](../architecture/project-structure.md). صادرات عمومی شامل متدهای تایپ‌شدهٔ ماژول و خطای نرمال‌شده است. پیکربندی خام، سازندهٔ درخواست، و توکن در این سطح عمومی قرار نمی‌گیرند.

## آنچه این سند نمی‌سازد

از این متن هیچ فایل برنامه‌ای، مسیر، بسته، یا درخواست شبکه‌ای به وجود نمی‌آید. موردهای PENDING در [decisions/README.md](decisions/README.md) قابلیت موجود نیستند.
