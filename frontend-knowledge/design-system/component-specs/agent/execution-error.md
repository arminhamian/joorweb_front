# Execution Error

**Catalog display name:** Execution Error
**Category:** Agent
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

A failure. It is not a completed result. Shows a failure, the reason when one exists, and a recovery path. Failure is not completed.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ExecutionError } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/execution-error/ExecutionError.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `reason` | `ReactNode` | Optional | undefined | Passed into the render. |
| `recovery` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ExecutionErrorClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type ExecutionErrorClassNames = {
  reason?: string
  recovery?: string
}
export interface ExecutionErrorProps {
  children: ReactNode
  reason?: ReactNode
  recovery?: ReactNode
  className?: string
  classNames?: ExecutionErrorClassNames
}
```

Importable from `@joorweb/shared-ui`: `ExecutionErrorProps`.

Declared on the component module and not re-exported by the package entry: `ExecutionErrorClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ExecutionErrorClassNames`, and the package entry does not.

## Usage Example

```tsx
import { ExecutionError } from "@joorweb/shared-ui"

export function ExampleExecutionError() {
  return (
    <ExecutionError children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-lifecycle`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content. `reason: ReactNode` is caller content and is optional. `recovery: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `alert`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-execution-error`.

`className` is optional.

`classNames` keys: ExecutionErrorClassNames.

`data-*` attributes set by this component: `lifecycle` (literal "failed" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
