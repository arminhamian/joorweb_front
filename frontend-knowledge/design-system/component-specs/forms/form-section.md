# Form Section

**Catalog display name:** Form Section
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Groups fields. Proposed: the step text is caller content. Stepper owns the step indicator. Groups fields and shows the step when work has more than one step.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { FormSection } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/form-section/FormSection.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `legend` | `ReactNode` | Required | none | Passed into the render. |
| `step` | `ReactNode` | Optional | undefined | Sets data-step. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `FormSectionClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type FormSectionClassNames = {
  legend?: string
  step?: string
  body?: string
}
export interface FormSectionProps {
  legend: ReactNode
  step?: ReactNode
  children: ReactNode
  className?: string
  classNames?: FormSectionClassNames
}
```

Importable from `@joorweb/shared-ui`: `FormSectionProps`.

Declared on the component module and not re-exported by the package entry: `FormSectionClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `FormSectionClassNames`, and the package entry does not.

## Usage Example

```tsx
import { FormSection } from "@joorweb/shared-ui"

export function ExampleFormSection() {
  return (
    <FormSection legend={"Example"} children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-step`.

Hover, focus, and pressed are not props of this component.

## Composition

`legend: ReactNode` is caller content. `step: ReactNode` is caller content and is optional. `children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-form-section`.

`className` is optional.

`classNames` keys: FormSectionClassNames.

`data-*` attributes set by this component: `step` (literal "true" when shown).

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
