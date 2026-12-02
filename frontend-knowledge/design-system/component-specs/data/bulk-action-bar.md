# Bulk Action Bar

**Catalog display name:** Bulk Action Bar
**Category:** Data
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Actions on a selection. The caller owns the actions and the count.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { BulkActionBar } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/bulk-action-bar/BulkActionBar.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `count` | `number` | Required | none | Sets data-count. |
| `summary` | `ReactNode` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `clearLabel` | `string` | Required | none | Passed into the render. |
| `onClear` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `BulkActionBarClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type BulkActionBarClassNames = {
  summary?: string
  actions?: string
  clear?: string
}
export interface BulkActionBarProps {
  count: number
  summary: ReactNode
  children?: ReactNode
  clearLabel: string
  onClear: () => void
  className?: string
  classNames?: BulkActionBarClassNames
}
```

Importable from `@joorweb/shared-ui`: `BulkActionBarProps`.

Declared on the component module and not re-exported by the package entry: `BulkActionBarClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `BulkActionBarClassNames`, and the package entry does not.

## Usage Example

```tsx
import { BulkActionBar } from "@joorweb/shared-ui"

export function ExampleBulkActionBar() {
  return (
    <BulkActionBar count={2} summary={"Summary"} clearLabel={"Clear"} onClear={() => undefined} />
  )
}
```

## Events

`onClear: () => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-count`.

Hover, focus, and pressed are not props of this component.

## Composition

`summary: ReactNode` is caller content. `children: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `toolbar`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-bulk-action-bar`.

`className` is optional.

`classNames` keys: BulkActionBarClassNames.

`data-*` attributes set by this component: `count`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
