# Agent Proposal

**Catalog display name:** Agent Proposal
**Category:** Agent
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

An operation that could run. Nothing has run. Shows an operation that could run. Nothing has run.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { AgentProposal } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/agent-proposal/AgentProposal.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `summary` | `ReactNode` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface AgentProposalProps {
  summary: ReactNode
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `AgentProposalProps`.

## Usage Example

```tsx
import { AgentProposal } from "@joorweb/shared-ui"

export function ExampleAgentProposal() {
  return (
    <AgentProposal summary={"Summary"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-lifecycle`.

Hover, focus, and pressed are not props of this component.

## Composition

`summary: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-agent-proposal`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `lifecycle` (literal "proposed" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
