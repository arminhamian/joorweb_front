# احراز هویت و امنیت

این سند scheme اعلام‌شده را از معماری امنیت هدف جدا می‌کند. قرارداد Login در [auth-login.md](auth-login.md) است. چرخهٔ نشست در [token-and-session-lifecycle.md](token-and-session-lifecycle.md) است و ثبت تصمیم در [decisions/README.md](decisions/README.md). BFF و کوکی هنوز پیاده نشده‌اند.

## ۱. scheme اعلام‌شده

**verified backend fact.** تنها scheme در `components.securitySchemes` نامش `bearerAuth` است. `type` برابر `http` و `scheme` برابر `bearer` است. شرح scheme این جمله است: «توکن ۶۴ نویسه‌ای برگشتی از ورود؛ Authorization: Bearer <token>».

**verified backend fact.** فیلد `security` در ریشهٔ spec وجود ندارد. `bearerAuth` در `components.securitySchemes` وجود دارد. سی operation آن را صریح اعلام کرده‌اند، هشت operation مقدار `security: []` را صریح اعلام کرده‌اند، و چهل‌وسه operation فیلد `security` در سطح operation ندارند. چون `security` ریشه وجود ندارد، این چهل‌وسه operation مقدار `bearerAuth` را به ارث نمی‌برند و الزام منتشرشدهٔ سند برای آن‌ها «هیچ» است. این خوانش قرارداد OpenAPI است و مجوز زمان اجرا را اثبات نمی‌کند.

| حالت | شمار | خوانش |
|---|---|---|
| Bearer صریح: `[{"bearerAuth":[]}]` | ۳۰ | **verified backend fact.** الزام صریح `bearerAuth` |
| `security: []` صریح | ۸ | **verified backend fact.** آرایهٔ خالیِ صریح. جدا از ردیف بعد |
| بدون فیلد operation و بدون الزام به‌ارث‌رسیده | ۴۳ | **verified backend fact.** `bearerAuth` به ارث نمی‌رسد. الزام منتشرشده: هیچ / not specified. این ردیف Bearer نیست |
| زمان اجرا | — | **PENDING BACKEND CONFIRMATION.** قرارداد OpenAPI پذیرش یا رد درخواست در زمان اجرا را ثابت نمی‌کند |

فهرست هر operation در [api-catalog.md](api-catalog.md) است. همان شمارها در بخش «نیاز احراز» آن سند و در بخش «اتصال Bearer» از [api-client-standards.md](api-client-standards.md) آمده است.

**approved frontend decision.** لایهٔ مرکزی همین scheme اعلام‌شده را، برای operationهایی که `bearerAuth` دارند، در یک نقطه وصل می‌کند.

## ۲. معماری هدف: BFF و کوکی HttpOnly

**approved frontend decision.** معماری امنیت هدف، BFF است و نشست مرورگر با کوکی HttpOnly نگه داشته می‌شود.

**PENDING BACKEND CONFIRMATION.** پشتیبانی کوکی در بک‌اند، مالکیت BFF، و خود پیاده‌سازی BFF قابلیت تأییدشده نیستند. در متن spec کلمه‌های cookie، `Set-Cookie`، `HttpOnly`، `SameSite` و `CSRF` دیده نشد. هدف فرانت‌اند جای این غیاب را پر نمی‌کند.

**proposed architecture.** مرورگر درخواست احرازشده را به BFF می‌فرستد. BFF توکن Bearer را نگه می‌دارد و همان scheme را در تماس با base URL پیکربندی‌شده به کار می‌برد. پایهٔ نشانی در [environments.md](environments.md) است.

## ۳. Secure، HttpOnly، SameSite

**approved frontend decision.** کوکی هدف این ویژگی‌ها را دارد: `Secure`، `HttpOnly`، و `SameSite`.

**PENDING BACKEND CONFIRMATION.** مقدار `SameSite`، دامنه، و محدودهٔ کوکی در spec نیست و این سند مقداری برایشان انتخاب نمی‌کند.

## ۴. CSRF

**approved frontend decision.** در معماری هدف، `CSRF` باید رسیدگی شود، چون کوکی HttpOnly با درخواست مرورگر فرستاده می‌شود.

**PENDING BACKEND CONFIRMATION.** سازوکار `CSRF` مشخص نیست. این سند نام هدر، نام کوکی دوم، یا الگوی توکن نمی‌سازد.

## ۵. دور ماندن توکن از JavaScript مرورگر

**approved frontend decision.** در معماری هدف، توکن اصلی Bearer در دسترس JavaScript مرورگر نیست.

**verified backend fact.** scheme فعلی توکن را برای هدر `Authorization` وصف می‌کند. این وصف، تحویل توکن به اسکریپت صفحه را تصویب نمی‌کند.

## ۶. محل نگه‌داری در مرورگر

**approved frontend decision.** در معماری هدف، مرورگر توکن اصلی Bearer را در `localStorage` یا `sessionStorage` نگه نمی‌دارد.

نگه‌داری هدف در کوکی `HttpOnly` است، با بندهای ۳ و ۴ همین سند. بخش ۱۰.۲ [frontend-rules.md](../frontend-rules.md) ذخیرهٔ ناامن اطلاعات حساس را رد می‌کند. این پوشه سازوکار تازه‌ای در کنار scheme اعلام‌شده اختراع نمی‌کند.

## موردهای باز

همهٔ این موردها **PENDING BACKEND CONFIRMATION** هستند و قابلیت موجود بک‌اند نیستند:

- پشتیبانی احراز با کوکی
- مالکیت BFF و پیاده‌سازی آن
- دامنه و محدودهٔ کوکی
- مقدار `SameSite`
- سازوکار `CSRF`
- ایجاد و باطل‌کردن نشست، شامل هم‌خوانی انقضا
- خروج و ابطال توکن
- انقضای دقیق نشست

`moduleRevoke` در فهرست، لغو تخصیص ماژول است و در summary خودش با API-ACCESS-002 آمده است. آن operation خروج از نشست نیست.

operationی با نام logout در `paths` و `operationId`ها دیده نشد. این مشاهده فقط موجودی همین spec است و نبودن قابلیت ابطال در بک‌اند را اثبات نمی‌کند.
