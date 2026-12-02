# Progress Indicator

**Catalog display name:** Progress Indicator
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Shows progress the caller already knows. Determinate value is not success. Shows progress during a wait. Progress is not success. Rules §5.1.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ProgressIndicator } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/progress-indicator/ProgressIndicator.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `value` | `number` | Optional | undefined | When set, the indicator is determinate. When omitted, it is indeterminate. |
| `min` | `number` | Optional | 0 | Passed into the render. |
| `max` | `number` | Optional | 1 | Passed into the render. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface ProgressIndicatorProps {
  label: string
  /** When set, the indicator is determinate. When omitted, it is indeterminate. */
  value?: number
  min?: number
  max?: number
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ProgressIndicatorProps`.

## Usage Example

```tsx
import { ProgressIndicator } from "@joorweb/shared-ui"

export function ExampleProgressIndicator() {
  return (
    <><ProgressIndicator label="Saving" /><ProgressIndicator label="Saving" value={1} min={0} max={4} /></>
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-determinate`.

Indeterminate: no `value`, `role="status"`, `data-determinate="false"`. Determinate: `value` is set, `role="progressbar"`, `data-determinate="true"`. Neither mode is a success state.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `status`, `progressbar`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Without `value`, the element is a paragraph with `role="status"` and `data-determinate="false"`. It has no value attributes. With `value`, the element is a div with `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-valuetext` set to `label`. It does not mean success.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-progress-indicator`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `determinate` (literal "false" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 3 lists only `label` and says a determinate value stays open. `value`, `min`, and `max` exist. `min` defaults to 0 and `max` defaults to 1. With `value`, the element is `role="progressbar"`. Without `value`, it is `role="status"`.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
