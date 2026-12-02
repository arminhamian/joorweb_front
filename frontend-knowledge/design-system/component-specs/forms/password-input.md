# Password Input

**Catalog display name:** Password Input
**Category:** Forms
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed glyph names are `eye` and `eye-off`. They are replaceable names on the Icon abstraction. This package does not draw them and does not import an icon package. Accepts a secret string. It does not choose an authentication scheme or store credentials.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { PasswordInput } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/password-input/PasswordInput.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `value` | `string` | Controlled arm | none | Controlled arm. Required on that arm. Do not pass `defaultValue`. |
| `defaultValue` | `string` | Uncontrolled arm | undefined | Uncontrolled arm. Do not pass `value`. |
| `onChange` | `(value: string) => void` | Optional | undefined | See Events. |
| `size` | `InputSize ("md")` | Optional | undefined; data-size becomes md | Not the native input size attribute. |
| `disabled` | `boolean` | Optional | undefined | Passed to the input. |
| `readOnly` | `boolean` | Optional | undefined | Passed to the input. |
| `error` | `boolean` | Optional | undefined | Sets data-error. Does not set aria-invalid. |
| `success` | `boolean` | Optional | undefined | Sets data-success. |
| `ref` | `Ref<HTMLInputElement>` | Optional | undefined | The input ref. Native ref from ComponentProps is omitted and replaced by this. |
| `className` | `string` | Optional | undefined | The input class. |
| `(other input attributes)` | `Omit<ComponentProps<"input">, "value" \| "defaultValue" \| "onChange" \| "size" \| "type" \| "children" \| "ref">` | Optional | none | Spread onto the input. Includes id, name, placeholder, autoComplete, aria-label, aria-describedby, and aria-invalid. |
| `visibilityToggle` | `boolean` | Optional | false | When false, only the input is rendered. When true, a button toggles visibility. |
| `showName` | `string` | Optional | "Show password" | Accessible name of the button while the value is hidden. |
| `hideName` | `string` | Optional | "Hide password" | Accessible name of the button while the value is shown. |
| `classNames` | `PasswordInputClassNames` | Optional | undefined | Only key: toggle, on the visibility button. |


`TextFieldProps` is a union. Pass `value` and omit `defaultValue`, or omit `value` and pass `defaultValue` if you need it. Passing both is not assignable. `onChange` is optional on both arms.

## Data Types

```ts
export type PasswordInputClassNames = {
  toggle?: string
}
export type PasswordInputProps = TextFieldProps & {
  /** Starts false. The secret stays hidden until the caller asks for the toggle. */
  visibilityToggle?: boolean
  /** Proposed names for the reveal control. The page may replace them. */
  showName?: string
  hideName?: string
  /** Attaches page CSS to the input. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the reveal control. It does not change behavior. */
  classNames?: PasswordInputClassNames
}
export type TextFieldProps = ControlledTextFieldProps | UncontrolledTextFieldProps
```

Importable from `@joorweb/shared-ui`: `PasswordInputProps`, `TextFieldProps`.

Declared on the component module and not re-exported by the package entry: `PasswordInputClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { useState } from "react"
import { PasswordInput } from "@joorweb/shared-ui"

export function ExamplePasswordInput() {
  const [value, setValue] = useState("")
  return (
    <PasswordInput visibilityToggle value={value} onChange={setValue} aria-label="Password" />
  )
}
```

## Events

`onChange?: (value: string) => void` runs with the input's string. It does not receive the DOM event. It is optional. The component calls it from the input's change handler with no loading guard.

The visibility button is internal. Its click toggles local state and does not call `onChange`.

## States

Rendered state attributes: `data-visibility-toggle`, `data-visibility`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

The input does not render a label. Pass `aria-label`, or set `id` and associate Label or Form Field. `error` and `success` do not set `aria-invalid`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-password-input`.

`className` is optional.

`classNames` keys: PasswordInputClassNames.

`data-*` attributes set by this component: `visibility-toggle`, `visibility`.

The input receives `className`, `data-size`, `data-error`, `data-success`, `data-visibility-toggle`, and `data-visibility`. When `visibilityToggle` is false, that input is the root. When it is true, a `span.jw-password-input` wraps the input and an Icon Button. `classNames.toggle` is the button class. Icon names are the strings `eye` and `eye-off`. This package does not draw them.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
