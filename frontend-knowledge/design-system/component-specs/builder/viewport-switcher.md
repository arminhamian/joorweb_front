# Viewport Switcher

**Catalog display name:** Viewport Switcher
**Category:** Builder
**Layer:** Composite
**Scope:** Builder
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Builder-owned preview choice. Proposed: the caller names the viewports. Widths stay out of this control. The editor’s viewport preview. It is an editing aid, not the published site.

`@joorweb/builder` has no `exports` field and no `main` field. `import { ViewportSwitcher } from "@joorweb/builder"` does not resolve.
Inside the builder app, the import that resolves is relative to `apps/builder/src`:

```ts
import { ViewportSwitcher } from "./viewport-switcher/ViewportSwitcher.tsx"
```

That is the same shape `apps/builder/src/checks.ts` uses. A props type exported from that module can be imported with `import type` from the same path.

Source file: `apps/builder/src/viewport-switcher/ViewportSwitcher.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `choices` | `readonly ViewportChoice[]` | Required | none | Passed into the render. |
| `value` | `string` | Required | none | Passed into the render. |
| `onValueChange` | `(id: string) => void` | Required | none | See Events. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ViewportChoice {
  id: string
  label: string
}
export interface ViewportSwitcherProps {
  label: string
  choices: readonly ViewportChoice[]
  value: string
  onValueChange: (id: string) => void
  className?: string
}
```

These names are exported from the component module. Import them with `import type` from the same relative path. `@joorweb/builder` does not re-export them.

## Usage Example

```tsx
import { useState } from "react"
import { ViewportSwitcher } from "./viewport-switcher/ViewportSwitcher.tsx"

export function ExampleViewportSwitcher() {
  const [value, setValue] = useState("one")
  return (
    <ViewportSwitcher value={value} onValueChange={setValue} label={"Name"} choices={[{ id: "one", label: "Name" }]} />
  )
}
```

## Events

`onValueChange: (id: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Rendered state attributes: `data-selected`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `radiogroup`, `radio`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-viewport-switcher`.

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
