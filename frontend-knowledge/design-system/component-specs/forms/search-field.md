# Search Field

**Catalog display name:** Search Field
**Category:** Forms
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Finds items in a set the caller owns. Proposed: this composes Text Input and does not run the query. A text entry whose job is to find items in a set the application supplies.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { SearchField } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/search-field/SearchField.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `value` | `string` | Required | none | Passed into the render. |
| `onChange` | `(value: string) => void` | Required | none | See Events. |
| `onSearch` | `(value: string) => void` | Optional | undefined | See Events. |
| `label` | `string` | Required | none | Accessible name of the field. |
| `placeholder` | `string` | Optional | undefined | Shown in the field. It is not the accessible name. |
| `id` | `string` | Optional | undefined | Connects another label. The field name stays `label`. |
| `results` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `SearchFieldClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type SearchFieldClassNames = {
  input?: string
  results?: string
}
export interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  onSearch?: (value: string) => void
  label: string
  /** Shown in the field. It is not the accessible name. */
  placeholder?: string
  /** Connects another label. The field name stays `label`. */
  id?: string
  results?: ReactNode
  className?: string
  classNames?: SearchFieldClassNames
}
```

Importable from `@joorweb/shared-ui`: `SearchFieldProps`.

Declared on the component module and not re-exported by the package entry: `SearchFieldClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `SearchFieldClassNames`, and the package entry does not.

## Usage Example

```tsx
import { useState } from "react"
import { SearchField } from "@joorweb/shared-ui"

export function ExampleSearchField() {
  const [value, setValue] = useState("one")
  return (
    <SearchField value={value} onChange={setValue} onSearch={(value) => { void value }} label={"Name"} />
  )
}
```

## Events

`onChange: (value: string) => void` runs as the text changes. `onSearch?: (value: string) => void` runs when Enter is pressed, with the current value. This component does not run a query.

## States

Rendered state attributes: `data-expanded`.

Hover, focus, and pressed are not props of this component.

## Composition

`results: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `search`, `region`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Keys handled in this component: `Enter`.

## Styling

Stable classes: `jw-search-field`.

`className` is optional.

`classNames` keys: SearchFieldClassNames.

`data-*` attributes set by this component: `expanded`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
