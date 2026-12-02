# Table Toolbar

**Catalog display name:** Table Toolbar
**Category:** Data
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Table actions and filters. It does not own the query. The place for table-level actions and filters. It does not own the query.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { TableToolbar } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/table-toolbar/TableToolbar.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `actions` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `filters` | `ReactNode` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `TableToolbarClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type TableToolbarClassNames = {
  actions?: string
  filters?: string
}
export interface TableToolbarProps {
  label: string
  actions?: ReactNode
  filters?: ReactNode
  className?: string
  classNames?: TableToolbarClassNames
}
```

Importable from `@joorweb/shared-ui`: `TableToolbarProps`.

Declared on the component module and not re-exported by the package entry: `TableToolbarClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `TableToolbarClassNames`, and the package entry does not.

## Usage Example

```tsx
import { TableToolbar } from "@joorweb/shared-ui"

export function ExampleTableToolbar() {
  return (
    <TableToolbar label={"Name"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`actions: ReactNode` is caller content and is optional. `filters: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `toolbar`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-table-toolbar`.

`className` is optional.

`classNames` keys: TableToolbarClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
