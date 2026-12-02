# Status Indicator

**Catalog display name:** Status Indicator
**Category:** Data
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Text for a platform status. Proposed: tone is a page hook, not a color or a vocabulary. Text, with an optional color cue, for a status the platform supplies. It does not define the status vocabulary.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { StatusIndicator } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/status-indicator/StatusIndicator.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `tone` | `string` | Optional | undefined | Sets data-tone. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface StatusIndicatorProps {
  label: string
  tone?: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `StatusIndicatorProps`.

## Usage Example

```tsx
import { StatusIndicator } from "@joorweb/shared-ui"

export function ExampleStatusIndicator() {
  return (
    <StatusIndicator label={"Name"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-tone`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-status-indicator`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `tone`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
