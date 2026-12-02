# Number Input

**Catalog display name:** Number Input
**Category:** Forms
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

A quantity as text so the caller can format it. Proposed: this is not Text Input type number. Accepts a quantity the platform formats. It does not own inventory or arithmetic rules.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { NumberInput } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/number-input/NumberInput.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `value` | `string` | Required | none | Passed into the render. |
| `onChange` | `(value: string) => void` | Required | none | See Events. |
| `label` | `string` | Required | none | Passed into the render. |
| `format` | `(value: string) => string` | Optional | (next) => next | Passed into the render. |
| `parse` | `(text: string) => string` | Optional | (text) => text | Passed into the render. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface NumberInputProps {
  value: string
  onChange: (value: string) => void
  label: string
  format?: (value: string) => string
  parse?: (text: string) => string
  disabled?: boolean
  id?: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `NumberInputProps`.

## Usage Example

```tsx
import { useState } from "react"
import { NumberInput } from "@joorweb/shared-ui"

export function ExampleNumberInput() {
  const [value, setValue] = useState("2")
  return (
    <NumberInput value={value} onChange={setValue} label={"Name"} />
  )
}
```

## Events

`onChange: (value: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

`format?: (value: string) => string` is optional. The component calls it from a DOM handler. It does not call it while rendering.

`parse?: (text: string) => string` is optional. The component calls it from a DOM handler. It does not call it while rendering.

## States

Boolean props: `disabled`.

Rendered state attributes: `data-disabled`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-number-input`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `disabled`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
