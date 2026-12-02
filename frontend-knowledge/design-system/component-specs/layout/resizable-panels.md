# Resizable Panels

**Catalog display name:** Resizable Panels
**Category:** Layout
**Layer:** Pattern
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the ratio is the size contract. There is no pixel width. Resizable regions are not decided.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ResizablePanels } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/resizable-panels/ResizablePanels.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `primary` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `secondary` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `ratio` | `number` | Required | none | A share from 0 to 1 for the primary pane. The page turns it into a length. |
| `onRatioChange` | `(ratio: number) => void` | Required | none | See Events. |
| `label` | `string` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ResizablePanelsClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type ResizablePanelsClassNames = {
  primary?: string
  secondary?: string
  separator?: string
}
export interface ResizablePanelsProps {
  primary: ReactNode
  secondary: ReactNode
  /** A share from 0 to 1 for the primary pane. The page turns it into a length. */
  ratio: number
  onRatioChange: (ratio: number) => void
  label: string
  className?: string
  classNames?: ResizablePanelsClassNames
}
```

Importable from `@joorweb/shared-ui`: `ResizablePanelsProps`.

Declared on the component module and not re-exported by the package entry: `ResizablePanelsClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ResizablePanelsClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { ResizablePanels } from "@joorweb/shared-ui"

export function ExampleResizablePanels() {
  const [ratio, setRatio] = useState(0.5)
  return (
    <ResizablePanels ratio={ratio} onRatioChange={setRatio} primary={"Example"} secondary={"Example"} label={"Name"} />
  )
}
```

## Events

`onRatioChange: (ratio: number) => void` runs on ArrowRight and ArrowLeft. ArrowRight adds 0.1 and ArrowLeft subtracts 0.1. The value is clamped to 0.1 through 0.9. There is no pointer drag handler.

## States

Rendered state attributes: `data-ratio`.

Hover, focus, and pressed are not props of this component.

## Composition

`primary: ReactNode` is caller content. `secondary: ReactNode` is caller content.

## Accessibility

Roles in the render: `separator`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Keys handled in this component: `ArrowRight`, `ArrowLeft`.

## Styling

Stable classes: `jw-resizable-panels`.

`className` is optional.

`classNames` keys: ResizablePanelsClassNames.

`data-*` attributes set by this component: `ratio`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
