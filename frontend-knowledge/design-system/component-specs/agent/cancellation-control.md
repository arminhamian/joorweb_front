# Cancellation Control

**Catalog display name:** Cancellation Control
**Category:** Agent
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the caller decides that this operation can be stopped. A request is not a confirmed stop. Requests cancellation while work is pending or executing. Which operations can be stopped is Open. Closing a panel is not cancellation.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { CancellationControl } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/cancellation-control/CancellationControl.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `enabled` | `boolean` | Required | none | Sets data-enabled. |
| `onCancel` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface CancellationControlProps {
  label: string
  enabled: boolean
  onCancel: () => void
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `CancellationControlProps`.

## Usage Example

```tsx
import { CancellationControl } from "@joorweb/shared-ui"

export function ExampleCancellationControl() {
  return (
    <CancellationControl label={"Name"} enabled={true} onCancel={() => undefined} />
  )
}
```

## Events

`onCancel: () => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

The handler returns before the callback when `enabled` is false.

## States

Boolean props: `enabled`.

Rendered state attributes: `data-enabled`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-cancellation-control`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `enabled`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
