# Context Menu

**Catalog display name:** Context Menu
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a menu on a target, separate from Dropdown Menu. The page places it. A menu tied to a target. The sources name menus, not this separate component.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ContextMenu } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/context-menu/ContextMenu.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly MenuAction[]` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ContextMenuClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type ContextMenuClassNames = {
  menu?: string
  item?: string
}
export interface ContextMenuProps {
  label: string
  items: readonly MenuAction[]
  children: ReactNode
  className?: string
  classNames?: ContextMenuClassNames
}
export interface MenuAction {
  id: string
  label: string
  disabled?: boolean
  onSelect: () => void
}
```

Importable from `@joorweb/shared-ui`: `ContextMenuProps`.

Declared on the component module and not re-exported by the package entry: `ContextMenuClassNames`, `MenuAction`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ContextMenuClassNames`, and the package entry does not.

## Usage Example

```tsx
import { ContextMenu } from "@joorweb/shared-ui"

export function ExampleContextMenu() {
  return (
    <ContextMenu label={"Name"} items={[{ id: "one", label: "Name", onSelect: () => undefined }]} children={"Content"} />
  )
}
```

## Events

Each `MenuAction` has `onSelect: () => void`. A click on an enabled item calls it and closes the menu. The menu opens from the target's `contextmenu` event, which calls `preventDefault`. Escape closes the menu.

A disabled item does not call its selection callback.

## States

Rendered state attributes: `data-open`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

Roles in the render: `menu`, `menuitem`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Keys handled in this component: `Escape`.

## Styling

Stable classes: `jw-context-menu`.

`className` is optional.

`classNames` keys: ContextMenuClassNames.

`data-*` attributes set by this component: `open`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
