# Radio

**Catalog display name:** Radio
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

One option. The caller shares `name` for the group. The label belongs to Form Field. One option in a single choice. A form control. The group is composition, not a second primitive.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Radio } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/radio/Radio.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `name` | `string` | Required | none | Passed into the render. |
| `value` | `string` | Required | none | Passed into the render. |
| `checked` | `boolean` | Required | none | Sets data-checked. |
| `onCheckedChange` | `(value: string) => void` | Required | none | See Events. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `aria-describedby` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `aria-label` | `string` | Optional | undefined | Passed to the control. It is not a separate visible label. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface RadioProps {
  name: string
  value: string
  checked: boolean
  onCheckedChange: (value: string) => void
  disabled?: boolean
  loading?: boolean
  id?: string
  "aria-describedby"?: string
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `RadioProps`.

## Usage Example

```tsx
import { useState } from "react"
import { Radio } from "@joorweb/shared-ui"

export function ExampleRadio() {
  const [choice, setChoice] = useState("day")
  return (
    <><Radio name="plan" value="day" checked={choice === "day"} aria-label="Daily" onCheckedChange={setChoice} /><Radio name="plan" value="week" checked={choice === "week"} aria-label="Weekly" onCheckedChange={setChoice} /></>
  )
}
```

## Events

`onCheckedChange: (value: string) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

A handler returns before its callback when `loading` is true.

## States

Boolean props: `checked`, `disabled`, `loading`.

Rendered state attributes: `data-checked`, `data-disabled`, `data-loading`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

There is no `label` prop and no label element. Pass `aria-label`, or associate a label through `id` with Label or Form Field. `aria-describedby` is a description, not the name.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-radio`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `checked`, `disabled`, `loading`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No `label`, `help`, `validationMessage`, or `operationMessage` prop. No `aria-invalid` prop. No radio-group component. The caller shares `name`.

## Discrepancies

- Group 4 lists `label`. That prop does not exist. The accessible name is the optional `aria-label`. There is no `aria-invalid` prop on Radio.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
