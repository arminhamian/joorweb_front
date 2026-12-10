# Icon Button

**Catalog display name:** Icon Button
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

An action shown as an icon. It still has an accessible name. The icon is a string name on the shared Icon wrapper. This package does not import an icon library.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { IconButton } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/icon-button/IconButton.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `weight` | `ButtonWeight` | Required | none | Sets data-weight. primary, secondary, or tertiary. |
| `intent` | `ButtonIntent` | Optional | undefined | Sets data-intent when passed. The only value is destructive. |
| `accessibleName` | `string` | Required | none | Passed into the render. |
| `icon` | `string` | Required | none | Sets data-icon. |
| `children` | `ReactNode` | Optional | undefined | Caller content rendered in this component. |
| `type` | `"button" \| "submit" \| "reset"` | Optional | "button" | Native button type. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `loading` | `boolean` | Optional | false | Renders Spinner instead of Icon and still calls onClick when the button is activated. Does not set disabled. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Optional | undefined | See Events. |
| `title` | `string` | Optional | undefined | Native hover text. It is not the accessible name. |
| `tooltip` | `string` | Optional | undefined | Renders Tooltip. The tip is described, not named. An empty string renders no tip. |
| `aria-describedby` | `string` | Optional | undefined | Description from Tooltip or another text. It is not the accessible name. |
| `className` | `string` | Optional | undefined | Attaches page CSS. It does not change behavior. |
| `classNames` | `IconButtonClassNames` | Optional | undefined | Attaches page CSS to the icon or the spinner. It does not change behavior. |

## Data Types

```ts
export type IconButtonClassNames = {
  icon?: string
  spinner?: string
}
export interface IconButtonProps {
  weight: ButtonWeight
  intent?: ButtonIntent
  accessibleName: string
  icon: string
  children?: ReactNode
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  loading?: boolean
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Native hover text. It is not the accessible name. */
  title?: string
  /** Supplementary text. Tooltip describes the button and does not replace accessibleName. */
  tooltip?: string
  /** Description from Tooltip or another text. It is not the accessible name. */
  "aria-describedby"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the icon or the spinner. It does not change behavior. */
  classNames?: IconButtonClassNames
}
export type ButtonIntent = "destructive"
export type ButtonWeight = "primary" | "secondary" | "tertiary"
```

Importable from `@joorweb/shared-ui`: `IconButtonProps`, `ButtonIntent`, `ButtonWeight`.

Declared on the component module and not re-exported by the package entry: `IconButtonClassNames`. Pass these shapes inline. Do not import the type name from `@joorweb/shared-ui`.

## Usage Example

```tsx
import { IconButton } from "@joorweb/shared-ui"

export function ExampleIconButton() {
  return (
    <IconButton weight={"primary"} accessibleName={"Close"} icon={"x"} onClick={(event) => { void event }} />
  )
}
```

## Events

`onClick?: (event: MouseEvent<HTMLButtonElement>) => void` runs on click, including while `loading` is true. A disabled button does not fire the native click. `loading` does not set `disabled`.

## States

Boolean props: `disabled`, `loading`.

Rendered state attributes: `data-weight`, `data-intent`, `data-loading`, `data-icon`.

Hover, focus, and pressed are not props of this component.

## Composition

`children: ReactNode` is caller content and is optional.

## Accessibility

The accessible name is `accessibleName`, rendered as `aria-label`. `title`, `tooltip`, and `children` are not the name. A tooltip adds `aria-describedby` and `role="tooltip"`.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-icon-button`.

`className` is optional.

`classNames` keys: IconButtonClassNames.

`data-*` attributes set by this component: `weight`, `intent`, `loading`, `icon`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `ref` prop. No stylesheet is imported by this component. `title` and `tooltip` are not the accessible name. Loading does not pass the icon name to `data-icon`.

## Discrepancies

- Section 14 says Lucide React is the approved library. This package does not import an icon library. `icon` is a string passed to the shared Icon wrapper. Group 1 also says `lucide-react` is not installed.
- Group 1 says the tokens used are `--jw-icon-button-*`. IconButton.tsx sets no custom property and imports no stylesheet.
- Group 1 omits `className` and `classNames`. Both props exist.

## Open questions

Catalog status stays Proposed. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
