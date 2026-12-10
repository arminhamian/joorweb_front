# استاندارد کلاینت API

**وضعیت سند: Needs Review.** این برچسب تصویب نیست.

قاعدهٔ ساخت و اجرای درخواست در لایهٔ مرکزی است. لایه‌ها در [architecture.md](architecture.md) جدا شده‌اند. محیط در [environments.md](environments.md) و scheme در [authentication-security.md](authentication-security.md) است.

## قرارداد method

**verified backend fact.** در OpenAPI با نسخهٔ `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` هر ۸۱ operation با method برابر `POST` ثبت شده است. method دیگری در `paths` نیست.

**verified backend fact.** مؤلفهٔ پاسخ `MethodNotAllowed` می‌گوید روش درخواست باید `POST` باشد و هدر `Allow` را با مقدار ثابت `POST` اعلام می‌کند. این مؤلفه به همهٔ operationها وصل نشده است. فراگیر بودن `POST` از خود فهرست operationها می‌آید، نه از این مؤلفه به‌تنهایی.

**approved frontend decision.** قرارداد HTTP که این لایه دنبال می‌کند همان `POST` اعلام‌شده در spec است.

**Needs Review.** نام عمومی، کلاس و متد است، مثل `StoresApi.get`. `operationId` روی قرارداد می‌ماند و نام کلاس نیست. پسوند `Get` در `operationId` روش HTTP را عوض نمی‌کند. method از spec خوانده می‌شود و برای این دو operation برابر `POST` است.

## پایهٔ نشانی

**approved frontend decision.** یک base URL قابل‌پیکربندی وجود دارد. هیچ متدی نشانی میزبان را داخل خود نمی‌نویسد.

**verified backend fact.** تنها مقدار `servers[].url` در spec، `https://api.joorweb.ir` است. شرح و ابهام محیط در [environments.md](environments.md) است.

**proposed architecture.** کلاینت path همان operation را به انتهای همان base URL وصل می‌کند. pathها در spec با `/api/v1/...` آمده‌اند. path خالی یا فقط فاصله رد می‌شود. مسیر حل‌شده میزبان را عوض نمی‌کند و از pathname پایه خارج نمی‌شود؛ `..` اگر خارج شود پیش از fetch رد می‌شود. query و encoding یک مسیر معتبر حفظ می‌شود. base URL دارای username یا password رد می‌شود و در پیام خطا تکرار نمی‌شود. `ApiConfig` یک `baseUrl` دارد. نام متغیر و مقدار پیش‌فرض در [environments.md](environments.md) است.

## هدرها و Content-Type

**verified backend fact.** هر ۸۱ operation یک `requestBody` دارند و تنها کلید `content` آن‌ها `application/json` است.

**verified backend fact.** شرح مؤلفهٔ `UnsupportedMediaType` می‌گوید `Content-Type` باید `application/json` باشد. این مؤلفه به هر ۸۱ operation وصل نیست. operationهای دیگر هم در شرح برخی پاسخ‌های `415` به JSON اشاره می‌کنند، با جمله‌بندی متفاوت.

**proposed architecture.** کلاینت مرکزی برای بدنه‌ای که spec آن را `application/json` اعلام کرده، هدر `Content-Type` را `application/json` می‌گذارد. این کار یک مسیر مشترک است. شیء، آرایه، `null`، و رشتهٔ صریح همین مسیر را می‌روند. `undefined` بدنه و این هدر را نمی‌فرستد. `FormData` از این مسیر جدا است: `JSON.stringify` روی آن اجرا نمی‌شود و کلاینت `Content-Type` آن را نمی‌گذارد. قرارداد مستند operationها همچنان JSON است؛ `FormData` قابلیت بک‌اند اعلام‌شده در spec نیست.

**verified backend fact.** در operationهای بررسی‌شده پارامتر هدرِ درخواستی اعلام نشده است. هدر پاسخ `X-Request-ID` فقط روی یک operation دیده شد و قرارداد آن operation در این پوشه نوشته نمی‌شود. شرح فیلد `request_id` در schema به نام `ErrorResponse` این نام را به‌عنوان شناسهٔ پیگیری ذکر می‌کند. آن شرح، پارامتر درخواست سراسری تعریف نمی‌کند.

**proposed architecture.** کلاینت هدر درخواستی تازه‌ای به‌عنوان استاندارد مشترک معرفی نمی‌کند. اگر سند یک ماژول بعدی پارامتری را از spec همان operation بیاورد، همان پارامتر در متد همان operation می‌نشیند.

## اتصال Bearer

**verified backend fact.** نام scheme برابر `bearerAuth` است: `type` برابر `http` و `scheme` برابر `bearer`. شرح scheme این است: «توکن ۶۴ نویسه‌ای برگشتی از ورود؛ Authorization: Bearer <token>».

**approved frontend decision.** اتصال scheme اعلام‌شده در یک نقطهٔ مرکزی انجام می‌شود.

