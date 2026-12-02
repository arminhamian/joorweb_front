# Loading State

**Catalog display name:** Loading State
**Category:** Feedback
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Work is in progress. Proposed: Spinner and Skeleton stay optional caller content. Work is in progress and the outcome is unknown.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { LoadingState } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/loading-state/LoadingState.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `ReactNode` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `LoadingStateClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type LoadingStateClassNames = {
  label?: string
  body?: string
}
export interface LoadingStateProps {
  label: ReactNode
  children?: ReactNode
  className?: string
  classNames?: LoadingStateClassNames
}
```

Importable from `@joorweb/shared-ui`: `LoadingStateProps`.

Declared on the component module and not re-exported by the package entry: `LoadingStateClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `LoadingStateClassNames`, and the package entry does not.

## Usage Example

```tsx
import { LoadingState } from "@joorweb/shared-ui"

export function ExampleLoadingState() {
  return (
    <LoadingState label={"Name"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`label: ReactNode` is caller content. `children: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `status`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-loading-state`.

`className` is optional.

`classNames` keys: LoadingStateClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
