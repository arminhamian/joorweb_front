# رسیدگی به خطا

دسته‌های زیر به سرویس برنامه یک شکل نرمال‌شده می‌دهند. پردازش وضعیت و بدنه در [request-response-standards.md](request-response-standards.md) است. احراز هویت در [authentication-security.md](authentication-security.md) است.

## نرمال‌سازی

**approved frontend decision.** رسیدگی به خطا مرکزی است.

**proposed architecture.** زیرساخت هر شکست را به یک خطای نرمال‌شده تبدیل می‌کند که دسته، نام operation، و وضعیت HTTP را اگر پاسخی رسیده باشد نگه می‌دارد. نوع رسانه هم اگر برای تشخیص لازم باشد کنار وضعیت می‌ماند. بدنهٔ پاسخ، توکن، کوکی، و رمز روی پیام این شیء کپی نمی‌شود. علت اصلی فقط برای شکست سریال‌سازی درخواست نگه داشته می‌شود. سرویس کسب‌وکار همین شیء را می‌گیرد و بدنه را دوباره تفسیر نمی‌کند.

## واقعیت schema خطا

**verified backend fact.** `components.schemas.ErrorResponse` یک object است با ویژگی الزامی `error`. خود `error` این فیلدهای رشته‌ای الزامی را دارد: `code`، `message`، `message_fa`، `message_en`، `request_id`. شرح `message` می‌گوید جزئیات SQL و اطلاعات اعتبارنامه در آن افشا نمی‌شود. شرح `request_id` آن را شناسهٔ پیگیری مطابق `X-Request-ID` می‌خواند.

**verified backend fact.** مؤلفه‌های `InvalidJson`، `InvalidCredentials`، `MethodNotAllowed`، `PayloadTooLarge`، `UnsupportedMediaType`، `InvalidInput`، `InternalError` و `DatabaseNotConfigured` به همین schema اشاره می‌کنند. این مؤلفه‌ها به همهٔ operationها وصل نیستند.

**verified backend fact.** از ۵۳۴ پاسخ غیر `2xx`، ۲۳۱ تا به `ErrorResponse` مستقیم یا از راه همین مؤلفه‌ها ارجاع می‌دهند و ۳۰۲ تا فقط شرح متنی دارند. یک پاسخ `422` به‌جای آن schema شکل دیگری دارد و شرحش به `error.fields` اشاره می‌کند. به همین دلیل `ErrorResponse` بدنهٔ جهانی خطا در این spec نیست.

**proposed architecture.** کلاینت فعلی فیلدهای `ErrorResponse` را از بدنه بیرون نمی‌کشد و بدنه را روی خطای نرمال‌شده کپی نمی‌کند. خواندن `code` یا `message_fa` فقط وقتی مجاز است که سند همان operation این schema را وصل کرده باشد و تجزیه‌کنندهٔ همان متد آن را انجام دهد. برای پاسخ بدون schema، فیلد خطا ساخته نمی‌شود.

## دسته‌ها

