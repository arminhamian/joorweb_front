# قرارداد Login

**وضعیت سند: Needs Review.** این برچسب تصویب نیست. جمله‌های نشست پایین با واقعیت `localStorage` هم‌خوان شده‌اند. schemaٔ همین operation از روی spec قبلی است و در این تغییر دوباره گرفته نشده است.

این سند قرارداد `authLogin` است. منبع، GET روی `https://api.joorweb.ir/openapi.json` در ۲۰۲۶-۱۲-۰۲ ساعت ۱۹:۱۳:۴۲ به وقت آسیا/تهران (UTC+03:30) است. همان اجرا صفحهٔ `https://api.joorweb.ir/docs` را هم با GET خواند. آن صفحه پوستهٔ Swagger است و به `/openapi.json` پیوند می‌دهد؛ متن قرارداد در خود صفحه نیست.

نسخهٔ OpenAPI برابر `3.1.1` و `info.version` برابر `1.29.0-phase1-order-state-cod-module-catalog-a1` است. هر دو با [api-catalog.md](api-catalog.md) یکی بودند. اگر spec بعدی فرق کند، spec بر این سند مقدم است.

برچسب‌ها: **Confirmed** یعنی در همین spec دیده شد. **Implemented** یعنی کلاینت یا صفحهٔ فعلی همین کار را می‌کند. **Pending Backend** یعنی بک‌اند آن را در این operation نداده یا قابلیت پایدارش تأیید نشده است. BFF و کوکی در این سند پیاده‌شده حساب نمی‌شوند.

## عملیات

| مورد | مقدار | برچسب |
|---|---|---|
| `operationId` | `authLogin` | Confirmed |
| tag | `Authentication` | Confirmed |
| method | `POST` | Confirmed |
| path | `/api/v1/auth/login` | Confirmed |
| `x-contract-id` | `API-AUTH-001` | Confirmed |
| summary | ورود کاربر — API-AUTH-001 | Confirmed |
| security | `[]` | Confirmed. Bearer روی این درخواست نیست |
| parameters | فیلد operation نیست | Not documented |
| request `Content-Type` | `application/json` و schemaٔ `LoginRequest` | Confirmed |
| پاسخ موفق | فقط `200` با `LoginResponse` | Confirmed |
| سرور spec | `https://api.joorweb.ir` | Confirmed |

**Implemented.** متد `authLogin` در `src/api/authLogin.ts` همین method، path، و `auth: "none"` را به کلاینت مرکزی می‌دهد. نشانی از `baseUrl` ساخته می‌شود و پیش‌فرضش همان سرور spec است. صفحهٔ ورود `fetch` جدا ندارد.

## درخواست

`LoginRequest` شیء است، `additionalProperties: false`، و هر سه فیلد required هستند. **Confirmed.**

| فیلد | نوع | حد | قاعدهٔ spec | برچسب |
|---|---|---|---|---|
| `domain` | `string` | `minLength` ۱، `maxLength` ۱۹۱ | hostname و در صورت نیاز `path_prefix`، بدون `https`، پورت، query، یا fragment. فاصلهٔ دو سر حذف و حروف کوچک می‌شود | Confirmed |
| `username` | `string` | `minLength` ۱، `maxLength` ۱۹۱ | عین رشته به دیتابیس می‌رود. رشته‌ای که فقط فاصله است معتبر نیست. ایمیل یا موبایل جایگزین جست‌وجو نمی‌شود | Confirmed |
| `password` | `string`، `format: password`، `writeOnly: true` | `minLength` ۱، `maxLength` ۱۰۲۴ | فاصله و حروف بدون تغییر می‌مانند | Confirmed |

nullable، enum، و pattern برای این سه فیلد در schema نیست. **Not documented.**

**Implemented.** پیش از `fetch`، `validate` همان متد این حدها را رد می‌کند. `domain` فقط با trim دو سر و حروف کوچک نرمال می‌شود و سپس اگر `:`, `?`, `#`, یا `//` داشته باشد رد می‌شود. `username` و `password` trim نمی‌شوند. رشتهٔ خالی، طول بیرون از حد، و نام کاربریِ فقط‌فاصله بدون درخواست شبکه رد می‌شوند.

شرح operation می‌گوید دامنه به‌تنهایی مجوز ورود نیست و نام کاربری، رمز، و مجوز هم بررسی می‌شوند. **Confirmed.** این بررسی سمت سرور است و کلاینت آن را حدس نمی‌زند.

## پاسخ ۲۰۰

شرح: ورود موفق؛ توکن خام فقط در همین پاسخ می‌آید. `expires_at` زمان UTC ثبت‌شده توسط دیتابیس است. **Confirmed.**

