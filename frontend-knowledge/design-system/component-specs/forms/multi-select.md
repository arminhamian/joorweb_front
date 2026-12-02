# Multi-select

**Catalog display name:** Multi-select
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a checkbox list, not a combobox. Chooses more than one option from a list the application supplies.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { MultiSelect } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/multi-select/MultiSelect.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `options` | `readonly MultiSelectOption[]` | Required | none | Passed into the render. |
| `value` | `readonly string[]` | Required | none | Passed into the render. |
| `onChange` | `(value: string[]) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `MultiSelectClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export interface MultiSelectOption {
  value: string
  label: string
  disabled?: boolean
}
export type MultiSelectClassNames = {
  option?: string
  label?: string
}
export interface MultiSelectProps {
  label: string
  options: readonly MultiSelectOption[]
  value: readonly string[]
  onChange: (value: string[]) => void
  className?: string
  classNames?: MultiSelectClassNames
}
```

Importable from `@joorweb/shared-ui`: `MultiSelectProps`.

Declared on the component module and not re-exported by the package entry: `MultiSelectOption`, `MultiSelectClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `MultiSelectClassNames`, `MultiSelectOption`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { MultiSelect } from "@joorweb/shared-ui"

export function ExampleMultiSelect() {
  const [value, setValue] = useState(["Name"])
  return (
    <MultiSelect value={value} onChange={setValue} label={"Name"} options={[{ value: "one", label: "Name" }]} />
  )
}
```

## Events

`onChange: (value: string[]) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-selected`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `group`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Home and End move an internal index to the ends. ArrowDown and ArrowRight move forward. ArrowUp and ArrowLeft move back. The index wraps. This path does not swap keys for RTL.

## Styling

Stable classes: `jw-multi-select`.

`className` is optional.

`classNames` keys: MultiSelectClassNames.

`data-*` attributes set by this component: `selected`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
