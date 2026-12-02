# Date Picker

**Catalog display name:** Date Picker
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

A month grid. Proposed: ISO dates, with format and parse supplied by the caller. Accepts a date the platform formats. design-system.md does not invent a calendar. The calendar and the formatter stay Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { DatePicker } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/date-picker/DatePicker.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `year` | `number` | Required | none | Passed into the render. |
| `month` | `number` | Required | none | 1 through 12. |
| `value` | `string` | Optional | undefined | Passed into the render. |
| `onChange` | `(value: string) => void` | Required | none | See Events. |
| `label` | `string` | Required | none | Passed into the render. |
| `format` | `(iso: string) => string` | Optional | returns the ISO string unchanged | Passed into the render. |
| `parse` | `(text: string) => string \| null` | Optional | accepts YYYY-MM-DD, otherwise null | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `DatePickerClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type DatePickerClassNames = {
  control?: string
  grid?: string
  day?: string
}
export interface DatePickerProps {
  year: number
  /** 1 through 12. */
  month: number
  value?: string
  onChange: (value: string) => void
  label: string
  format?: (iso: string) => string
  parse?: (text: string) => string | null
  className?: string
  classNames?: DatePickerClassNames
}
```

Importable from `@joorweb/shared-ui`: `DatePickerProps`.

Declared on the component module and not re-exported by the package entry: `DatePickerClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `DatePickerClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { DatePicker } from "@joorweb/shared-ui"

export function ExampleDatePicker() {
  const [value, setValue] = useState("2026-12-01")
  return (
    <DatePicker value={value} onChange={setValue} year={2026} month={12} label={"Name"} />
  )
}
```

## Events

`onChange: (value: string) => void` runs when a day button is clicked. The argument is `parse(iso) ?? iso`. The default parse returns the `YYYY-MM-DD` string, or null when the text does not match. There is no arrow-key handler.

`format?: (iso: string) => string` is optional. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-selected`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `grid`, `gridcell`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-date-picker`.

`className` is optional.

`classNames` keys: DatePickerClassNames.

`data-*` attributes set by this component: `selected`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component. No arrow-key grid navigation. `format` and `parse` are not locale libraries. The default format returns the ISO string.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
