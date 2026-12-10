# Navigation Menu

**Catalog display name:** Navigation Menu
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Renders the entries the caller supplies. It does not own routes or invent a destination. A navigation pattern. The link inventory stays in the application. design-system.md §6.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { NavigationMenu } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/navigation-menu/NavigationMenu.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Accessible name of the navigation landmark. |
| `items` | `readonly NavigationMenuItem[]` | Required | none | Entries, in the caller’s order. Nested `items` stay in that tree. |
| `open` | `boolean` | Optional | false | Sets data-open. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `NavigationMenuClassNames` | Optional | undefined | Attaches page CSS to the list, items, and links. It does not change behavior. |

## Data Types

```ts
export interface NavigationMenuItem {
  /** A real destination. Absent or blank does not become a link. */
  href?: string
  /** Text title. It stays the accessible name. */
  label: string
  current?: boolean
  disabled?: boolean
  onClick?: () => void
  /** Nested entries. They stay visible. This item does not open or close them. */
  items?: readonly NavigationMenuItem[]
  /** Page CSS for this entry's control. It does not change behavior. */
  className?: string
  /** Optional graphic beside the title. The page supplies it and its look. */
  icon?: ReactNode
  /** Optional supplementary mark. The page supplies it and its look. */
  badge?: ReactNode
  /** Supplementary tip. It is not the accessible name and it does not create a destination. */
  tooltip?: string
}
export type NavigationMenuClassNames = {
  list?: string
  item?: string
  link?: string
  icon?: string
  label?: string
  badge?: string
  tooltip?: string
  tip?: string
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

An item with a non-blank `href` renders an anchor. The `href` is the caller’s destination. The component does not rewrite it.

An item with no `href`, or a blank `href`, does not render an anchor and does not receive a substitute destination.

An item with no `href` and no `onClick` renders its label as text. A group title uses this shape. It is not a button and it is not in the tab order.

An item with no `href` and an `onClick` renders a native `button` with `type="button"`. That action is not a navigation destination.

`disabled` renders text with `aria-disabled="true"`. It is not a link and not a button, whether or not `href` or `onClick` was supplied.

`label` stays a string. Callers that pass only `label` render that string and nothing else. `icon` and `badge` are optional caller nodes. When either is present, the control contains the icon, then the text title, then the badge. The icon and the badge are `aria-hidden`. The text title is the accessible name. The component sets no color, size, gap, font, or other visual style. `classNames.icon`, `classNames.label`, and `classNames.badge` are the page’s hooks for those parts. The page decides placement.

`tooltip` is optional supplementary text. A non-blank value wraps the same control in `Tooltip`. The tip is not the accessible name and it is not a destination. A blank `tooltip` adds no tip. The page CSS decides when the tip is visible.

Nested `items` render in a nested list. They are not hidden. The parent does not open or close them. This component has no submenu.

## Usage Example

```tsx
import { NavigationMenu } from "@joorweb/shared-ui"

export function ExampleNavigationMenu() {
  return (
    <NavigationMenu
      label={"Primary"}
      classNames={{ icon: "mark", label: "name", badge: "count", tip: "tip" }}
      items={[
        { href: "/orders", label: "Orders" },
        {
          label: "Catalog",
          items: [{ href: "/orders", label: "Orders" }],
        },
        {
          label: "Dashboard",
          icon: <span>⌂</span>,
          badge: <span>2</span>,
          tooltip: "Dashboard",
          onClick: () => undefined,
        },
      ]}
    />
  )
}
```

The first `Orders` is a link and its accessible name is the string `Orders`. `Catalog` is a title with no destination. `Dashboard` is a button because it has no destination. Its accessible name is `Dashboard`. The graphic and the badge are hidden from that name. The tip repeats the title and does not replace it.

## Events

This component has no callback prop. An item’s `onClick` runs for a link or a button. It does not run for a title or a disabled entry, because those are not controls.

## States

Boolean props: `open`.

Rendered state attributes: `data-open`, `data-current`, `data-disabled`.

`current` sets `aria-current="page"` on the link or the button and keeps that text. It does not set `aria-current` on a title or a disabled entry.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. Nested entries come from `items` on an item. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name of the `nav`.

A link keeps the browser’s keyboard behavior. A button keeps Enter and Space. A title is not a control. This component adds no keyboard shortcut and no arrow-key menu.

## Styling

Stable classes: `jw-navigation-menu`.

`className` is optional.

`classNames` keys: `list`, `item`, `link`, `icon`, `label`, `badge`, `tooltip`, `tip`. `link` is applied only to an anchor. `icon`, `label`, and `badge` are applied only when that part is rendered. `tooltip` and `tip` are applied only when the entry has tip text.

An item’s `className` is applied to that entry’s link, button, or text. It is page CSS.

`data-*` attributes set by this component: `open`, `current`, `disabled`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component. No destination is created for a missing or blank `href`.

## Discrepancies

None between this note and the implementation.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
