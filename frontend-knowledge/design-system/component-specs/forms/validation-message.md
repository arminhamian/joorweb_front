# Validation Message

**Catalog display name:** Validation Message
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Says what is wrong for a field. Validation appears with the field. design-system.md §6.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ValidationMessage } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/validation-message/ValidationMessage.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `state` | `ValidationMessageState` | Required | none | Sets data-state. |
| `message` | `ReactNode` | Optional | undefined | Passed into the render. |
| `immediate` | `boolean` | Optional | undefined | Passed into the render. |
| `role` | `AriaRole` | Optional | undefined | Passed into the render. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |

## Data Types

```ts
export type ValidationMessageState = "error" | "success"
export type ValidationMessageProps = {
  state: ValidationMessageState
  message?: ReactNode
  immediate?: boolean
  role?: AriaRole
  id?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ValidationMessageState`, `ValidationMessageProps`.

## Usage Example

```tsx
import { ValidationMessage } from "@joorweb/shared-ui"

export function ExampleValidationMessage() {
  return (
    <ValidationMessage state={"error"} />
  )
}
```

## Events

Validation Message has no callback prop. `validationRole(props: ValidationMessageProps)` is exported from `@joorweb/shared-ui`. It returns undefined when `message` is missing or empty, the passed `role` when one is set, `alert` when `state` is `error` and `immediate` is not false, and `status` otherwise. The component renders nothing when that result is undefined.

## States

Boolean props: `immediate`.

Rendered state attributes: `data-state`.

Hover, focus, and pressed are not props of this component.

## Composition

`message: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `dynamic`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

This component sets no stable `jw-` class. `className` is applied as given.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `state`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
