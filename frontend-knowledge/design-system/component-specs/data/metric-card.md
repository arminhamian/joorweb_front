# Metric Card

**Catalog display name:** Metric Card
**Category:** Data
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

A confirmed value. The caller supplies the number. Placeholder text is not a result. A dashboard summary of a confirmed value. It does not invent a metric. Placeholder numbers are never real results.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { MetricCard } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/metric-card/MetricCard.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `value` | `string` | Required | none | Passed into the render. |
| `icon` | `ReactNode` | Optional | undefined | Rendered before the heading and hidden from the name. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `MetricCardClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type MetricCardClassNames = {
  icon?: string
  label?: string
  value?: string
}
export interface MetricCardProps {
  label: string
  value: string
  /** Hidden from the name. The label stays the heading. */
  icon?: ReactNode
  className?: string
  classNames?: MetricCardClassNames
}
```

Importable from `@joorweb/shared-ui`: `MetricCardProps`.

Declared on the component module and not re-exported by the package entry: `MetricCardClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `MetricCardClassNames`, and the package entry does not.

## Usage Example

```tsx
import { MetricCard } from "@joorweb/shared-ui"

export function ExampleMetricCard() {
  return (
    <MetricCard label={"Name"} value={"one"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-metric-card`.

`className` is optional.

`classNames` keys: MetricCardClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
