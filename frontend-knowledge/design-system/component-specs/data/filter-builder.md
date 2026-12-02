# Filter Builder

**Catalog display name:** Filter Builder
**Category:** Data
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the caller owns the expression. This edits the condition list. The filter UI for a data region. The application owns the query and any filter expression. The expression language is Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { FilterBuilder } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/filter-builder/FilterBuilder.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `conditions` | `readonly FilterCondition[]` | Required | none | Passed into the render. |
| `fields` | `readonly string[]` | Required | none | Passed into the render. |
| `operators` | `readonly string[]` | Required | none | Passed into the render. |
| `onChange` | `(conditions: FilterCondition[]) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface FilterCondition {
  id: string
  field: string
  operator: string
  value: string
}
export interface FilterBuilderProps {
  label: string
  conditions: readonly FilterCondition[]
  fields: readonly string[]
  operators: readonly string[]
  onChange: (conditions: FilterCondition[]) => void
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `FilterBuilderProps`.

Declared on the component module and not re-exported by the package entry: `FilterCondition`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `FilterCondition`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { FilterBuilder } from "@joorweb/shared-ui"

export function ExampleFilterBuilder() {
  const [conditions, setConditions] = useState([{ id: "one", field: "name", operator: "Example", value: "one" }])
  return (
    <FilterBuilder conditions={conditions} onChange={setConditions} label={"Name"} fields={["Name"]} operators={["Name"]} />
  )
}
```

## Events

`onChange: (conditions: FilterCondition[]) => void` runs when a condition's field, operator, or value select or input changes. The component replaces that condition and passes the whole list.

## States

Rendered state attributes: `data-condition`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `group`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-filter-builder`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `condition`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
