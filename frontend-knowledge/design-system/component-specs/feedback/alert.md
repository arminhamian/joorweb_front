# Alert

**Catalog display name:** Alert
**Category:** Feedback
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a page message. Immediate uses alert. Otherwise it is a status. A message in the page flow for a condition the person must see.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Alert } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/alert/Alert.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | Required | none | Caller content rendered in this component. |
| `immediate` | `boolean` | Optional | false | Sets data-immediate. |
| `action` | `ReactNode` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `AlertClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export type AlertClassNames = {
  body?: string
  action?: string
}
export interface AlertProps {
  children: ReactNode
  immediate?: boolean
  action?: ReactNode
  className?: string
  classNames?: AlertClassNames
}
```

Importable from `@joorweb/shared-ui`: `AlertProps`.

Declared on the component module and not re-exported by the package entry: `AlertClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `AlertClassNames`, and the package entry does not.

## Usage Example

```tsx
import { Alert } from "@joorweb/shared-ui"

export function ExampleAlert() {
  return (
    <Alert children={"Content"} />
  )
}
```

## Events

This component has no callback prop.

## States

Boolean props: `immediate`.

Rendered state attributes: `data-immediate`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content. `action: ReactNode` is caller content and is optional.

## Accessibility

Roles in the render: `dynamic`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-alert`.

`className` is optional.

`classNames` keys: AlertClassNames.

`data-*` attributes set by this component: `immediate`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 says Proposed rows outside its named list still have no implementation. This component is implemented. This note does not change that sentence.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
