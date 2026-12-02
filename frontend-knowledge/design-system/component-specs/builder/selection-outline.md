# Selection Outline

**Catalog display name:** Selection Outline
**Category:** Builder
**Layer:** Primitive
**Scope:** Builder
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Builder-owned selection marker. Proposed: the page paints the outline. Marks the selected block in the editor.

`@joorweb/builder` has no `exports` field and no `main` field. `import { SelectionOutline } from "@joorweb/builder"` does not resolve.
Inside the builder app, the import that resolves is relative to `apps/builder/src`:

```ts
import { SelectionOutline } from "./selection-outline/SelectionOutline.tsx"
```

That is the same shape `apps/builder/src/checks.ts` uses. A props type exported from that module can be imported with `import type` from the same path.

Source file: `apps/builder/src/selection-outline/SelectionOutline.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `selected` | `boolean` | Required | none | Sets data-selected. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface SelectionOutlineProps {
  selected: boolean
  children: ReactNode
  className?: string
}
```

These names are exported from the component module. Import them with `import type` from the same relative path. `@joorweb/builder` does not re-export them.

## Usage Example

```tsx
import { SelectionOutline } from "./selection-outline/SelectionOutline.tsx"

export function ExampleSelectionOutline() {
  return (
    <SelectionOutline selected={true} children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Boolean props: `selected`.

Rendered state attributes: `data-selected`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-selection-outline`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `selected`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
