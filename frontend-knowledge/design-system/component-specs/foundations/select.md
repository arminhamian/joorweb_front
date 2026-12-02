# Select

**Catalog display name:** Select
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

One option from a list the caller supplies. It has no text search and no label of its own. Chooses from a list. Rules §5.2 require dropdowns to behave consistently.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Select } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/select/Select.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `value` | `string` | Required | none | Passed into the render. |
| `onChange` | `(value: string) => void` | Required | none | See Events. |
| `options` | `readonly SelectOption[]` | Required | none | Passed into the render. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `name` | `string` | Optional | undefined | Passed into the render. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `aria-describedby` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-invalid` | `boolean \| "true" \| "false"` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-label` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}
export interface SelectProps {
  value: string
  onChange: (value: string) => void
  options: readonly SelectOption[]
  disabled?: boolean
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

Importable from `@joorweb/shared-ui`: `SelectOption`, `SelectProps`.

## Usage Example

```tsx
import { useState } from "react"
import { Select } from "@joorweb/shared-ui"

export function ExampleSelect() {
  const [value, setValue] = useState("one")
  return (
    <Select value={value} onChange={setValue} options={[{ value: "one", label: "Name" }]} aria-label={"Example"} />
  )
}
```

## Events

`onChange: (value: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

A handler returns before its callback when `loading` is true.

## States

Boolean props: `disabled`, `loading`.

Rendered state attributes: `data-disabled`, `data-loading`, `data-invalid`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

There is no `label` prop and no label element. Pass `aria-label`, or associate a label through `id` with Label or Form Field. `aria-describedby` is a description, not the name.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-select`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `disabled`, `loading`, `invalid`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No `label`, `help`, `validationMessage`, or `operationMessage` prop. No text search and no listbox of buttons. The element is a native `select`.

## Discrepancies

- Group 4 lists `label` and optional messages. Those props do not exist. The accessible name is the optional `aria-label`. The control is a native select with no text search.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
