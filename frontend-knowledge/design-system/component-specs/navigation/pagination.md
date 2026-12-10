# Pagination

**Catalog display name:** Pagination
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Moves through pages the caller owns. Proposed: page size stays outside this control. Moves through a page of a large set. Rules §§9.3 and 11 require pagination. The component does not own the query.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Pagination } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/pagination/Pagination.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `page` | `number` | Required | none | Passed into the render. |
| `pageCount` | `number` | Required | none | Passed into the render. |
| `onPageChange` | `(page: number) => void` | Required | none | See Events. |
| `formatPage` | `(page: number) => string` | Optional | `(page) => String(page)` | The caller supplies the digits, including Persian. The page number passed to `onPageChange` stays a number. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `PaginationClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type PaginationClassNames = {
  list?: string
  page?: string
}
export interface PaginationProps {
  label: string
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  /** Page label. Omitted labels stay decimal digits. */
  formatPage?: (page: number) => string
  className?: string
  classNames?: PaginationClassNames
}
```

Importable from `@joorweb/shared-ui`: `PaginationProps`.

Declared on the component module and not re-exported by the package entry: `PaginationClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `PaginationClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { Pagination } from "@joorweb/shared-ui"

export function ExamplePagination() {
  const [page, setPage] = useState(1)
  return (
    <Pagination page={page} onPageChange={setPage} label={"Name"} pageCount={3} />
  )
}
```

## Events

`onPageChange: (page: number) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-current`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-pagination`.

`className` is optional.

`classNames` keys: PaginationClassNames.

`data-*` attributes set by this component: `current`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
