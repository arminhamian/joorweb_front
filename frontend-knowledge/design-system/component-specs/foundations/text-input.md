# Text Input

**Catalog display name:** Text Input
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Accepts a single line of text. design-system.md §9 names text input as a class example.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { TextInput } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/text-input/TextInput.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `type` | `TextInputType` | Optional | "text" | Text Input only. Password Input sets this itself. |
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


`TextFieldProps` is a union. Pass `value` and omit `defaultValue`, or omit `value` and pass `defaultValue` if you need it. Passing both is not assignable. `onChange` is optional on both arms.

## Data Types

```ts
export type InputSize = "md"
export type TextInputType = "text" | "email" | "tel" | "url" | "search"

type NativeInputProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type" | "children" | "ref"
>
export type TextFieldSharedProps = NativeInputProps & {
  size?: InputSize
  disabled?: boolean
  readOnly?: boolean
  error?: boolean
  success?: boolean
  onChange?: (value: string) => void
  ref?: Ref<HTMLInputElement>
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}
export type ControlledTextFieldProps = TextFieldSharedProps & {
  value: string
  defaultValue?: never
}
export type UncontrolledTextFieldProps = TextFieldSharedProps & {
  defaultValue?: string
  value?: never
}
export type TextFieldProps = ControlledTextFieldProps | UncontrolledTextFieldProps
export type TextInputProps = TextFieldProps & {
  type?: TextInputType
}

type FieldRenderProps = TextFieldSharedProps & {
  type: string
  value?: string
  defaultValue?: string
}
```

Importable from `@joorweb/shared-ui`: `TextInputType`, `TextFieldProps`, `TextInputProps`.

Declared on the component module and not re-exported by the package entry: `InputSize`, `TextFieldSharedProps`, `ControlledTextFieldProps`, `UncontrolledTextFieldProps`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { useState } from "react"
import { TextInput } from "@joorweb/shared-ui"

export function ExampleTextInput() {
  const [value, setValue] = useState("")
  return (
    <TextInput type="email" value={value} onChange={setValue} aria-label="Email" />
  )
}
```

## Events

`onChange?: (value: string) => void` runs with the input's string. It does not receive the DOM event. It is optional. The component calls it from the input's change handler with no loading guard.

## States

Rendered state attributes: `data-size`, `data-error`, `data-success`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

The input does not render a label. Pass `aria-label`, or set `id` and associate Label or Form Field. `error` and `success` do not set `aria-invalid`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

This component sets no stable `jw-` class. `className` is applied as given.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `size`, `error`, `success`.

`textFieldHooks` sets `data-size` to `size ?? "md"`, `data-error` when `error` is true, and `data-success` when `success` is true. The only `InputSize` is `"md"`. The input class is `className` only.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No stylesheet is imported by this component. `type` does not accept `number` or `password`. Native `size`, `value`, `defaultValue`, `onChange`, `children`, and `ref` from `ComponentProps<"input">` are omitted and replaced by the props in the table. Do not pass both `value` and `defaultValue`.

## Discrepancies

- Group 1 does not list `size`, `disabled`, `readOnly`, `error`, or `success`. Those props exist. `error` and `success` set data attributes. They do not set `aria-invalid`.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