هدرهای همین وضعیت:

| هدر | قرارداد | برچسب |
|---|---|---|
| `X-Request-ID` | `string` با pattern برابر `^[a-f0-9]{32}$`. شناسه را سرور می‌سازد | Confirmed |
| `Cache-Control` | ثابت `no-store` | Confirmed |

هدر `Set-Cookie` روی این پاسخ نیست. **Not documented.** کلاینت این دو هدر را شرط پذیرش پاسخ نکرده است. **Implemented.**

بدنه `application/json` و `$ref` برابر `LoginResponse` است. **Confirmed.**

### LoginResponse

شیء با `additionalProperties: false`. فقط `data` required است. **Confirmed.**

`data` شیء با `additionalProperties: false` و فیلدهای required برابر `token`، `token_type`، `session`، `areas`، `user`. **Confirmed.** `user` در spec گرفته‌شده در ۲۰۲۶-۱۲-۰۷ هست و در رونوشت ۲۰۲۶-۱۲-۰۶ نبود.

| فیلد | قرارداد | برچسب |
|---|---|---|
| `token` | `string` با pattern برابر `^[a-f0-9]{64}$`. شرح: توکن تصادفی ۶۴ نویسهٔ hex؛ هش SHA-256 باینری در دیتابیس می‌ماند | Confirmed |
| `token_type` | `string` و ثابت `Bearer` | Confirmed |
| `session` | `Session` | Confirmed |
| `areas` | آرایهٔ `Area`. `minItems` ندارد | Confirmed |
| `user` | شیء required با `additionalProperties: false`. required: `first_name`، `last_name`، `display_name`. هر سه `string` یا `null` | Confirmed |

**Needs Review.** `parseLoginResponse` همین شکل را می‌خواهد. فیلد اضافه، الگوی نادرست توکن، یا `token_type` غیر از `Bearer` خطای `response-parsing` است. مقدار توکن یا رمز در پیام خطا کپی نمی‌شود. توکن پاسخ در وضعیت UI فرم تکرار نمی‌شود. ذخیرهٔ نشست پنل جدا است و در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) است: کلید `joorweb.panel.session.v1` در `localStorage`. رمز در آن کلید نیست.

### Session

شیء با `additionalProperties: false`. **Confirmed.**

| فیلد | نوع | nullable | شرح spec | برچسب |
|---|---|---|---|---|
| `session_id` | `integer`، `format: int64` | نه | شناسهٔ نشست تازه | Confirmed |
| `user_id` | `integer`، `format: int64` | نه | ندارد | Confirmed. شرح: Not documented |
| `store_id` | `integer`، `format: int64` | نه | ندارد | Confirmed. شرح: Not documented |
| `entry_area_id` | `integer`، `format: int64` | نه | ندارد | Confirmed. شرح: Not documented |
| `users_stores_id` | `integer` یا `null`، `format: int64` | بله، با `null` در type | شناسهٔ عضویت مدیریتی؛ برای مشتری `null` | Confirmed |
| `user_customers_id` | `integer` یا `null`، `format: int64` | بله | شناسهٔ عضویت مشتری؛ برای مدیریت `null` | Confirmed |
| `entry_area_code` | `string` | نه | طول و enum ندارد | Confirmed. حد: Not documented |
| `menu_source` | `string` | نه | enum برابر `database` و `static_platform` | Confirmed |
| `expires_at` | `string`، `format: date-time` | نه | زمان انقضای UTC با دقت میکروثانیه؛ اعتبار نشست ۱۴ روز از صدور است | Confirmed |

کلید `nullable` در schema نیست. تهی‌بودن فقط از اتحاد با `null` آمده است. **Confirmed.**

کلمهٔ `refresh` در این schema نیست. **Not documented.** تمدید **Pending Backend** می‌ماند، همان‌طور که [token-and-session-lifecycle.md](token-and-session-lifecycle.md) گفته است.

**Needs Review.** صفحه ۱۴ روز را خودش حساب نمی‌کند. `expires_at` پاسخ در نشست پنل ذخیره می‌شود. نشست منقضی پاک می‌شود. جزئیات در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) است.

### Area

required: `area_id`، `area_code`، `area_name`، `modules`، `menu_nodes`، `addresses`. `additionalProperties: false`. **Confirmed.**

