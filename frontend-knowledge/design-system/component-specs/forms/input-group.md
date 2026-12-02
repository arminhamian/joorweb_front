# Input Group

**Catalog display name:** Input Group
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Related controls as one entry. The caller supplies the controls. Proposed. Related controls presented as one entry. It does not own a business schema.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { InputGroup } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/input-group/InputGroup.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `legend` | `ReactNode` | Optional | undefined | Passed into the render. |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `InputGroupClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type InputGroupClassNames = {
  legend?: string
  body?: string
}
export interface InputGroupProps {
  legend?: ReactNode
  children: ReactNode
  disabled?: boolean
  className?: string
  classNames?: InputGroupClassNames
}
```

Importable from `@joorweb/shared-ui`: `InputGroupProps`.

Declared on the component module and not re-exported by the package entry: `InputGroupClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `InputGroupClassNames`, and the package entry does not.

## Usage Example

```tsx
import { InputGroup } from "@joorweb/shared-ui"

export function ExampleInputGroup() {
  return (
    <InputGroup children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Boolean props: `disabled`.

Rendered state attributes: `data-disabled`.

Hover, focus, and pressed are not props of this component.

## Composition

`legend: ReactNode` is caller content and is optional. `children: ReactNode` is caller content.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-input-group`.

`className` is optional.

`classNames` keys: InputGroupClassNames.

`data-*` attributes set by this component: `disabled`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
