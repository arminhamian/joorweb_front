# Button

**Catalog display name:** Button
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Starts or confirms an action. No business meaning. design-system.md §9 names button as a class example.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Button } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/button/Button.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `weight` | `ButtonWeight` | Required | none | Sets data-weight. primary, secondary, or tertiary. |
| `intent` | `ButtonIntent` | Optional | undefined | Sets data-intent when passed. The only value is destructive. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `type` | `"button" \| "submit" \| "reset"` | Optional | "button" | Native button type. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Sets aria-busy and data-loading. Does not set disabled and does not cancel a click. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface ButtonProps {
  weight: ButtonWeight
  intent?: ButtonIntent
  children: ReactNode
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  loading?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
export type ButtonIntent = "destructive"
export type ButtonWeight = "primary" | "secondary" | "tertiary"
```

Importable from `@joorweb/shared-ui`: `ButtonProps`, `ButtonIntent`, `ButtonWeight`.

## Usage Example

```tsx
import { Button } from "@joorweb/shared-ui"

export function ExampleButton() {
  return (
    <Button weight={"primary"} children={"Content"} />
  )
}
```

## Events

Button has no callback prop and no `onClick`. `type="submit"` uses the native form submit. `disabled` blocks the native button. `loading` does not set `disabled` and does not cancel a click, because this component adds no click handler.

## States

Boolean props: `disabled`, `loading`.

Rendered state attributes: `data-weight`, `data-intent`, `data-loading`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

The accessible name is the button text in `children`. There is no `aria-label` prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

There is no `Button.css`. `Button.tsx` imports no stylesheet and does not read `--jw-button-focus-outline`. The root class is `jw-button` plus `className`. `data-weight`, `data-intent`, and `data-loading` are the state attributes. `data-intent` is omitted when `intent` is omitted. There is no `classNames` prop. Appearance belongs to the consumer.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component. No `onClick`, no `href`, no native button spread, and no `ref`. `loading` does not disable the button. Button does not render Spinner.

## Discrepancies

- An earlier draft of this note said a stylesheet uses `--jw-button-focus-outline`. `Button.tsx` imports no stylesheet. `packages/shared-ui` has no `Button.css` and this component does not read `--jw-button-focus-outline`.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
