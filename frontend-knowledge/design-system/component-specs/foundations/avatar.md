# Avatar

**Catalog display name:** Avatar
**Category:** Foundations
**Layer:** Composite
**Scope:** Shared
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Shows an identity the caller already confirmed. The name stays visible with any image. A visual stand-in for a person or organization. The sources do not require this component.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { Avatar } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/avatar/Avatar.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `name` | `string` | Required | none | Passed into the render. |
| `imageSrc` | `string` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `AvatarClassNames` | Optional | undefined | Attaches page CSS to the image and the name. It does not change behavior. |

## Data Types

```ts
export type AvatarClassNames = {
  image?: string
  name?: string
}
export interface AvatarProps {
  name: string
  imageSrc?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the image and the name. It does not change behavior. */
  classNames?: AvatarClassNames
}
```

Importable from `@joorweb/shared-ui`: `AvatarProps`.

Declared on the component module and not re-exported by the package entry: `AvatarClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { Avatar } from "@joorweb/shared-ui"

export function ExampleAvatar() {
  return (
    <Avatar name={"field"} />
  )
}
```

## Events

This component has no callback prop.

## States

Rendered state attributes: `data-has-image`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-avatar`.

`className` is optional.

`classNames` keys: AvatarClassNames.

`data-*` attributes set by this component: `has-image`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- Group 4 omits `className` and `classNames`. Both exist.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
