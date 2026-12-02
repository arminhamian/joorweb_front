# Drag Handle

**Catalog display name:** Drag Handle
**Category:** Builder
**Layer:** Primitive
**Scope:** Builder
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Builder-owned drag affordance. Proposed glyph name is `grip`, drawn by the page. The affordance for drag-and-drop arrangement. Rules §13.7.

`@joorweb/builder` has no `exports` field and no `main` field. `import { DragHandle } from "@joorweb/builder"` does not resolve.
Inside the builder app, the import that resolves is relative to `apps/builder/src`:

```ts
import { DragHandle } from "./drag-handle/DragHandle.tsx"
```

That is the same shape `apps/builder/src/checks.ts` uses. A props type exported from that module can be imported with `import type` from the same path.

Source file: `apps/builder/src/drag-handle/DragHandle.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `onDragStart` | `() => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface DragHandleProps {
  label: string
  onDragStart: () => void
  className?: string
}
```

These names are exported from the component module. Import them with `import type` from the same relative path. `@joorweb/builder` does not re-export them.

## Usage Example

```tsx
import { DragHandle } from "./drag-handle/DragHandle.tsx"

export function ExampleDragHandle() {
  return (
    <DragHandle label={"Name"} onDragStart={() => undefined} />
  )
}
```

## Events

`onDragStart: () => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-icon`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-drag-handle`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `icon` (literal "grip" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
