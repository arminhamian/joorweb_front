# Dialog

**Catalog display name:** Dialog
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: Escape dismisses. Focus moves in and returns. Dismiss is not confirmation. A focused surface over the task. design-system.md §9 names dialog as a composite example. Focus returns to the invoker.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Dialog } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/dialog/Dialog.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `open` | `boolean` | Required | none | Sets data-open. |
| `title` | `ReactNode` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `onDismiss` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `DialogClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type DialogClassNames = {
  title?: string
  body?: string
}
export interface DialogProps {
  open: boolean
  title: ReactNode
  children: ReactNode
  onDismiss: () => void
  className?: string
  classNames?: DialogClassNames
}
```

Importable from `@joorweb/shared-ui`: `DialogProps`.

Declared on the component module and not re-exported by the package entry: `DialogClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `DialogClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { Dialog } from "@joorweb/shared-ui"

export function ExampleDialog() {
  const [open, setOpen] = useState(true)
  return (
    <Dialog open={open} onDismiss={() => setOpen(false)} title={"Title"} children={"Content"} />
  )
}
```

## Events

`onDismiss: () => void` runs when Escape is pressed. The component calls `preventDefault`. There is no confirm callback. When `open` is false the component renders nothing.

## States

Boolean props: `open`.

Rendered state attributes: `data-open`.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content. `children: ReactNode` is caller content.

## Accessibility

Roles in the render: `dialog`.

Keys handled in this component: `Escape`.

When `open` becomes true, focus moves to the dialog element (`tabIndex={-1}`). Cleanup restores the previously focused element when it is an HTMLElement. There is no Tab cycle trap.

The accessible name comes from the title through `aria-labelledby`.

## Styling

Stable classes: `jw-dialog`.

`className` is optional.

`classNames` keys: DialogClassNames.

`data-*` attributes set by this component: `open` (literal "true" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
