# Collapsible Section

**Catalog display name:** Collapsible Section
**Category:** Layout
**Layer:** Composite
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a generic disclosure. Builder section management stays in Builder. A generic collapse control is not decided. Builder section management stays in the Builder candidates.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { CollapsibleSection } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/collapsible-section/CollapsibleSection.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `title` | `ReactNode` | Required | none | Passed into the render. |
| `open` | `boolean` | Required | none | Sets data-open. |
| `onOpenChange` | `(open: boolean) => void` | Required | none | See Events. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `CollapsibleSectionClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type CollapsibleSectionClassNames = {
  trigger?: string
  body?: string
}
export interface CollapsibleSectionProps {
  title: ReactNode
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  className?: string
  classNames?: CollapsibleSectionClassNames
}
```

Importable from `@joorweb/shared-ui`: `CollapsibleSectionProps`.

Declared on the component module and not re-exported by the package entry: `CollapsibleSectionClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `CollapsibleSectionClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { CollapsibleSection } from "@joorweb/shared-ui"

export function ExampleCollapsibleSection() {
  const [open, setOpen] = useState(true)
  return (
    <CollapsibleSection open={open} onOpenChange={setOpen} title={"Title"} children={"Content"} />
  )
}
```

## Events

`onOpenChange: (open: boolean) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Boolean props: `open`.

Rendered state attributes: `data-open`.

Hover, focus, and pressed are not props of this component.

## Composition

`title: ReactNode` is caller content. `children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-collapsible-section`.

`className` is optional.

`classNames` keys: CollapsibleSectionClassNames.

`data-*` attributes set by this component: `open`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
