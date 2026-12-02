# Empty State

**Catalog display name:** Empty State
**Category:** Feedback
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

There is nothing to show. The caller supplies the next step when one exists.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { EmptyState } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/empty-state/EmptyState.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `title` | `ReactNode` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `action` | `ReactNode` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `EmptyStateClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type EmptyStateClassNames = {
  title?: string
  body?: string
  action?: string
}
export interface EmptyStateProps {
  title: ReactNode
  children?: ReactNode
  action?: ReactNode
  className?: string
  classNames?: EmptyStateClassNames
}
```

Importable from `@joorweb/shared-ui`: `EmptyStateProps`.

Declared on the component module and not re-exported by the package entry: `EmptyStateClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `EmptyStateClassNames`, and the package entry does not.

## Usage Example

```tsx
import { EmptyState } from "@joorweb/shared-ui"

export function ExampleEmptyState() {
  return (
    <EmptyState title={"Title"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content. `children: ReactNode` is caller content and is optional. `action: ReactNode` is caller content and is optional.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-empty-state`.

`className` is optional.

`classNames` keys: EmptyStateClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
