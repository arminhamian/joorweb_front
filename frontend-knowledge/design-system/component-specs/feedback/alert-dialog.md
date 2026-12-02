# Alert Dialog

**Catalog display name:** Alert Dialog
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: initial focus is dismiss. Escape dismisses and does not confirm. Confirmation for a destructive or sensitive action. The dialog states the consequence. Dismissing it is not approval.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { AlertDialog } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/alert-dialog/AlertDialog.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `open` | `boolean` | Required | none | Sets data-open. |
| `title` | `ReactNode` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `confirmLabel` | `string` | Required | none | Passed into the render. |
| `dismissLabel` | `string` | Required | none | Passed into the render. |
| `onConfirm` | `() => void` | Required | none | See Events. |
| `onDismiss` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `AlertDialogClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type AlertDialogClassNames = {
  title?: string
  body?: string
  confirm?: string
  dismiss?: string
}
export interface AlertDialogProps {
  open: boolean
  title: ReactNode
  children: ReactNode
  confirmLabel: string
  dismissLabel: string
  onConfirm: () => void
  onDismiss: () => void
  className?: string
  classNames?: AlertDialogClassNames
}
```

Importable from `@joorweb/shared-ui`: `AlertDialogProps`.

Declared on the component module and not re-exported by the package entry: `AlertDialogClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `AlertDialogClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { AlertDialog } from "@joorweb/shared-ui"

export function ExampleAlertDialog() {
  const [open, setOpen] = useState(true)
  return (
    <AlertDialog open={open} onDismiss={() => setOpen(false)} onConfirm={() => setOpen(false)} title={"Title"} children={"Content"} confirmLabel={"Confirm"} dismissLabel={"Dismiss"} />
  )
}
```

## Events

`onConfirm: () => void` runs from the confirm button. `onDismiss: () => void` runs from the dismiss button and from Escape. Escape does not confirm. When `open` is false the component renders nothing.

## States

Boolean props: `open`.

Rendered state attributes: `data-open`.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content. `children: ReactNode` is caller content.

## Accessibility

Roles in the render: `alertdialog`.

Keys handled in this component: `Escape`.

When `open` becomes true, focus moves to the dismiss button. Cleanup restores the previously focused element when it is an HTMLElement. There is no Tab cycle trap.

The accessible name comes from the title through `aria-labelledby`.

## Styling

Stable classes: `jw-alert-dialog`.

`className` is optional.

`classNames` keys: AlertDialogClassNames.

`data-*` attributes set by this component: `open` (literal "true" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
