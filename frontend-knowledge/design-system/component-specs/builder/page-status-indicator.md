# Page Status Indicator

**Catalog display name:** Page Status Indicator
**Category:** Builder
**Layer:** Composite
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed owner: Shared UI. Website, Storefront, and Builder share this status text. The folder can move later without changing the props. Catalog scope stays Open. Makes draft, preview, and published visually distinct. Builder must show that status. Company Website and Storefront must not present a non-published page as published. Which package owns the indicator is Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { PageStatusIndicator } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/page-status-indicator/PageStatusIndicator.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `status` | `PagePublication` | Required | none | Sets data-status. |
| `label` | `string` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export type PagePublication = "draft" | "preview" | "published"
export interface PageStatusIndicatorProps {
  status: PagePublication
  label: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `PageStatusIndicatorProps`.

Declared on the component module and not re-exported by the package entry: `PagePublication`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `PagePublication`, and the package entry does not.

## Usage Example

```tsx
import { PageStatusIndicator } from "@joorweb/shared-ui"

export function ExamplePageStatusIndicator() {
  return (
    <PageStatusIndicator status={"draft"} label={"Name"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-status`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-page-status`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `status`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.
- The Builder candidates section says none of those rows are Shared, and this row's scope stays Open. The implementation is exported from `@joorweb/shared-ui`. `PagePublication` is `draft`, `preview`, or `published`.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
