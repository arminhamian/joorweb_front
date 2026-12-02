# Badge

**Catalog display name:** Badge
**Category:** Foundations
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Short text. It is not a control and it does not take focus. A short text status. Status is not color alone. It does not define a business status vocabulary.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Badge } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/badge/Badge.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `children` | `string` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface BadgeProps {
  children: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `BadgeProps`.

## Usage Example

```tsx
import { Badge } from "@joorweb/shared-ui"

export function ExampleBadge() {
  return (
    <Badge children={"Content"} />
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

Stable classes: `jw-badge`.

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
