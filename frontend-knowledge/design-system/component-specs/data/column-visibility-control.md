# Column Visibility Control

**Catalog display name:** Column Visibility Control
**Category:** Data
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Chooses which columns are shown. The caller owns column priority.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ColumnVisibilityControl } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/column-visibility-control/ColumnVisibilityControl.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `columns` | `readonly ColumnVisibilityItem[]` | Required | none | Passed into the render. |
| `onChange` | `(columns: ColumnVisibilityItem[]) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ColumnVisibilityItem {
  id: string
  label: string
  visible: boolean
}
export interface ColumnVisibilityControlProps {
  label: string
  columns: readonly ColumnVisibilityItem[]
  onChange: (columns: ColumnVisibilityItem[]) => void
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ColumnVisibilityControlProps`.

Declared on the component module and not re-exported by the package entry: `ColumnVisibilityItem`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ColumnVisibilityItem`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { ColumnVisibilityControl } from "@joorweb/shared-ui"

export function ExampleColumnVisibilityControl() {
  const [columns, setColumns] = useState([{ id: "one", label: "Name", visible: true }])
  return (
    <ColumnVisibilityControl columns={columns} onChange={setColumns} label={"Name"} />
  )
}
```

## Events

`onChange: (columns: ColumnVisibilityItem[]) => void` runs when a checkbox changes. The matching column's `visible` flag is updated and the whole list is passed.

## States

Rendered state attributes: `data-visible`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `group`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-column-visibility`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `visible`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
