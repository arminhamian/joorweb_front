# Error State

**Catalog display name:** Error State
**Category:** Feedback
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the five catalog failure classes. The platform names the class. The attempt failed. The message distinguishes validation, authentication, permission, network, and server errors when the platform reports them. Rules §9.4.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ErrorState } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/error-state/ErrorState.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `kind` | `ErrorKind` | Required | none | Sets data-kind. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `recovery` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ErrorStateClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type ErrorKind = "validation" | "authentication" | "permission" | "network" | "server"
export type ErrorStateClassNames = {
  message?: string
  recovery?: string
}
export interface ErrorStateProps {
  kind: ErrorKind
  children: ReactNode
  recovery?: ReactNode
  className?: string
  classNames?: ErrorStateClassNames
}
```

Importable from `@joorweb/shared-ui`: `ErrorStateProps`.

Declared on the component module and not re-exported by the package entry: `ErrorKind`, `ErrorStateClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ErrorKind`, `ErrorStateClassNames`, and the package entry does not.

## Usage Example

```tsx
import { ErrorState } from "@joorweb/shared-ui"

export function ExampleErrorState() {
  return (
    <ErrorState kind={"validation"} children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-kind`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content. `recovery: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `alert`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-error-state`.

`className` is optional.

`classNames` keys: ErrorStateClassNames.

`data-*` attributes set by this component: `kind`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
