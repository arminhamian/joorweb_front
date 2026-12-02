# Dropdown Menu

**Catalog display name:** Dropdown Menu
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: Escape closes and arrow keys move. The caller owns each action. A menu of actions. Rules §5.2 name dropdowns and menus.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { DropdownMenu } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/dropdown-menu/DropdownMenu.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly MenuAction[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `DropdownMenuClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export interface MenuAction {
  id: string
  label: string
  disabled?: boolean
  onSelect: () => void
}
export type DropdownMenuClassNames = {
  trigger?: string
  menu?: string
  item?: string
}
export interface DropdownMenuProps {
  label: string
  items: readonly MenuAction[]
  className?: string
  classNames?: DropdownMenuClassNames
}
```

Importable from `@joorweb/shared-ui`: `DropdownMenuProps`.

Declared on the component module and not re-exported by the package entry: `MenuAction`, `DropdownMenuClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `DropdownMenuClassNames`, `MenuAction`, and the package entry does not.

## Usage Example

```tsx
import { DropdownMenu } from "@joorweb/shared-ui"

export function ExampleDropdownMenu() {
  return (
    <DropdownMenu label={"Name"} items={[{ id: "one", label: "Name", onSelect: () => undefined }]} />
  )
}
```

## Events

The component has no callback of its own. Each `MenuAction` has `onSelect: () => void`. A click on an enabled item calls `onSelect` and then closes the menu. A disabled item does not call it. Escape closes the menu and does not call `onSelect`.

A disabled item does not call its selection callback.

## States

Rendered state attributes: `data-open`, `data-active`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `menu`, `menuitem`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Home and End move an internal index to the ends. ArrowDown and ArrowRight move forward. ArrowUp and ArrowLeft move back. The index wraps. This path does not swap keys for RTL.

## Styling

Stable classes: `jw-dropdown-menu`.

`className` is optional.

`classNames` keys: DropdownMenuClassNames.

`data-*` attributes set by this component: `open`, `active`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
