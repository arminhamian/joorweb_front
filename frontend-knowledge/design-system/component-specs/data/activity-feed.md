# Activity Feed

**Catalog display name:** Activity Feed
**Category:** Data
**Layer:** Pattern
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: records the caller supplies. The component does not invent a feed. A generic feed is not specified. Agent history is presentation of platform records, not an invented feed.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { ActivityFeed } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/activity-feed/ActivityFeed.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly ActivityItem[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface ActivityItem {
  id: string
  text: string
  time?: string
}
export interface ActivityFeedProps {
  label: string
  items: readonly ActivityItem[]
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `ActivityFeedProps`.

Declared on the component module and not re-exported by the package entry: `ActivityItem`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `ActivityItem`, and the package entry does not.

## Usage Example

```tsx
import { ActivityFeed } from "@joorweb/shared-ui"

export function ExampleActivityFeed() {
  return (
    <ActivityFeed label={"Name"} items={[{ id: "one", text: "Hello" }]} />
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

Stable classes: `jw-activity-feed`.

`className` is optional.

There is no `classNames` prop.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
