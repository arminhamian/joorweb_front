# Switch

**Catalog display name:** Switch
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

An immediate binary setting change. It is not interchangeable with Checkbox.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Switch } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/switch/Switch.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `checked` | `boolean` | Required | none | Sets data-checked. |
| `onCheckedChange` | `(checked: boolean) => void` | Required | none | See Events. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface SwitchProps {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  loading?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `SwitchProps`.

## Usage Example

```tsx
import { useState } from "react"
import { Switch } from "@joorweb/shared-ui"

export function ExampleSwitch() {
  const [checked, setChecked] = useState(true)
  return (
    <Switch checked={checked} onCheckedChange={setChecked} label={"Name"} />
  )
}
```

## Events

`onCheckedChange: (checked: boolean) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

A handler returns before its callback when `disabled` or `loading` is true.

## States

Boolean props: `checked`, `disabled`, `loading`.

Rendered state attributes: `data-checked`, `data-disabled`, `data-loading`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `switch`.

The accessible name is the button text `label`. The state is `aria-checked`. The element is a button with `role="switch"`, not a checkbox input.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-switch`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `checked`, `disabled`, `loading`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No uncontrolled `defaultChecked`. `checked` is required. It is not a checkbox input.

## Discrepancies

- Group 1 omits `className`. The prop exists.
- Group 1 says the tokens used are `--jw-switch-*`. Switch.tsx sets no custom property and imports no stylesheet.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
