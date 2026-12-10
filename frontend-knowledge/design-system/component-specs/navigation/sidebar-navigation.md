# Sidebar Navigation

**Catalog display name:** Sidebar Navigation
**Category:** Navigation
**Layer:** Pattern
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a region around caller links. It does not own the Admin module list. A side region for navigation. Shells do not share one information architecture. Admin’s module list stays Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { SidebarNavigation } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/sidebar-navigation/SidebarNavigation.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly NavigationMenuItem[]` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `SidebarNavigationClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type SidebarNavigationClassNames = {
  menu?: string
  extra?: string
}
export interface SidebarNavigationProps {
  label: string
  items: readonly NavigationMenuItem[]
  children?: ReactNode
  className?: string
  classNames?: SidebarNavigationClassNames
}
export interface NavigationMenuItem {
  /** A real destination. Absent or blank does not become a link. */
  href?: string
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
```

Importable from `@joorweb/shared-ui`: `SidebarNavigationProps`, `NavigationMenuItem`.

`items` are `NavigationMenuItem` entries. `href` is optional there. This region does not invent a destination for an entry that has none. See `component-specs/navigation/navigation-menu.md`.

Declared on the component module and not re-exported by the package entry: `SidebarNavigationClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `SidebarNavigationClassNames`, and the package entry does not.

## Usage Example

```tsx
import { SidebarNavigation } from "@joorweb/shared-ui"

export function ExampleSidebarNavigation() {
  return (
    <SidebarNavigation label={"Name"} items={[{ href: "/orders", label: "Name" }]} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content and is optional.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-sidebar-navigation`.

`className` is optional.

`classNames` keys: SidebarNavigationClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
