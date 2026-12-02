# Key-Value Display

**Catalog display name:** Key-Value Display
**Category:** Data
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Pairs the platform returned. The component does not compute them. Shows pairs the platform returned, including a confirmed result. It does not compute the values.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { KeyValueDisplay } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/key-value-display/KeyValueDisplay.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `pairs` | `readonly KeyValuePair[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface KeyValuePair {
  label: string
  value: string
}
export interface KeyValueDisplayProps {
  label: string
  pairs: readonly KeyValuePair[]
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `KeyValueDisplayProps`.

Declared on the component module and not re-exported by the package entry: `KeyValuePair`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `KeyValuePair`, and the package entry does not.

## Usage Example

```tsx
import { KeyValueDisplay } from "@joorweb/shared-ui"

export function ExampleKeyValueDisplay() {
  return (
    <KeyValueDisplay label={"Name"} pairs={[{ label: "Name", value: "one" }]} />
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

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-key-value`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
