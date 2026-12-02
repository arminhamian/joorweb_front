# Content Container

**Catalog display name:** Content Container
**Category:** Layout
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

The primary content slot. Proposed: width and padding stay in page CSS. The width and padding of the primary content. It does not set a breakpoint.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ContentContainer } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/content-container/ContentContainer.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ContentContainerProps {
  children: ReactNode
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ContentContainerProps`.

## Usage Example

```tsx
import { ContentContainer } from "@joorweb/shared-ui"

export function ExampleContentContainer() {
  return (
    <ContentContainer children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-content-container`.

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
