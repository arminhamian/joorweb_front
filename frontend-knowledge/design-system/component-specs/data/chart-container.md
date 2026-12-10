# Chart Container

**Catalog display name:** Chart Container
**Category:** Data
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the series is the contract. A renderer is caller content. The table is the accessible form. A region for a chart of confirmed data. colors.md allows accent on a chart series. Apache ECharts stays Proposed and is not a dependency.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ChartContainer } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/chart-container/ChartContainer.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `series` | `readonly ChartSeries[]` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `table` | `ReactNode` | Optional | undefined | Replaces the Series, X, and Y table. Omitted keeps that table. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ChartContainerClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export interface ChartPoint {
  x: string
  y: string
}
export interface ChartSeries {
  id: string
  label: string
  points: readonly ChartPoint[]
}
export type ChartContainerClassNames = {
  table?: string
  plot?: string
}
export interface ChartContainerProps {
  label: string
  series: readonly ChartSeries[]
  children?: ReactNode
  /** Replaces the Series, X, and Y table. Omitted keeps that table. */
  table?: ReactNode
  className?: string
  classNames?: ChartContainerClassNames
}
```

Importable from `@joorweb/shared-ui`: `ChartContainerProps`.

Declared on the component module and not re-exported by the package entry: `ChartPoint`, `ChartSeries`, `ChartContainerClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ChartContainerClassNames`, `ChartPoint`, `ChartSeries`, and the package entry does not.

## Usage Example

```tsx
import { ChartContainer } from "@joorweb/shared-ui"

export function ExampleChartContainer() {
  return (
    <ChartContainer label={"Name"} series={[{ id: "one", label: "Name", points: [{ x: "Example", y: "Example" }] }]} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content and is optional.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-chart-container`.

`className` is optional.

`classNames` keys: ChartContainerClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component. No chart library is imported. The accessible form is an HTML table of the series. `children` is an optional plot the caller draws.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
