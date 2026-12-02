# Data Grid

**Catalog display name:** Data Grid
**Category:** Data
**Layer:** Pattern
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a widget grid beside the table. Arrow keys move the active cell. A second grid beside the table is not decided.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { DataGrid } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/data-grid/DataGrid.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `columns` | `readonly string[]` | Required | none | Passed into the render. |
| `rows` | `readonly (readonly string[])[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface DataGridProps {
  label: string
  columns: readonly string[]
  rows: readonly (readonly string[])[]
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `DataGridProps`.

## Usage Example

```tsx
import { DataGrid } from "@joorweb/shared-ui"

export function ExampleDataGrid() {
  return (
    <DataGrid label={"Name"} columns={["Name"]} rows={[["Name"]]} />
  )
}
```

## Events

Data Grid has no callback. Arrow keys, Home, and End change an internal active cell. The active index is not a prop.

## States

Rendered state attributes: `data-active`.

The active cell is internal React state. It is not a selection API.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `grid`, `row`, `columnheader`, `gridcell`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Home and End move an internal index to the ends. ArrowDown and ArrowRight move forward. ArrowUp and ArrowLeft move back. The index wraps. This path does not swap keys for RTL.

## Styling

Stable classes: `jw-data-grid`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `active`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No column objects, no row id, and no selection callback. Cells are strings.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
