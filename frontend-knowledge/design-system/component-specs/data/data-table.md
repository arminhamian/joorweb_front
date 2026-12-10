# Data Table

**Catalog display name:** Data Table
**Category:** Data
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Rows the caller owns. Proposed: no table library. Rows and headers for a page of data. The export has no row-action slot. The design system owns the pattern. The application owns the query. TanStack Table stays Proposed and is not a dependency.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { DataTable } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/data-table/DataTable.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `columns` | `readonly DataColumn<Row>[]` | Required | none | Passed into the render. |
| `rows` | `readonly Row[]` | Required | none | Passed into the render. |
| `onRowClick` | `(row: Row) => void` | Optional | undefined | Makes rows interactive. Omitted rows stay non-interactive. |
| `rowInteractive` | `(row: Row) => boolean` | Optional | every row with onRowClick | Returning false removes that row from the tab order and from the click. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface DataColumn<Row> {
  id: string
  header: ReactNode
  cell: (row: Row) => ReactNode
}
export interface DataTableProps<Row extends { id: string }> {
  label: string
  columns: readonly DataColumn<Row>[]
  rows: readonly Row[]
  /** Activates a row. Omitted rows stay non-interactive. */
  onRowClick?: (row: Row) => void
  /** When false, that row stays out of the tab order. Defaults to interactive when onRowClick is set. */
  rowInteractive?: (row: Row) => boolean
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `DataTableProps`.

Declared on the component module and not re-exported by the package entry: `DataColumn`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `DataColumn`, and the package entry does not.

## Usage Example

```tsx
import { DataTable } from "@joorweb/shared-ui"

export function ExampleDataTable() {
  const rows = [{ id: "1", name: "Ada" }]
  return (
    <DataTable label="Orders" rows={rows} columns={[{ id: "name", header: "Name", cell: (row) => row.name }]} />
  )
}
```

## Events

`onRowClick` is optional. Without it, a row is not focusable and has no click. With it, an interactive row has `tabIndex={0}`. Enter and Space activate that row when the row itself has focus. ArrowUp and ArrowDown move focus to the previous or next interactive row and skip a non-interactive row. A click on a link, button, or field inside the row does not also activate the row. `rowInteractive` returning false keeps that row out of the tab order and gives it no click. The table does not report selection, sorting, or pagination.

## States

The component does not implement selection, sorting, pagination, loading, empty, or error. A row is identified by `id: string` on the row object.

Hover, focus, and pressed are not props of this component.

## Composition

There is no row-action slot. `columns` and `rows` are the content. `cell` returns the caller node for one row. `header` is the caller node for one column.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

The table caption is `label`. Header cells use `scope="col"`. Each row's React key is `row.id`.

An interactive row is reached with Tab. Enter and Space activate it. ArrowUp and ArrowDown move focus among interactive rows. A non-interactive row has no `tabIndex` and no click. A native button, link, or input inside a cell keeps the browser behavior.

## Styling

Stable classes: `jw-data-table`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No row selection, no sorting, no pagination, and no row-action slot. `data-interactive` is set only when `onRowClick` is passed. TanStack Table is not imported.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.
- Section 14 describes row actions as part of the pattern. The export has no row-action slot, no selection, no sort, and no pagination. A caller can render an action inside `cell`. That is a column, not a slot.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
