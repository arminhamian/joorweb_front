# Section Header

**Catalog display name:** Section Header
**Category:** Layout
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Shows a section title and the actions the caller supplies. It does not implement those actions. The title and actions of a section.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { SectionHeader } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/section-header/SectionHeader.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `title` | `ReactNode` | Required | none | Heading content. The caller supplies any emphasis. This component adds no page class. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | Required | none | Passed into the render. |
| `actions` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `SectionHeaderClassNames` | Optional | undefined | Attaches page CSS to the title and the actions. It does not change behavior. |

## Data Types

```ts
export type SectionHeaderClassNames = {
  title?: string
  actions?: string
}
export interface SectionHeaderProps {
  /** Heading content. The caller supplies any emphasis. This component adds no page class. */
  title: ReactNode
  level: 1 | 2 | 3 | 4 | 5 | 6
  actions?: ReactNode
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the title and the actions. It does not change behavior. */
  classNames?: SectionHeaderClassNames
}
```

Importable from `@joorweb/shared-ui`: `SectionHeaderProps`.

Declared on the component module and not re-exported by the package entry: `SectionHeaderClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { SectionHeader } from "@joorweb/shared-ui"

export function ExampleSectionHeader() {
  return (
    <SectionHeader title={"Title"} level={1} />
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

Stable classes: `jw-section-header`.

`className` is optional.

`classNames` keys: SectionHeaderClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 3 omits `className` and `classNames`. Both exist.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
