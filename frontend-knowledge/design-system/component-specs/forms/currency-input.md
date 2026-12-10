# Currency Input

**Catalog display name:** Currency Input
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Money as text plus a currency the caller names. Proposed: no built-in currency or locale. Accepts a monetary value the platform formats. It does not invent a currency or an accounting rule.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { CurrencyInput } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/currency-input/CurrencyInput.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `amount` | `string` | Required | none | Passed into the render. |
| `currency` | `string` | Required | none | Sets data-currency. |
| `onAmountChange` | `(amount: string) => void` | Required | none | See Events. |
| `label` | `string` | Required | none | Passed into the render. |
| `format` | `(amount: string, currency: string) => string` | Optional | (next) => next | Passed into the render. |
| `parse` | `(text: string, currency: string) => string` | Optional | (text) => text | Passed into the render. |
| `showCode` | `boolean` | Optional | true | When false, the currency text is not rendered. `data-currency` stays. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `CurrencyInputClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type CurrencyInputClassNames = {
  amount?: string
  code?: string
}
export interface CurrencyInputProps {
  amount: string
  currency: string
  onAmountChange: (amount: string) => void
  label: string
  format?: (amount: string, currency: string) => string
  parse?: (text: string, currency: string) => string
  /** Shows the currency text. Omitted still shows it. */
  showCode?: boolean
  disabled?: boolean
  id?: string
  className?: string
  classNames?: CurrencyInputClassNames
}
```

Importable from `@joorweb/shared-ui`: `CurrencyInputProps`.

Declared on the component module and not re-exported by the package entry: `CurrencyInputClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `CurrencyInputClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { CurrencyInput } from "@joorweb/shared-ui"

export function ExampleCurrencyInput() {
  const [amount, setAmount] = useState("10")
  return (
    <CurrencyInput amount={amount} onAmountChange={setAmount} currency={"IRR"} label={"Name"} />
  )
}
```

## Events

`onAmountChange: (amount: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

`format?: (amount: string, currency: string) => string` is optional. The component calls it from a DOM handler. It does not call it while rendering.

`parse?: (text: string, currency: string) => string` is optional. The component calls it from a DOM handler. It does not call it while rendering.

## States

Boolean props: `disabled`.

Rendered state attributes: `data-currency`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-currency-input`.

`className` is optional.

`classNames` keys: CurrencyInputClassNames.

`data-*` attributes set by this component: `currency`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
