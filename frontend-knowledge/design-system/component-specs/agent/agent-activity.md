# Agent Activity

**Catalog display name:** Agent Activity
**Category:** Agent
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Current activity. It does not claim success. Shows what the agent is doing now, without claiming success.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { AgentActivity } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/agent-activity/AgentActivity.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `text` | `string` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface AgentActivityProps {
  text: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `AgentActivityProps`.

## Usage Example

```tsx
import { AgentActivity } from "@joorweb/shared-ui"

export function ExampleAgentActivity() {
  return (
    <AgentActivity text={"Hello"} />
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

Roles in the render: `status`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-agent-activity`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `lifecycle` (literal "activity" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
