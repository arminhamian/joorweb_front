# Stepper

**Catalog display name:** Stepper
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: complete, current, and upcoming are the three step states. Shows completed steps and the current step. design-system.md §6.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Stepper } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/stepper/Stepper.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `steps` | `readonly StepItem[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `StepperClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type StepState = "complete" | "current" | "upcoming"
export interface StepItem {
  id: string
  label: string
  state: StepState
}
export type StepperClassNames = {
  list?: string
  step?: string
}
export interface StepperProps {
  label: string
  steps: readonly StepItem[]
  className?: string
  classNames?: StepperClassNames
}
```

Importable from `@joorweb/shared-ui`: `StepperProps`.

Declared on the component module and not re-exported by the package entry: `StepState`, `StepItem`, `StepperClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `StepItem`, `StepperClassNames`, `StepState`, and the package entry does not.

## Usage Example

```tsx
import { Stepper } from "@joorweb/shared-ui"

export function ExampleStepper() {
  return (
    <Stepper label={"Name"} steps={[{ id: "one", label: "Name", state: "complete" }]} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-state`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-stepper`.

`className` is optional.

`classNames` keys: StepperClassNames.

`data-*` attributes set by this component: `state`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