| فیلد | قرارداد | برچسب |
|---|---|---|
| `area_id` | `integer`، `format: int64` | Confirmed |
| `area_code` | `string` بدون طول و enum | Confirmed. حد: Not documented |
| `area_name` | `string` بدون طول | Confirmed. حد: Not documented |
| `modules` | آرایهٔ `Module`. شرح: ماژول‌های مؤثر همین Area؛ آرایهٔ خالی مجوز ضمنی نمی‌دهد | Confirmed |
| `menu_nodes` | آرایهٔ `MenuNode`. شرح: گره‌های نمایشی؛ مجوز اجرا نیست | Confirmed |
| `addresses` | آرایهٔ `AreaAddress`. شرح: نبود آدرس برابر `[]` است و وجود آدرس به‌معنی آماده‌بودن پنل وب یا مجوز عملیات نیست | Confirmed |

### Module

required: `module_code`، `module_name`، `parent_module_code`، `parent_module_name`، `is_title`. `additionalProperties: false`. فیلد `display_only` روی Module نیست. **Confirmed.**

| فیلد | قرارداد | برچسب |
|---|---|---|
| `module_code` | `string` | Confirmed. طول: Not documented |
| `module_name` | `string` | Confirmed. طول: Not documented |
| `parent_module_code` | `string` یا `null` | Confirmed. شرح: کد والد از ردیف دیتابیس، بدون حدس از نام |
| `parent_module_name` | `string` یا `null` | Confirmed |
| `is_title` | `boolean` | Confirmed. شرح: `true` یعنی عنوان بدون اکشن |

شناسهٔ عددی ماژول در این نسخهٔ خروجی نیست. شرح operation می‌گوید مصرف‌کنندهٔ متکی به `module_id` باید به کد منتقل شود. **Confirmed.** کلاینت آن فیلد قدیمی را نمی‌سازد. **Implemented.**

### MenuNode

همان فیلدهای Module به‌اضافهٔ `display_only`. **Confirmed.**

`display_only` از نوع `boolean` و ثابت `true` است. شرح: فقط برای چیدمان؛ اجازهٔ اجرا از `modules` و کنترل نهایی عملیات می‌آید. **Confirmed.** این مقدار از شرح spec است، نه از یادداشت قبلی بیرون از spec.

### AreaAddress

required: `hostname`، `path_prefix`، `is_canonical`، `url`. `additionalProperties: false`. **Confirmed.**

| فیلد | قرارداد | برچسب |
|---|---|---|
| `hostname` | `string`، `maxLength` ۱۹۱. میزبان بدون scheme یا مسیر | Confirmed |
| `path_prefix` | `string`، `maxLength` ۱۹۱. مسیر `/` برای ریشه می‌ماند | Confirmed |
| `is_canonical` | `boolean`. تضمین آماده‌بودن رابط وب نیست | Confirmed |
| `url` | `string`، `format: uri`، pattern برابر `^https://`. HTTPS از همان hostname و path؛ بدون رمز یا توکن | Confirmed |

## خطاها

همهٔ این پاسخ‌ها بدنهٔ `application/json` با `$ref` برابر `ErrorResponse` دارند. کدهای `code` به‌جز عبارت `invalid_json` در شرح `InvalidJson` enum ندارند. **Not documented** برای مقدار دقیق `code` بقیه.

`ErrorResponse` شیء است، `additionalProperties: false`، و فقط `error` required است. `error` هم `additionalProperties: false` است و `code`، `message`، `message_fa`، `message_en`، و `request_id` را required دارد. هر پنج‌تا `string` هستند. **Confirmed.**

| وضعیت | مؤلفه | شرح spec | هدر اضافه‌شده | برچسب |
|---|---|---|---|---|
| 400 | `InvalidJson` | JSON نامعتبر — `invalid_json` | ندارد | Confirmed. هدر: Not documented |
| 401 | `InvalidCredentials` | انکار ورود به علت رمز، دامنه، وضعیت عضویت، Store، یا Area. پاسخ یکسان وجود حساب را افشا نمی‌کند | ندارد | Confirmed. هدر: Not documented |
| 405 | `MethodNotAllowed` | روش باید POST باشد | `Allow` ثابت `POST` | Confirmed |
| 413 | `PayloadTooLarge` | بدنه بیش از ۱۶ KiB. Apache ممکن است پیش از PHP با ۴۱۳ رد کند و بدنه JSON نباشد | ندارد | Confirmed |
| 415 | `UnsupportedMediaType` | `Content-Type` باید `application/json` باشد | ندارد | Confirmed |
| 422 | `InvalidInput` | فیلد الزامی، نوع، طول، دامنهٔ نامعتبر، یا فیلد اضافه. `store_id` و `token_hash` ورودی عمومی نیستند | ندارد | Confirmed |
| 500 | `InternalError` | اختلال DB یا خطای غیرمنتظره. توکن موفق تحویل نمی‌شود. قطع ارتباط پس از commit ممکن است نشست را در DB گذاشته باشد؛ تلاش مجدد نشست تازه می‌سازد | ندارد | Confirmed |
| 503 | `DatabaseNotConfigured` | تنظیم اتصال مستقل نیست یا ناقص است | ندارد | Confirmed |

