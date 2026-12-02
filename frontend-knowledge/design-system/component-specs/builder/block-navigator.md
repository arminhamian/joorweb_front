# Block Navigator

**Catalog display name:** Block Navigator
**Category:** Builder
**Layer:** Composite
**Scope:** Builder
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Builder-owned selection list. Depth is data for the page, not a pixel indent. Section and component selection in the editor.

`@joorweb/builder` has no `exports` field and no `main` field. `import { BlockNavigator } from "@joorweb/builder"` does not resolve.
Inside the builder app, the import that resolves is relative to `apps/builder/src`:

```ts
import { BlockNavigator } from "./block-navigator/BlockNavigator.tsx"
```

That is the same shape `apps/builder/src/checks.ts` uses. A props type exported from that module can be imported with `import type` from the same path.

Source file: `apps/builder/src/block-navigator/BlockNavigator.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly NavigatorItem[]` | Required | none | Passed into the render. |
| `value` | `string` | Required | none | Passed into the render. |
| `onValueChange` | `(id: string) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface NavigatorItem {
  id: string
  label: string
  depth: number
}
export interface BlockNavigatorProps {
  label: string
  items: readonly NavigatorItem[]
  value: string
  onValueChange: (id: string) => void
  className?: string
}
```

These names are exported from the component module. Import them with `import type` from the same relative path. `@joorweb/builder` does not re-export them.

## Usage Example

```tsx
import { useState } from "react"
import { BlockNavigator } from "./block-navigator/BlockNavigator.tsx"

export function ExampleBlockNavigator() {
  const [value, setValue] = useState("one")
  return (
    <BlockNavigator value={value} onValueChange={setValue} label={"Name"} items={[{ id: "one", label: "Name", depth: 0 }]} />
  )
}
```

## Events

`onValueChange: (id: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-depth`, `data-selected`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-block-navigator`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `depth`, `selected`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
