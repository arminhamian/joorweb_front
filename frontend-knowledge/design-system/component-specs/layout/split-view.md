# Split View

**Catalog display name:** Split View
**Category:** Layout
**Layer:** Pattern
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a shared two-slot region. It does not resize. A two-pane workspace is not decided outside Builder’s own editor chrome.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { SplitView } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/split-view/SplitView.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `primary` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `secondary` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `SplitViewClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type SplitViewClassNames = {
  primary?: string
  secondary?: string
}
export interface SplitViewProps {
  primary: ReactNode
  secondary: ReactNode
  className?: string
  classNames?: SplitViewClassNames
}
```

Importable from `@joorweb/shared-ui`: `SplitViewProps`.

Declared on the component module and not re-exported by the package entry: `SplitViewClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `SplitViewClassNames`, and the package entry does not.

## Usage Example

```tsx
import { SplitView } from "@joorweb/shared-ui"

export function ExampleSplitView() {
  return (
    <SplitView primary={"Example"} secondary={"Example"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`primary: ReactNode` is caller content. `secondary: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-split-view`.

`className` is optional.

`classNames` keys: SplitViewClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
