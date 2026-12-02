# Tooltip

**Catalog display name:** Tooltip
**Category:** Foundations
**Layer:** Composite
**Scope:** Shared
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Supplementary text. It stays in the document and is not the control's accessible name. Supplementary text. The sources do not require it. It must not replace an accessible name if it is approved later.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Tooltip } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/tooltip/Tooltip.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `text` | `string` | Required | none | Passed into the render. |
| `children` | `ReactElement<{ "aria-describedby"?: string "aria-label"?: string children?: ReactNode }>` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `TooltipClassNames` | Optional | undefined | Attaches page CSS to the tip. It does not change behavior. |

## Data Types

```ts
export type TooltipClassNames = {
  tip?: string
}
export interface TooltipProps {
  text: string
  children: ReactElement<{
    "aria-describedby"?: string
    "aria-label"?: string
    children?: ReactNode
  }>
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the tip. It does not change behavior. */
  classNames?: TooltipClassNames
}
```

Importable from `@joorweb/shared-ui`: `TooltipProps`.

Declared on the component module and not re-exported by the package entry: `TooltipClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { Tooltip } from "@joorweb/shared-ui"

export function ExampleTooltip() {
  return (
    <Tooltip text="Closes the panel"><button type="button" aria-label="Close">x</button></Tooltip>
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`children` must be one React element. The tooltip clones `aria-describedby` onto it. The tip text is the `text` prop, not a second child.

## Accessibility

Roles in the render: `tooltip`.

The tip has `role="tooltip"` and is always in the document. The child keeps its own accessible name. The tip id is appended to the child's `aria-describedby`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-tooltip`.

`className` is optional.

`classNames` keys: TooltipClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 4 omits `className` and `classNames`. Both exist. The tip stays in the document.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
