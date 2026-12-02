# Form Field

**Catalog display name:** Form Field
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Label, control, help, and validation as one field. design-system.md §9 names a labeled field as a composite example.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { FormField } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/form-field/FormField.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `ReactNode` | Required | none | Label text. The label's htmlFor is the control id. |
| `control` | `ReactElement` | Required | none | The single control. The field clones id and aria-describedby onto it. |
| `helperText` | `ReactNode` | Optional | undefined | Described-by text when it has content. |
| `validationMessage` | `ReactNode` | Optional | undefined | Described-by content when it has content. Not a boolean error. |
| `required` | `boolean` | Optional | undefined | Mutually exclusive with optional. Sets data-required when true. |
| `optional` | `boolean` | Optional | undefined | Mutually exclusive with required. Ignored when required is true. |
| `className` | `string` | Optional | undefined | The root div class. There is no jw-form-field class. |
| `classNames` | `FormFieldClassNames` | Optional | undefined | Keys: label, helper, validation. |


`required` and `optional` come from `FormFieldFlags`. That alias is not exported. One arm allows `required` and forbids `optional`. The other allows `optional` and forbids `required`. Pass neither, or pass one of them.

## Data Types

```ts
export type FormFieldClassNames = {
  label?: string
  helper?: string
  validation?: string
}

type FormFieldFlags =
  | { required?: boolean; optional?: never }
  | { optional?: boolean; required?: never }
export type FormFieldProps = FormFieldFlags & {
  label: ReactNode
  control: ReactElement
  helperText?: ReactNode
  validationMessage?: ReactNode
  /** Attaches page CSS to the field. It does not change behavior. */
  className?: string
  /** Attaches page CSS to inner parts. It does not change behavior. */
  classNames?: FormFieldClassNames
}
```

Importable from `@joorweb/shared-ui`: `FormFieldClassNames`, `FormFieldProps`.

## Usage Example

```tsx
import { useState } from "react"
import { FormField, TextInput } from "@joorweb/shared-ui"

export function ExampleFormField() {
  const [value, setValue] = useState("")
  return (
    <FormField label="User" required helperText="Work email" control={<TextInput id="user" value={value} onChange={setValue} aria-label="User" />} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-required`, `data-optional`.

Hover, focus, and pressed are not props of this component.

## Composition

`control` is the single control element. The field clones `id` and `aria-describedby` onto it. `helperText` and `validationMessage` are optional content. `label` is the label text. `mergeDescribedBy(existing: string | undefined, nextIds: readonly (string | undefined)[]): string | undefined` is exported from `@joorweb/shared-ui`. It joins the ids, drops empty strings, and returns undefined when nothing remains.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

The field renders a `label` whose `htmlFor` is the control id. If the control has no id, the field generates one and copies it onto the control. Helper text and the validation message are added to the control's `aria-describedby` when they have content. The field does not set `aria-invalid` or `aria-required`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

This component sets no stable `jw-` class. `className` is applied as given.

`className` is optional.

`classNames` keys: FormFieldClassNames.

`data-*` attributes set by this component: `required`, `optional`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