| شناسه | معنی در این لایه | پایه |
|---|---|---|
| `http` | پاسخی رسیده و وضعیت آن در `successStatuses` همان متد نیست | **proposed architecture.** کلیدهای دیده‌شده در [request-response-standards.md](request-response-standards.md) فهرست شده‌اند. وضعیت روی خود خطا می‌ماند |
| `network` | fetch پیش از رسیدن Response شکست خورده است | **proposed architecture.** spec این دسته را تعریف نکرده است. شکست `JSON.stringify`، و TypeError هنگام خواندن بدنه‌ای که Responseاش رسیده، این دسته نیستند |
| `timeout` | مهلت همین فراخوانی تمام شده، از جمله هنگام خواندن بدنه | **proposed architecture.** spec مدت مهلت اعلام نکرده و این سند عددی پیش‌فرض نمی‌گذارد |
| `abort` | فراخوان با `AbortSignal` لغو کرده است | **proposed architecture.** لغو و پایان مهلت یکی نمی‌شوند. هر کدام زودتر رخ بدهد همان شناسه می‌ماند |
| `request-serialization` | بدنهٔ JSON ساخته نشد و درخواستی فرستاده نشد | **proposed architecture.** علت تحویل‌شده تازه است و متن اصلی، ورودی، رمز، توکن، و کوکی را ندارد |
| `response-parsing` | JSON نامعتبر یا خالی است، فاصلهٔ تنها در حالت JSON خالی حساب می‌شود، `Content-Type` حاضر غیر JSON است، `parse` ساختار را رد کرده، یا خواندن بدنه بعد از Response با TypeError شکست خورده است | مؤلفهٔ `InvalidJson` **verified backend fact** است و فقط همان ارجاع‌ها را پوشش می‌دهد. رفتار تجزیه در کلاینت **proposed architecture** است. این شکست نمی‌گوید درخواست به سرور نرسیده است |
| `application-interpretation` | وضعیت HTTP موفق بوده و تابع تفسیر همان متد پرتاب شده است | **proposed architecture.** این پرتاب، خطای شبکه یا یک فیلد موفقیت کسب‌وکار تازه نیست |
| `validation` | تابع اعتبارسنجی خود متد ورودی را رد کرده، یا متدی که بدنه ندارد ورودی گرفته است | **proposed architecture.** هر دو رد پیش از fetch هستند و درخواست شبکه نمی‌سازند. قاعدهٔ سراسری و کتابخانهٔ تازه‌ای ندارد |
| `unknown` | پیکربندی یا URL نامعتبر است، یا شکست پیش از پاسخ در دسته‌های بالا نیست | **proposed architecture.** این دسته جای حدس زدن فیلد پاسخ را نمی‌گیرد. نبودن سازوکار تأییدشده برای `bearerAuth` هم اینجاست |

**verified backend fact.** هر ۸۱ operation کلید `422` دارند، ۷۷ تا کلید `401`، ۸۰ تا کلید `403`، ۳۹ تا کلید `500`، و ۲۲ تا کلید `503`. شکل بدنهٔ `422` یکسان نیست. داشتن `401` به‌تنهایی `bearerAuth` را برای operationهایی که `security` ندارند اثبات نمی‌کند. شرح `InternalError` و `DatabaseNotConfigured` فقط جایی معتبر است که همان مؤلفه وصل شده باشد.

**proposed architecture.** این کلیدها در کلاینت دستهٔ جدا نمی‌سازند. پاسخ آن‌ها `http` است و خود وضعیت حفظ می‌شود. مجوز فرانت مرز امنیت نیست؛ بخش ۱۰.۳ [frontend-rules.md](../frontend-rules.md).

شرح‌های متنی داخل spec، مانند «POST required» یا سقف اندازهٔ بدنه، مخصوص همان operation یا همان مؤلفه‌اند. عدد سقف در همه‌جا یکی نیست؛ این سند یک سقف واحد انتخاب نمی‌کند.

## پیام قابل‌نمایش

**proposed architecture.** سرویس کسب‌وکار خطای نرمال‌شده را به پیام قابل‌نمایش تبدیل می‌کند. UI آن پیام را نشان می‌دهد. صفحه و کامپوننت وضعیت HTTP را تفسیر نمی‌کنند و درخواست خطا را خودشان نمی‌فرستند.

تا وقتی سند ماژول عبارت قابل‌نمایش را از spec همان operation نقل کند، سرویس پیام عمومی همان دسته را نشان می‌دهد و بدنهٔ خام، شناسهٔ داخلی، و دادهٔ حساس را در پیام کاربر نمی‌گذارد. بخش ۱۰.۵ [frontend-rules.md](../frontend-rules.md) همین مرز را برای دادهٔ حساس الزام کرده است.

**verified backend fact.** جایی که `ErrorResponse` وصل است، شرح `message` می‌گوید جزئیات SQL و اطلاعات اعتبارنامه افشا نمی‌شود. این شرح برای پاسخ‌های بدون آن schema تعمیم داده نمی‌شود.
