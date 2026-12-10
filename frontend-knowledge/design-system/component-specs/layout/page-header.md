# Page Header

**Catalog display name:** Page Header
**Category:** Layout
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

The title of a page. Section Header is the title of a section. The title and actions of a page. design-system.md §9 names page header as a composite example. Rules §14.2 require consistent page headers.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { PageHeader } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/page-header/PageHeader.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `title` | `ReactNode` | Required | none | Heading content. |
| `subtitle` | `ReactNode` | Optional | undefined | Renders after the heading. It is not inside the heading. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | Optional | 1 | Proposed: a page title is level 1 unless the caller passes another level. |
| `actions` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `PageHeaderClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type PageHeaderClassNames = {
  title?: string
  subtitle?: string
  actions?: string
}
export interface PageHeaderProps {
  title: ReactNode
  /** Sits after the heading. It is not part of the heading. */
  subtitle?: ReactNode
  /** Proposed: a page title is level 1 unless the caller passes another level. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  actions?: ReactNode
  className?: string
  classNames?: PageHeaderClassNames
}
```

Importable from `@joorweb/shared-ui`: `PageHeaderProps`.

Declared on the component module and not re-exported by the package entry: `PageHeaderClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `PageHeaderClassNames`, and the package entry does not.

## Usage Example

```tsx
import { PageHeader } from "@joorweb/shared-ui"

export function ExamplePageHeader() {
  return (
    <PageHeader title={"Title"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content. `actions: ReactNode` is caller content and is optional.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-page-header`.

`className` is optional.

`classNames` keys: `title`, `subtitle`, `actions`.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
