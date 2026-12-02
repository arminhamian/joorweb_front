# Card

**Catalog display name:** Card
**Category:** Layout
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

One subject. The page owns the surface. A surface that groups one subject. It uses tokenized color and radius once those tokens are approved.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Card } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/card/Card.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `title` | `ReactNode` | Optional | undefined | Passed into the render. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface CardProps {
  title?: ReactNode
  children: ReactNode
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `CardProps`.

## Usage Example

```tsx
import { Card } from "@joorweb/shared-ui"

export function ExampleCard() {
  return (
    <Card children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content and is optional. `children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-card`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