`X-Request-ID` و `Cache-Control` فقط روی `200` اعلام شده‌اند. روی خطاها **Not documented** هستند. شرح `request_id` می‌گوید با `X-Request-ID` مطابق است، ولی خود هدر را به آن پاسخ‌ها اضافه نکرده است. **Confirmed.**

شرح operation برای ورود نامعتبر جملهٔ عمومی «اطلاعات ورود معتبر نیست» را می‌گوید. مقدار `message_fa` در schema ثابت نشده است. **Confirmed** برای آن جمله در شرح؛ ثابت schema: **Not documented.**

**Implemented.** وضعیت بیرون از `[200]` خطای `http` کلاینت مرکزی است و بدنهٔ خطا به UI نمی‌رسد، چون اجرای مرکزی بدنهٔ وضعیت ناموفق را برنمی‌گرداند و این کار شکل `src/api` را عوض نمی‌کند. صفحه برای ۴۰۰، ۴۰۱، ۴۰۵، ۴۱۳، ۴۱۵، ۴۲۲، ۵۰۰، و ۵۰۳ پیام فارسی ثابت دارد. پیام ۴۰۱ همان جملهٔ عمومی شرح operation است. پیام‌ها رمز، توکن، و SQL را نقل نمی‌کنند.

شبکه، timeout، و abort در spec این operation نیستند. **Not documented.** پیام فارسی آن‌ها **Implemented** است و از دستهٔ خطای کلاینت می‌آید. مقدار timeout در spec نیست و صفحه برای کاربر عادی عددی انتخاب نکرده است.

## رفتار فرانت‌اند

**Implemented.** زمینه از hostname و مسیر حل می‌شود و زمینهٔ نامعلوم، نامعتبر، یا مبهم درخواست نمی‌فرستد. فیلد `domain` در بدنه، hostname همان صفحهٔ باز است: بدون پروتکل، بدون مسیر `/login`، و بدون query. مقدار trim و lowercase می‌شود. اگر hostname صفحه خالی باشد، میزبانی ساخته نمی‌شود و درخواستی نمی‌رود.

**Implemented.** فرم همان ظاهر را دارد. دکمهٔ نمایش رمز و ارسال با Enter مانده‌اند. ارسال دوباره تا پایان درخواست اول مسدود است. دکمه در حالت loading غیرفعال نمی‌شود و spinner نشان می‌دهد. پیام اعتبارسنجی خالی‌بودن فیلد، خطای HTTP، شبکه، و timeout فارسی است.

**Needs Review.** پاسخ ۲۰۰ معتبر، وقتی ناحیهٔ انتخاب‌شده هم معتبر باشد، نشست پنل را در `localStorage` کلید `joorweb.panel.session.v1` می‌سازد. مقدار، `token`، `token_type`، `expires_at`، `username`، `user`، و ناحیهٔ انتخاب‌شده است. رمز ذخیره نمی‌شود. نشست معتبر بعد از تازه‌سازی پنل را برمی‌گرداند. Bearer روی خود درخواست Login نیست. کوکی ساخته نمی‌شود. `platformPanelRoute()` همچنان `null` است؛ بازگشت نشست داخل `PanelLogin` است، نه یک مسیر جدا در `apps/admin`. پاسخ ۴۰۱ نشست ذخیره‌شده را پاک می‌کند.

## امنیت و موردهای باز

**Pending Backend.** BFF، کوکی `HttpOnly`، `Secure`، `SameSite`، و `CSRF` در این operation نیستند و پیاده نشده‌اند. هدفشان در [authentication-security.md](authentication-security.md) است و با این سند به قابلیت موجود تبدیل نمی‌شود.

**Pending Backend.** خروج، ابطال توکن، و تمدید در این operation نیستند.

**Pending Backend.** این‌که زمان `expires_at` همیشه دقیقاً چهارده شبانه‌روز بعد از صدور باشد، فقط شرح فیلد است. کلاینت آن را دوباره محاسبه نمی‌کند و با کوکی هم‌خوانش نمی‌کند.

**Needs Review.** نتیجهٔ `authLogin` توکن را به متن فرم یا URL کپی نمی‌کند. ذخیرهٔ پایدار همان کلید نشست است، نه نگهداری لحظه‌ای داخل Promise.
