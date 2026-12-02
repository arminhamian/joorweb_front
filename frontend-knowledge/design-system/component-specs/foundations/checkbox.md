# Checkbox

**Catalog display name:** Checkbox
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

The boolean control. Label, helper, and validation belong to Form Field. Selects or deselects a value or option. It is not interchangeable with Switch. design-system.md §9 names checkbox as a class example.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Checkbox } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/checkbox/Checkbox.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `checked` | `boolean` | Required | none | Sets data-checked. |
| `onCheckedChange` | `(checked: boolean) => void` | Required | none | See Events. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `name` | `string` | Optional | undefined | Passed into the render. |
| `value` | `string` | Optional | undefined | Passed into the render. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `aria-describedby` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-invalid` | `boolean \| "true" \| "false"` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-label` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface CheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  loading?: boolean
  name?: string
  value?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `CheckboxProps`.

## Usage Example

```tsx
import { useState } from "react"
import { Checkbox } from "@joorweb/shared-ui"

export function ExampleCheckbox() {
  const [checked, setChecked] = useState(true)
  return (
    <Checkbox checked={checked} onCheckedChange={setChecked} aria-label={"Example"} />
  )
}
```

## Events

`onCheckedChange: (checked: boolean) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

A handler returns before its callback when `loading` is true.

## States

Boolean props: `checked`, `disabled`, `loading`.

Rendered state attributes: `data-checked`, `data-disabled`, `data-loading`, `data-invalid`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

There is no `label` prop and no label element. Pass `aria-label`, or associate a label through `id` with Label or Form Field. `aria-describedby` is a description, not the name.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-checkbox`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `checked`, `disabled`, `loading`, `invalid`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No `label`, `help`, `validationMessage`, or `operationMessage` prop.

## Discrepancies

- Group 4 lists `label` and optional help and messages. Those props do not exist. The accessible name is the optional `aria-label`. `aria-invalid` is a separate optional prop.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
