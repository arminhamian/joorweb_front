# Execution Progress

**Catalog display name:** Execution Progress
**Category:** Agent
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: one execution's progress composes Progress Indicator. Shows progress while status is executing. Progress is not success.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ExecutionProgress } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/execution-progress/ExecutionProgress.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `value` | `number` | Optional | undefined | Passed into the render. |
| `min` | `number` | Optional | undefined | Passed into the render. |
| `max` | `number` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ExecutionProgressProps {
  label: string
  value?: number
  min?: number
  max?: number
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ExecutionProgressProps`.

## Usage Example

```tsx
import { ExecutionProgress } from "@joorweb/shared-ui"

export function ExampleExecutionProgress() {
  return (
    <ExecutionProgress label={"Name"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-lifecycle`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-execution-progress`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `lifecycle` (literal "executing" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
