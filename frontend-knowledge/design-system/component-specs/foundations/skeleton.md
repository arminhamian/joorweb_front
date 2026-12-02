# Skeleton

**Catalog display name:** Skeleton
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

A loading placeholder. It does not invent the missing content and it is not success. A loading placeholder. Loading is required. This particular placeholder is not.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Skeleton } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/skeleton/Skeleton.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface SkeletonProps {
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: the component value only.

Declared on the component module and not re-exported by the package entry: `SkeletonProps`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { Skeleton } from "@joorweb/shared-ui"

export function ExampleSkeleton() {
  return (
    <Skeleton className="page" />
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

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-skeleton`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 4 says the current props are none. `className` exists. The component does not animate and imports no stylesheet.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
