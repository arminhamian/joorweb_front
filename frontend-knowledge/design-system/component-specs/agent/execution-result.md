# Execution Result

**Catalog display name:** Execution Result
**Category:** Agent
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

A confirmed outcome. The caller supplies it after the platform confirms success. Shows what changed, after the platform confirms success, in the units the module uses.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ExecutionResult } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/execution-result/ExecutionResult.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ExecutionResultProps {
  children: ReactNode
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ExecutionResultProps`.

## Usage Example

```tsx
import { ExecutionResult } from "@joorweb/shared-ui"

export function ExampleExecutionResult() {
  return (
    <ExecutionResult children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-lifecycle`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-execution-result`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `lifecycle` (literal "completed" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
