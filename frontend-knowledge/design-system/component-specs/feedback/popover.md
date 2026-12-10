# Popover

**Catalog display name:** Popover
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: Escape and a pointer outside close it. It does not trap focus. An anchored overlay. design-system.md §8 requires popovers to follow the active direction.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Popover } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/popover/Popover.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `ReactNode` | Required | none | Trigger content. A string is also the panel name. |
| `accessibleName` | `string` | Optional | undefined | Panel name when `label` is not a string. It does not replace a string label. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `PopoverClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type PopoverClassNames = {
  trigger?: string
  panel?: string
}
export interface PopoverProps {
  /** Trigger content. A string is also the panel name. */
  label: ReactNode
  /** Panel name when label is not a string. It does not replace a string label. */
  accessibleName?: string
  children: ReactNode
  className?: string
  classNames?: PopoverClassNames
}
```

Importable from `@joorweb/shared-ui`: `PopoverProps`.

Declared on the component module and not re-exported by the package entry: `PopoverClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `PopoverClassNames`, and the package entry does not.

## Usage Example

```tsx
import { Popover } from "@joorweb/shared-ui"

export function ExamplePopover() {
  return (
    <Popover label={"Name"} children={"Content"} />
  )
}
```

## Events

Popover has no open prop and no dismiss callback. The trigger button toggles internal state. Escape closes it. Blur closes it when focus leaves the root. The source comment mentions a pointer outside. The function closes on blur.

## States

Rendered state attributes: `data-open`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

Roles in the render: `region`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Keys handled in this component: `Escape`.

## Styling

Stable classes: `jw-popover`.

`className` is optional.

`classNames` keys: PopoverClassNames.

`data-*` attributes set by this component: `open`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here. The component comment says a pointer outside closes it. The code closes when focus leaves the root.
