# Breadcrumbs

**Catalog display name:** Breadcrumbs
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a shared location trail. The caller supplies the items. A location trail. The sources do not require this component.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Breadcrumbs } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/breadcrumbs/Breadcrumbs.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly BreadcrumbItem[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `BreadcrumbsClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export interface BreadcrumbItem {
  /** Omitted or blank items are text. The component does not invent an href. */
  href?: string
  label: string
  current?: boolean
}
export type BreadcrumbsClassNames = {
  list?: string
  item?: string
  link?: string
}
export interface BreadcrumbsProps {
  label: string
  items: readonly BreadcrumbItem[]
  className?: string
  classNames?: BreadcrumbsClassNames
}
```

Importable from `@joorweb/shared-ui`: `BreadcrumbsProps`.

Declared on the component module and not re-exported by the package entry: `BreadcrumbItem`, `BreadcrumbsClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `BreadcrumbItem`, `BreadcrumbsClassNames`, and the package entry does not.

## Usage Example

```tsx
import { Breadcrumbs } from "@joorweb/shared-ui"

export function ExampleBreadcrumbs() {
  return (
    <Breadcrumbs label={"Name"} items={[{ href: "/orders", label: "Name" }]} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-current`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

An item with a non-blank `href` that is not current is a link. A current item is text with `aria-current="page"`. An item with no `href`, or a blank `href`, is text. The component does not invent an address.

## Styling

Stable classes: `jw-breadcrumbs`.

`className` is optional.

`classNames` keys: BreadcrumbsClassNames.

`data-*` attributes set by this component: `current`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
