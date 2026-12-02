# Sort Control

**Catalog display name:** Sort Control
**Category:** Data
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: direction is data and text. There is no indicator glyph. Changes sort. The indicator mirrors with direction. design-system.md §8.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { SortControl } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/sort-control/SortControl.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `field` | `string` | Required | none | Sets data-field. |
| `direction` | `SortDirection` | Required | none | Sets data-direction. |
| `onChange` | `(direction: SortDirection) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export type SortDirection = "asc" | "desc"
export interface SortControlProps {
  label: string
  field: string
  direction: SortDirection
  onChange: (direction: SortDirection) => void
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `SortControlProps`.

Declared on the component module and not re-exported by the package entry: `SortDirection`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `SortDirection`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { SortControl } from "@joorweb/shared-ui"

export function ExampleSortControl() {
  const [direction, setDirection] = useState<"asc" | "desc">("asc")
  return (
    <SortControl direction={direction} onChange={setDirection} label={"Name"} field={"name"} />
  )
}
```

## Events

`onChange: (direction: SortDirection) => void` runs on click with the opposite of the current `direction`. The button text is the field and the current direction.

## States

Rendered state attributes: `data-field`, `data-direction`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-sort-control`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `field`, `direction`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
