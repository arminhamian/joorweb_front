# Combobox

**Catalog display name:** Combobox
**Category:** Foundations
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Text plus the caller's list. Label, helper, and validation belong to Form Field. A text control plus a list for a choice the person can type. It does not own the option source.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Combobox } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/combobox/Combobox.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `value` | `string` | Required | none | Passed into the render. |
| `onChange` | `(value: string) => void` | Required | none | See Events. |
| `options` | `readonly ComboboxOption[]` | Required | none | Passed into the render. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `name` | `string` | Optional | undefined | Passed into the render. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `aria-describedby` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-invalid` | `boolean \| "true" \| "false"` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-label` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `className` | `string` | Optional | undefined | Attaches page CSS to the group. It does not change behavior. |
| `classNames` | `ComboboxClassNames` | Optional | undefined | Attaches page CSS to the input, list, and options. It does not change behavior. |

## Data Types

```ts
export interface ComboboxOption {
  value: string
  label: string
}
export type ComboboxClassNames = {
  control?: string
  list?: string
  option?: string
}
export interface ComboboxProps {
  value: string
  onChange: (value: string) => void
  options: readonly ComboboxOption[]
  disabled?: boolean
  loading?: boolean
  name?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS to the group. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the input, list, and options. It does not change behavior. */
  classNames?: ComboboxClassNames
}
```

Importable from `@joorweb/shared-ui`: `ComboboxOption`, `ComboboxProps`.

Declared on the component module and not re-exported by the package entry: `ComboboxClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { useState } from "react"
import { Combobox } from "@joorweb/shared-ui"

export function ExampleCombobox() {
  const [value, setValue] = useState("one")
  return (
    <Combobox value={value} onChange={setValue} options={[{ value: "one", label: "Name" }]} aria-label={"Example"} />
  )
}
```

## Events

`onChange: (value: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

A handler returns before its callback when `loading` is true.

A handler returns before its callback when `loading` or `disabled` is true.

## States

Boolean props: `disabled`, `loading`.

Rendered state attributes: `data-disabled`, `data-loading`, `data-invalid`, `data-expanded`, `data-selected`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `combobox`, `listbox`, `option`.

There is no `label` prop and no label element. Pass `aria-label`, or associate a label through `id` with Label or Form Field. `aria-describedby` is a description, not the name.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

The input is `role="combobox"` with `aria-expanded`, `aria-controls`, and `aria-autocomplete="list"`. Options are buttons with `role="option"` and `aria-selected`. The list is not filtered. There is no arrow-key handler.

## Styling

Stable classes: `jw-combobox`.

`className` is optional.

`classNames` keys: ComboboxClassNames.

`data-*` attributes set by this component: `disabled`, `loading`, `invalid`, `expanded`, `selected`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component. No `label`, `help`, `validationMessage`, or `operationMessage` prop. The option list is not filtered by the text. There is no arrow-key handler.

## Discrepancies

- Group 4 lists `label` and optional messages. Those props do not exist. The accessible name is the optional `aria-label`. Group 4 says arrow keys stay unlisted. This implementation has no arrow-key handler, so that sentence matches the code.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
