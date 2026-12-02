# Drawer

**Catalog display name:** Drawer
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a non-modal edge panel, separate from Dialog. Escape closes it. A panel that enters from the inline edge. The sources do not require this component apart from dialog.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Drawer } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/drawer/Drawer.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `open` | `boolean` | Required | none | Sets data-open. |
| `title` | `ReactNode` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `onDismiss` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `DrawerClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type DrawerClassNames = {
  title?: string
  body?: string
}
export interface DrawerProps {
  open: boolean
  title: ReactNode
  children: ReactNode
  onDismiss: () => void
  className?: string
  classNames?: DrawerClassNames
}
```

Importable from `@joorweb/shared-ui`: `DrawerProps`.

Declared on the component module and not re-exported by the package entry: `DrawerClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `DrawerClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { Drawer } from "@joorweb/shared-ui"

export function ExampleDrawer() {
  const [open, setOpen] = useState(true)
  return (
    <Drawer open={open} onDismiss={() => setOpen(false)} title={"Title"} children={"Content"} />
  )
}
```

## Events

`onDismiss: () => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Boolean props: `open`.

Rendered state attributes: `data-open`, `data-edge`.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content. `children: ReactNode` is caller content.

## Accessibility

Roles in the render: `dialog`.

Keys handled in this component: `Escape`.

## Styling

Stable classes: `jw-drawer`.

`className` is optional.

`classNames` keys: DrawerClassNames.

`data-*` attributes set by this component: `open` (literal "true" when shown), `edge` (literal "inline-start" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
