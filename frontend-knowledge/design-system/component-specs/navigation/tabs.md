# Tabs

**Catalog display name:** Tabs
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Switches among caller-supplied panels. Arrow keys, Home, and End move among enabled tabs. Switches among panels of one task. Rules §5.2 name tabs.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Tabs } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/tabs/Tabs.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `tabs` | `readonly TabItem<Id>[]` | Required | none | Passed into the render. |
| `value` | `Id` | Required | none | Passed into the render. |
| `onValueChange` | `(id: Id) => void` | Required | none | See Events. |
| `loading` | `boolean` | Optional | false | Marks the control busy. A handler in this file can return before the callback. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `TabsClassNames` | Optional | undefined | Attaches page CSS to the tab list, tabs, and panels. It does not change behavior. |

## Data Types

```ts
export interface TabItem<Id extends string = string> {
  id: Id
  label: string
  /** Omitted when the page renders that tab’s content outside this component. */
  panel?: ReactNode
  disabled?: boolean
}
export type TabsClassNames = {
  tablist?: string
  tab?: string
  panel?: string
}
export interface TabsProps<Id extends string = string> {
  label: string
  tabs: readonly TabItem<Id>[]
  value: Id
  onValueChange: (id: Id) => void
  loading?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the tab list, tabs, and panels. It does not change behavior. */
  classNames?: TabsClassNames
}
```

Importable from `@joorweb/shared-ui`: `TabItem`, `TabsProps`.

Declared on the component module and not re-exported by the package entry: `TabsClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { useState } from "react"
import { Tabs } from "@joorweb/shared-ui"

export function ExampleTabs() {
  const [value, setValue] = useState("one")
  return (
    <Tabs label="Sections" value={value} onValueChange={setValue} tabs={[{ id: "one", label: "One", panel: "First" }, { id: "two", label: "Two", panel: "Second" }]} />
  )
}
```

## Events

`onValueChange: (id: Id) => void` runs when an enabled tab is clicked, and when Enter, Space, or an arrow, Home, or End key selects another enabled tab. It does not run while `loading` is true. It does not run for a disabled tab. `nextEnabledTab` is not exported from `@joorweb/shared-ui`.

A handler returns before its callback when `loading` is true.

## States

Boolean props: `loading`.

Rendered state attributes: `data-loading`, `data-tab-id`, `data-selected`, `data-disabled`.

Selected, disabled, and loading are represented. An unselected panel stays mounted and `hidden`, without its content. Hover, focus, and pressed are not props.

Hover, focus, and pressed are not props of this component.

## Composition

`panel` is optional. When it is set, that content renders only for the selected id, inside this component. When it is omitted, this component renders no tab panel for that tab and does not set `aria-controls`. The page can render that tab’s content outside. There is no general `children` prop.

## Accessibility

Roles in the render: `tablist`, `tab`, `tabpanel`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

ArrowLeft and ArrowRight swap when the nearest ancestor with a `dir` attribute has `dir="rtl"`. Otherwise the direction is ltr. Home and End are not swapped.

Enter and Space select the focused enabled tab. The tab list `aria-label` is `label`. Each tab has `aria-selected`, `aria-controls`, and `type="button"`. Each panel has `role="tabpanel"` and `aria-labelledby`. An unselected panel is `hidden` and its content is not rendered. `loading` sets `aria-busy` on the tab list.

## Styling

Stable classes: `jw-tabs`, `jw-tabs-tab`.

`className` is optional.

`classNames` keys: TabsClassNames.

`data-*` attributes set by this component: `loading`, `tab-id` (literal "${next}" when shown), `selected`, `disabled`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 2 says arrow-key shortcuts stay unlisted and are not added. Tabs handles ArrowLeft, ArrowRight, Home, and End. ArrowLeft and ArrowRight swap when the nearest ancestor `dir` is `rtl`.
- Group 2 omits `className` and `classNames`. Both exist. `classNames` keys are `tablist`, `tab`, and `panel`.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
