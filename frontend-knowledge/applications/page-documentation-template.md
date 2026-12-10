# Page documentation template

**وضعیت سند: Draft.** این برچسب تصویب نیست.

این قالب برای صفحهٔ تازه است. داشبورد، فروشگاه‌ها، جزئیات فروشگاه، و ماژول‌ها سند خودشان را دارند. بقیهٔ مسیرهای پنل در [pages/other-panel-pages.md](pages/other-panel-pages.md) است. ورود در [unified-login.md](unified-login.md) است. هر بخش را فقط وقتی پر کنید که منبعش کد همان صفحه، Shared UI، یا قرارداد API باشد. اگر منبعی برای یک مورد نیست، بنویسید «در قرارداد فعلی تعریف نشده است» یا «نامشخص». حدس نزنید. وضعیت Needs Review می‌ماند.

## Page Identity

- Name:
- Application:
- Internal path or route:
- Browser URL, if one exists:
- Source file:

## Purpose

## Component Tree

## Component Responsibilities

## Shared UI Components

## Layout Specification

## API Classes and Methods

صفحه فقط متد کلاس منبع را صدا می‌زند. `executeApi`، `defineApiMethod`، و تابع سطح پایین صفحه نیستند. اگر صفحه API ندارد، همین را بنویسید و کلاسی نسازید.

## Request Mapping

## Response Mapping

نوع‌ها باید با قرارداد بک‌اند یکی باشند. فیلد غایب را از صفحه اختراع نکنید.

## Data Display Mapping

## Permissions

مجوز نمایش را از مجوز عملیات جدا بنویسید. اگر قرارداد عملیات نیست، همان را بنویسید.

## User Interactions

## Loading / Empty / Error States

## Responsive Behavior

## Acceptance Criteria

## Test Scenarios
