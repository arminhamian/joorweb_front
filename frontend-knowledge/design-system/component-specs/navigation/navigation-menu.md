# Navigation Menu

**Catalog display name:** Navigation Menu
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Renders the links the caller supplies. It does not own routes. A navigation pattern. The link inventory stays in the application. design-system.md §6.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { NavigationMenu } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/navigation-menu/NavigationMenu.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly NavigationMenuItem[]` | Required | none | Passed into the render. |
| `open` | `boolean` | Optional | false | Sets data-open. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `NavigationMenuClassNames` | Optional | undefined | Attaches page CSS to the list, items, and links. It does not change behavior. |

## Data Types

```ts
export interface NavigationMenuItem {
  href: string
  label: string
  current?: boolean
  disabled?: boolean
  onClick?: () => void
}
export type NavigationMenuClassNames = {
  list?: string
  item?: string
  link?: string
}
export interface NavigationMenuProps {
  label: string
  items: readonly NavigationMenuItem[]
  open?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the list, items, and links. It does not change behavior. */
  classNames?: NavigationMenuClassNames
}
```

Importable from `@joorweb/shared-ui`: `NavigationMenuItem`, `NavigationMenuProps`.

Declared on the component module and not re-exported by the package entry: `NavigationMenuClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { NavigationMenu } from "@joorweb/shared-ui"

export function ExampleNavigationMenu() {
  return (
    <NavigationMenu label={"Name"} items={[{ href: "/orders", label: "Name" }]} />
  )
}
```

## Events

This component has no callback prop.

## States

Boolean props: `open`.

Rendered state attributes: `data-open`, `data-current`, `data-disabled`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-navigation-menu`.

`className` is optional.

`classNames` keys: NavigationMenuClassNames.

`data-*` attributes set by this component: `open`, `current`, `disabled`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 2 omits `className` and `classNames`. Both exist.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
