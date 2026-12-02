# Label

**Catalog display name:** Label
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Names a control. It does not render that control. Names a control. Rules §12 require labels for form controls.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Label } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/label/Label.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `htmlFor` | `string` | Required | none | Passed into the render. |
| `children` | `string` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface LabelProps {
  htmlFor: string
  children: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `LabelProps`.

## Usage Example

```tsx
import { Label } from "@joorweb/shared-ui"

export function ExampleLabel() {
  return (
    <Label htmlFor={"field"} children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-label`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 4 omits `className`. The prop exists.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
