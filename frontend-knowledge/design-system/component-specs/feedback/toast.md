# Toast

**Catalog display name:** Toast
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: reachable and dismissible. Duration and placement stay on the page. A transient notice. design-system.md §11 requires toasts to be reachable and dismissible.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Toast } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/toast/Toast.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `dismissLabel` | `string` | Optional | undefined | With `onDismiss`, shows the dismiss control. Omit both to leave dismissal to the page. |
| `onDismiss` | `() => void` | Optional | undefined | See Events. A missing label or a missing handler renders no button. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `ToastClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type ToastClassNames = {
  body?: string
  dismiss?: string
}
export interface ToastProps {
  children: ReactNode
  /** With onDismiss, shows the dismiss control. Omit both to leave dismissal to the page. */
  dismissLabel?: string
  onDismiss?: () => void
  className?: string
  classNames?: ToastClassNames
}
```

Importable from `@joorweb/shared-ui`: `ToastProps`.

Declared on the component module and not re-exported by the package entry: `ToastClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ToastClassNames`, and the package entry does not.

## Usage Example

```tsx
import { Toast } from "@joorweb/shared-ui"

export function ExampleToast() {
  return (
    <Toast children={"Content"} dismissLabel={"Dismiss"} onDismiss={() => undefined} />
  )
}
```

## Events

`onDismiss` is optional. The dismiss button renders only when `dismissLabel` is a non-empty string and `onDismiss` is set. Callers that pass both keep the button. The component calls `onDismiss` from that button. It does not call it while rendering. Duration stays on the page.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content.

## Accessibility

Roles in the render: `status`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-toast`.

`className` is optional.

`classNames` keys: ToastClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
