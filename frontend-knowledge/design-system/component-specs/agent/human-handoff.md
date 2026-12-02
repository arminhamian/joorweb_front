# Human Handoff

**Catalog display name:** Human Handoff
**Category:** Agent
**Layer:** Pattern
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a request interface. It does not run a transfer backend. Dismiss is not this request. A transfer workflow beyond human approval is not specified. Approval Request covers approval.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { HumanHandoff } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/human-handoff/HumanHandoff.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `submitLabel` | `string` | Required | none | Passed into the render. |
| `onRequest` | `(reason: string) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface HumanHandoffProps {
  label: string
  submitLabel: string
  onRequest: (reason: string) => void
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `HumanHandoffProps`.

## Usage Example

```tsx
import { HumanHandoff } from "@joorweb/shared-ui"

export function ExampleHumanHandoff() {
  return (
    <HumanHandoff label={"Name"} submitLabel={"Request"} onRequest={(reason) => { void reason }} />
  )
}
```

## Events

`onRequest: (reason: string) => void` runs when the form is submitted. The component calls `preventDefault` and passes the current textarea string. That string is internal state. It is not a prop.

## States

Rendered state attributes: `data-lifecycle`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-human-handoff`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `lifecycle` (literal "handoff" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
