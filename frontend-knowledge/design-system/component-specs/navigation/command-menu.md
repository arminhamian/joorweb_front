# Command Menu

**Catalog display name:** Command Menu
**Category:** Navigation
**Layer:** Composite
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed: a shared palette that filters the caller list. It has no command backend. The sources do not require a command palette. Existence and ownership stay Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { CommandMenu } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/command-menu/CommandMenu.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `items` | `readonly CommandItem[]` | Required | none | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |
| `classNames` | `CommandMenuClassNames` | Optional | undefined | Page classes for the named parts. It does not change behavior. |

## Data Types

```ts
export interface CommandItem {
  id: string
  label: string
  onSelect: () => void
}
export type CommandMenuClassNames = {
  input?: string
  list?: string
  item?: string
}
export interface CommandMenuProps {
  label: string
  items: readonly CommandItem[]
  className?: string
  classNames?: CommandMenuClassNames
}
```

Importable from `@joorweb/shared-ui`: `CommandMenuProps`.

Declared on the component module and not re-exported by the package entry: `CommandItem`, `CommandMenuClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

The folder index exports `CommandItem`, `CommandMenuClassNames`, and the package entry does not.

## Usage Example

```tsx
import { CommandMenu } from "@joorweb/shared-ui"

export function ExampleCommandMenu() {
  return (
    <CommandMenu label={"Name"} items={[{ id: "one", label: "Name", onSelect: () => undefined }]} />
  )
}
```

## Events

Each `CommandItem` has `onSelect: () => void`. Enter calls the highlighted item's `onSelect`. A click on an item calls that item's `onSelect`. The query and the highlight index are internal state, not props.

## States

This component adds no state prop beyond the values in the API table.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

Roles in the render: `combobox`, `listbox`, `option`.

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

Home and End move an internal index to the ends. ArrowDown and ArrowRight move forward. ArrowUp and ArrowLeft move back. The index wraps. This path does not swap keys for RTL.

## Styling

Stable classes: `jw-command-menu`.

`className` is optional.

`classNames` keys: CommandMenuClassNames.

This component sets no `data-*` attribute.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `data-*` attribute is set by this component. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
