# Block Placeholder

**Catalog display name:** Block Placeholder
**Category:** Builder
**Layer:** Primitive
**Scope:** Builder
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Builder-owned empty spot for a block. The page owns its size. The empty spot where a block can be placed while editing.

`@joorweb/builder` has no `exports` field and no `main` field. `import { BlockPlaceholder } from "@joorweb/builder"` does not resolve.
Inside the builder app, the import that resolves is relative to `apps/builder/src`:

```ts
import { BlockPlaceholder } from "./block-placeholder/BlockPlaceholder.tsx"
```

That is the same shape `apps/builder/src/checks.ts` uses. A props type exported from that module can be imported with `import type` from the same path.

Source file: `apps/builder/src/block-placeholder/BlockPlaceholder.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface BlockPlaceholderProps {
  label: string
  children?: ReactNode
  className?: string
}
```

These names are exported from the component module. Import them with `import type` from the same relative path. `@joorweb/builder` does not re-export them.

## Usage Example

```tsx
import { BlockPlaceholder } from "./block-placeholder/BlockPlaceholder.tsx"

export function ExampleBlockPlaceholder() {
  return (
    <BlockPlaceholder label={"Name"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-empty`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `status`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-block-placeholder`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `empty` (literal "true" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
