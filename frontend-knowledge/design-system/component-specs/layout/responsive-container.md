# Responsive Container

**Catalog display name:** Responsive Container
**Category:** Layout
**Layer:** Composite
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the page chooses the mode. This wrapper does not read viewport pixels. Responsive behavior is required. A wrapper component for it is not.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ResponsiveContainer } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/responsive-container/ResponsiveContainer.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `mode` | `ResponsiveMode` | Required | none | Sets data-mode. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export type ResponsiveMode = "compact" | "regular"
export interface ResponsiveContainerProps {
  mode: ResponsiveMode
  children: ReactNode
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ResponsiveContainerProps`.

Declared on the component module and not re-exported by the package entry: `ResponsiveMode`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ResponsiveMode`, and the package entry does not.

## Usage Example

```tsx
import { ResponsiveContainer } from "@joorweb/shared-ui"

export function ExampleResponsiveContainer() {
  return (
    <ResponsiveContainer mode={"compact"} children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-mode`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-responsive-container`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `mode`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
