# File Upload

**Catalog display name:** File Upload
**Category:** Forms
**Layer:** Composite
**Scope:** Open
**Status:** Open
**Design readiness:** Needs Review

This note documents the current implementation. Catalog status is unchanged. A caller can use the component from this note without reading the source. Appearance belongs to the consumer.

## Overview

Proposed owner: Shared UI. A native file control. The page owns the drop surface. The sources do not require a file-upload component. Existence and ownership stay Open.

The package `@joorweb/shared-ui` exports `.` to `./src/index.ts`.

```ts
import { FileUpload } from "@joorweb/shared-ui"
```

Source file: `packages/shared-ui/src/components/file-upload/FileUpload.tsx`.

## API Reference

| Prop | Type | Required | Default | Behavior |
| --- | --- | --- | --- | --- |
| `label` | `string` | Required | none | Passed into the render. |
| `onFiles` | `(files: FileList \| null) => void` | Required | none | See Events. |
| `accept` | `string` | Optional | undefined | Passed into the render. |
| `multiple` | `boolean` | Optional | false | Sets data-multiple. |
| `disabled` | `boolean` | Optional | false | Sets the native disabled state when this control uses one. |
| `id` | `string` | Optional | undefined | Passed into the render. |
| `className` | `string` | Optional | undefined | Optional page class. It does not change behavior. |

## Data Types

```ts
export interface FileUploadProps {
  label: string
  onFiles: (files: FileList | null) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  id?: string
  className?: string
}
```

Importable from `@joorweb/shared-ui`: `FileUploadProps`.

## Usage Example

```tsx
import { FileUpload } from "@joorweb/shared-ui"

export function ExampleFileUpload() {
  return (
    <FileUpload label={"Name"} onFiles={(files) => { void files }} />
  )
}
```

## Events

`onFiles: (files: FileList | null) => void` is required. The component calls it from a DOM handler. It does not call it while rendering.

## States

Boolean props: `multiple`, `disabled`.

Rendered state attributes: `data-multiple`.

Hover, focus, and pressed are not props of this component.

## Composition

There is no children slot. The rendered content comes from the data props in the API table.

## Accessibility

`label` is the accessible name when the component sets `aria-label` or visible text from that prop.

This component adds no keyboard shortcut. A native button, link, or input keeps the browser behavior.

## Styling

Stable classes: `jw-file-upload`.

`className` is optional.

There is no `classNames` prop.

`data-*` attributes set by this component: `multiple`.

This file imports no stylesheet. Appearance belongs to the consumer. This note adds no styles.

## Unsupported

No `classNames` prop. No `ref` prop. No stylesheet is imported by this component.

## Discrepancies

- components.md section 25 names Separator, Avatar, Skeleton, and Tooltip as Open rows with structural code. This Open row also has an implementation. Status stays Open.

## Open questions

Catalog status stays Open. Design readiness stays Needs Review. This note does not change either one. Token values, a size scale, and shortcuts beyond the keys listed under Accessibility are not decided here.
