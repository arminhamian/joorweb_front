# Approval Request

**Catalog display name:** Approval Request
**Category:** Agent
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: an inline request. The caller may place it in a Dialog. Dismiss is not approval. Asks a person to approve. Approval is not completion. Dismissing it is not approval.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ApprovalRequest } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/approval-request/ApprovalRequest.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `summary` | `ReactNode` | Required | none | Passed into the render. |
| `approveLabel` | `string` | Required | none | Passed into the render. |
| `dismissLabel` | `string` | Required | none | Passed into the render. |
| `onApprove` | `() => void` | Required | none | See Events. |
| `onDismiss` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ApprovalRequestClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type ApprovalRequestClassNames = {
  approve?: string
  dismiss?: string
}
export interface ApprovalRequestProps {
  summary: ReactNode
  approveLabel: string
  dismissLabel: string
  onApprove: () => void
  onDismiss: () => void
  className?: string
  classNames?: ApprovalRequestClassNames
}
```

Importable from `@joorweb/shared-ui`: `ApprovalRequestProps`.

Declared on the component module and not re-exported by the package entry: `ApprovalRequestClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ApprovalRequestClassNames`, and the package entry does not.

## Usage Example

```tsx
import { ApprovalRequest } from "@joorweb/shared-ui"

export function ExampleApprovalRequest() {
  return (
    <ApprovalRequest summary={"Summary"} approveLabel={"Approve"} dismissLabel={"Dismiss"} onApprove={() => undefined} onDismiss={() => undefined} />
  )
}
```

## Events

`onApprove: () => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

`onDismiss: () => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-lifecycle`.

Hover, focus, and pressed are not props of this component.

## Composition

`summary: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-approval-request`.

`className` is optional.

`classNames` keys: ApprovalRequestClassNames.

`data-*` attributes set by this component: `lifecycle` (literal "pending" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
