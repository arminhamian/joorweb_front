# Tool Activity

**Catalog display name:** Tool Activity
**Category:** Agent
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: the caller names the tool. This component has no tool catalog and no secret field. Shows an individual tool operation initiated by an Agent. It does not show secrets. The tool catalog is Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ToolActivity } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/tool-activity/ToolActivity.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `name` | `string` | Required | none | Passed into the render. |
| `detail` | `string` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ToolActivityProps {
  name: string
  detail?: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ToolActivityProps`.

## Usage Example

```tsx
import { ToolActivity } from "@joorweb/shared-ui"

export function ExampleToolActivity() {
  return (
    <ToolActivity name={"field"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-tool`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-tool-activity`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `tool`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
