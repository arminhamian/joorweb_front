# Spinner

**Catalog display name:** Spinner
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Shows that work is in progress. It does not announce success. The page paints the mark.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Spinner } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/spinner/Spinner.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `accessibleName` | `string` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export interface SpinnerProps {
  accessibleName: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `SpinnerProps`.

## Usage Example

```tsx
import { Spinner } from "@joorweb/shared-ui"

export function ExampleSpinner() {
  return (
    <Spinner accessibleName={"Close"} />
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

Roles in the render: `status`.

The accessible name is `accessibleName`, rendered as `aria-label`. `children` is not the name.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

`role="status"` and `aria-label` use `accessibleName`. The stylesheet sets `animation-name` to `none` under `prefers-reduced-motion: reduce`.

## Styling

`Spinner.tsx` imports `./Spinner.css`. The class `.jw-spinner` uses animation `jw-spinner-turn`, linear, infinite. `animation-duration` is `var(--jw-spinner-duration, 0.8s)`. `prefers-reduced-motion: reduce` sets `animation-name: none`. The stylesheet sets no color. `className` is appended. There is no `classNames` prop and no `data-*` attribute.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop.

## Discrepancies

- An earlier draft of this note said the component sets no default look. `Spinner.css` animates `.jw-spinner`. It sets no color.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