**verified backend fact.** Bearer فقط برای همان ۳۰ operation که `bearerAuth` را صریح اعلام کرده‌اند الزامی است. وجود scheme در `components.securitySchemes` دلیل چسباندن Bearer به هر operation نیست. هشت operation با `security: []` صریح، الزام خالیِ اعلام‌شده دارند و از چهل‌وسه operation بدون فیلد جدا هستند. برای آن چهل‌وسه operation، فیلد `security` در operation نیست و در ریشه هم نیست، پس `bearerAuth` به ارث نمی‌رسد و الزام منتشرشده هیچ / not specified است.

**Needs Review.** کلاینت Bearer را فقط برای operationی می‌فرستد که `security` آن برابر `[{"bearerAuth":[]}]` است. برای نشست پنل، کلاینت مرکزی همین هدر را از کلید `joorweb.panel.session.v1` می‌گذارد و JavaScript مرورگر آن مقدار را می‌بیند. هدف BFF این واقعیت را حذف نمی‌کند و در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) جدا مانده است. برای چهل‌وسه operation با ستون `security absent` در [api-catalog.md](api-catalog.md)، کلاینت دسترسی بدون احراز را پذیرفته‌شدهٔ زمان اجرا فرض نمی‌کند. آن پذیرش **PENDING BACKEND CONFIRMATION** است. همان شمارها در [authentication-security.md](authentication-security.md) آمده است.

## نوع ورودی، اعتبارسنجی، و سریال‌سازی

**approved frontend decision.** ورودی و خروجی تایپ‌شده‌اند.

**proposed architecture.** نوع ورودی، schema همان operation است اگر `$ref` یا schemaٔ هم‌ارز در spec باشد. اعتبارسنجی پیش از سریال‌سازی اختیاری است و تابعش را خود متد می‌دهد. زیرساخت قاعدهٔ سراسری اضافه نمی‌کند و کتابخانهٔ اعتبارسنجی تازه‌ای نمی‌آورد. سریال‌سازی JSON یک‌بار در کلاینت مرکزی انجام می‌شود و داخل متدها تکرار نمی‌شود. operation بدون schemaٔ بدنه، تا سند ماژولش، نوع ساختگی نمی‌گیرد.

**proposed architecture.** `successStatuses` روی خود متد صریح است. کلاینت `200` یا `201` را به‌خاطر پرتکرار بودن به فهرست موفقیت اضافه نمی‌کند. `expectJson: true` تابع `parse` می‌خواهد و `expectJson: false` تابع `parse` ندارد. جزئیات پاسخ در [request-response-standards.md](request-response-standards.md) است.

**proposed architecture.** `GET` بدنه نمی‌گیرد. اگر ورودی‌اش چیزی جز `undefined` باشد، کلاینت آن را خطای `validation` می‌کند و fetch نمی‌کند. روی متدهای دیگر، `null` بدنهٔ JSON است.

اعتبارسنجی فرم روی صفحه همان استاندارد موجود بخش ۹.۱ [frontend-rules.md](../frontend-rules.md) می‌ماند. شکست اعتبارسنجی متد درخواست شبکه نمی‌سازد.

## لغو و مهلت

**proposed architecture.** اجرای مرکزی یک مهلت قابل‌پیکربندی و یک مسیر لغو با `AbortSignal` دارد. عددی برای مهلت در spec دیده نشده و این سند عددی به‌عنوان پیش‌فرض انتخاب نمی‌کند. نبودن `timeoutMs` یعنی مهلتی مسلح نشده است. مقدار `0` در پیکربندی مرکزی و در خود فراخوانی یک معنا دارد: مهلت همان لحظه تمام شده و درخواستی فرستاده نمی‌شود. مقدار منفی یا غیرمتناهی در هر دو جا رد می‌شود. لغو فراخوان و پایان مهلت دو دسته‌اند؛ هر کدام زودتر رخ بدهد همان می‌ماند. تایمر هر فراخوانی در پایان همان فراخوانی پاک می‌شود و فراخوانی بعدی را لغو نمی‌کند. خواندن بدنه هم به همان سیگنال و همان مهلت وصل است. لغو، شکست کسب‌وکار نیست؛ دسته‌ها در [error-handling.md](error-handling.md) هستند.

spec برای timeout و cancellation فیلدی ندارد. این دو رفتارِ کلاینت‌اند، نه قابلیت اعلام‌شدهٔ بک‌اند.

## نام‌گذاری و نوع بازگشتی

**Needs Review.** سطح عمومی، کلاس منبع و یک متد برای هر endpoint است. `StoresApi.get` و `ModulesApi.get` نام‌های تصمیم هستند. پارامتر و مقدار بازگشتی از schemaٔ همان operation می‌آیند. پاسخ بدون schema با یک نوع ساختگی پر نمی‌شود. صفحه `executeApi` و `defineApiMethod` را صدا نمی‌زند. منطق درخواست تکرار نمی‌شود. شرح کلاس در [architecture.md](architecture.md) است.

## منطق تکراری

**approved frontend decision.** اجرای درخواست مرکزی است. مسیر دوم برای `fetch`، پایهٔ نشانی، سریال‌سازی، یا چسباندن Bearer در صفحه، کامپوننت، یا سرویس جانبی ساخته نمی‌شود.
