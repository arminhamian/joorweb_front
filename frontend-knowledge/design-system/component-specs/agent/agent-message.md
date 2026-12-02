# Agent Message

**Catalog display name:** Agent Message
**Category:** Agent
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Text the platform supplied. Proposed: voice is an optional caller adapter, not a pipeline. Shows a text message. Voice transport stays Open. The component does not invent memory or identity.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { AgentMessage } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/agent-message/AgentMessage.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `author` | `string` | Required | none | Passed into the render. |
| `text` | `string` | Required | none | Passed into the render. |
| `onVoice` | `() => void` | Optional | undefined | See Events. |
| `voiceLabel` | `string` | Optional | "Play" | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface AgentMessageProps {
  author: string
  text: string
  onVoice?: () => void
  voiceLabel?: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `AgentMessageProps`.

## Usage Example

```tsx
import { AgentMessage } from "@joorweb/shared-ui"

export function ExampleAgentMessage() {
  return (
    <AgentMessage author={"Ada"} text={"Hello"} onVoice={() => undefined} />
  )
}
```

## Events

`onVoice?: () => void` is optional. The component calls it from a DOM handler. It does not call it while rendering.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-agent-message`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
