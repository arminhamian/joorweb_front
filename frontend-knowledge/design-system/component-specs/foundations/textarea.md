# Textarea

**Catalog display name:** Textarea
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Multiline text. Label, helper, and validation belong to Form Field. Accepts more than one line of text. A form control in the same class as text input.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Textarea } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/textarea/Textarea.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `value` | `string` | Required | none | Passed into the render. |
| `onChange` | `(value: string) => void` | Required | none | See Events. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `readOnly` | `boolean` | Optional | false | Passed into the render. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `name` | `string` | Optional | undefined | Passed into the render. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `aria-describedby` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-invalid` | `boolean \| "true" \| "false"` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-label` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface TextareaProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  readOnly?: boolean
  loading?: boolean
  name?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `TextareaProps`.

## Usage Example

```tsx
import { useState } from "react"
import { Textarea } from "@joorweb/shared-ui"

export function ExampleTextarea() {
  const [value, setValue] = useState("one")
  return (
    <Textarea value={value} onChange={setValue} aria-label={"Example"} />
  )
}
```

## Events

`onChange: (value: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

A handler returns before its callback when `loading` or `readOnly` is true.

## States

Boolean props: `disabled`, `readOnly`, `loading`.

Rendered state attributes: `data-disabled`, `data-readonly`, `data-loading`, `data-invalid`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

There is no `label` prop and no label element. Pass `aria-label`, or associate a label through `id` with Label or Form Field. `aria-describedby` is a description, not the name.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-textarea`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `disabled`, `readonly`, `loading`, `invalid`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No `label`, `help`, `validationMessage`, or `operationMessage` prop.

## Discrepancies

- Group 4 lists `label`, `help`, `validationMessage`, and `operationMessage`. Those props do not exist. The accessible name is the optional `aria-label`.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
