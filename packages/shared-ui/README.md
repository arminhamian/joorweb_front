# @joorweb/shared-ui

Shared catalog components. Visual values are not finished. `semanticTokens` in `@joorweb/design-tokens` is an empty list, so these components do not paint a color from a semantic id. Each stylesheet sets `font: inherit` and reads its own custom properties, such as `--jw-button-background`. A consumer theme can set those properties. A missing variable does not become a color.

## Package structure

```
src/index.ts                 public entry
src/css.d.ts                 CSS module declaration for typecheck
src/checks.ts                render checks
src/run-checks.mjs           runs those checks
src/components/index.ts      component exports
src/components/action-weight.ts
src/components/avatar/
src/components/badge/
src/components/button/
src/components/checkbox/
src/components/combobox/
src/components/icon/         OD-1 wrapper, not a catalog row
src/components/icon-button/
src/components/label/
src/components/navigation-menu/
src/components/progress-indicator/
src/components/radio/
src/components/section-header/
src/components/select/
src/components/separator/
src/components/skeleton/
src/components/spinner/      used by Icon Button while loading
src/components/switch/
src/components/tabs/
src/components/textarea/
src/components/text-input/
src/components/tooltip/
```

Each component folder has the component, its CSS, and an `index.ts`. The component file owns that CSS. Apps do not style these components by copying landing CSS into this package.

## Exports

Import from `@joorweb/shared-ui`:

- `Avatar`, `Badge`, `Button`, `Checkbox`, `Combobox`, `Icon`, `IconButton`, `Label`
- `NavigationMenu`, `ProgressIndicator`, `Radio`, `SectionHeader`, `Select`, `Separator`
- `Skeleton`, `Spinner`, `Switch`, `Tabs`, `Textarea`, `TextInput`, `Tooltip`
- The matching prop types
- `semanticTokens` re-exported from `@joorweb/design-tokens`

`Icon` is the OD-1 wrapper. It is not a catalog row. `Spinner` exists so Icon Button does not draw its own progress mark. Separator, Avatar, Skeleton, and Tooltip stay Open. The other rows stay Proposed.

## Usage

```tsx
import { Button, IconButton, Switch, TextInput } from "@joorweb/shared-ui"

<Button weight="primary" intent="destructive" type="submit" loading={pending}>
  حذف
</Button>

<IconButton
  weight="tertiary"
  accessibleName="بستن"
  icon="x"
  onClick={close}
/>

<TextInput
  label="نام"
  value={name}
  onChange={setName}
  help="همان نام نمایشی"
  validationMessage={fieldError}
  operationMessage={requestError}
/>

<Switch label="اعلان‌ها" checked={on} onCheckedChange={setOn} />
```

Prop names are the current structure. Specs still mark exact names Open / Needs Review. Do not treat this example as an approved API.

`apps/website` is one consumer. It sets `--jw-*` in its own stylesheets. The landing values and which components that app actually renders are in `frontend-knowledge/applications/website.md`. This package does not store those values.

A consumer can set the component properties on an ancestor:

```css
.theme {
  --jw-button-primary-background: Canvas;
  --jw-button-primary-foreground: CanvasText;
}
```

`Canvas` and `CanvasText` are system colors in the example. They are not a Joorweb palette. This package does not set them. Do not point a component property at an unmapped semantic id.

## Styling and tokens

Rules:

- Do not read `ref.color.*` or any other reference token from a component.
- Do not invent a semantic token name, and do not treat an unmapped id as a color.
- Component custom properties are a themable contract. They are not semantic token ids.
- Do not put a color, a pixel size, or a `var()` color fallback in the component CSS.
- Do not copy website hex values, glass, or neon into this package.
- Do not remove the user-agent focus outline.
- `data-weight` and `data-intent` mark structure. They are not colors.
- Tailwind and shadcn are not dependencies of this package. They were not added.

Still unset: action colors, text and border colors, sizes, radius, and the shared Button and Icon Button font-weight token. Spinner uses `currentColor` and stops its turn when `prefers-reduced-motion` matches. Icon glyphs stay Open because `lucide-react` is not installed. Apps must not import an icon library themselves.

## Accessibility

- Button's accessible name is its content. A loading button sets `aria-busy` and ignores activation. It does not become disabled, and loading is not success. `type` defaults to `button`. `submit` and `reset` are explicit. Disabled uses the native disabled state. The element is a button and has no `href`.
- Icon Button requires `accessibleName` as `aria-label`. It has no tooltip prop and no title prop. Optional `aria-describedby` lets `Tooltip` describe the button and does not replace that name. The icon name is `aria-hidden`. Optional `children` are the graphic the caller draws. This package does not choose a glyph library. Loading replaces the graphic with `Spinner`.
- Text Input requires a `label` rendered with `Label` and tied with `htmlFor`. Optional `id` is that same connection for another label. Optional `type` is `text` or `tel`. `tel` does not validate a number. Textarea uses the same help, validation, operation, disabled, read-only, and loading split on a `textarea`. Optional help, validation text, and operation text are tied with `aria-describedby`. Only `validationMessage` sets `aria-invalid`. `disabled` and `readOnly` are separate. `dir="auto"` is set. Loading does not write the value.
- Switch is `role="switch"` with `aria-checked`. It is not a checkbox. The caller supplies `checked` and `onCheckedChange`. There is no uncontrolled mode. Space and Enter work because it is a button. Loading sets `aria-busy` and does not toggle.
- Tabs use `tab`, `tablist`, and `tabpanel`. Each tab is a button. Enter and Space select the focused tab. The selected id matches the tab id type. Unselected panels stay hidden, including when reduced motion is on. Arrow-key shortcuts stay unlisted, so they are not implemented.
- Section Header puts `title` inside the heading for the caller’s level. The title can be composed content. The component does not add a page class.
- Navigation Menu renders the caller’s links. The current location is the link text plus `aria-current="page"`. Optional `onClick` runs when a link is activated. Optional `open` sets `data-open="true"`.
- Progress Indicator is `role="status"` and the caller’s text. It has no percentage.
- Checkbox is a checkbox. Radio is one option. Select is a native select. Combobox puts its text input before the option buttons.
- Tooltip text stays in the document and is not the control’s name.
- Focus rings are the user-agent outline. They are not removed.

This package does not claim WCAG conformance.

## How to add a component

1. Use an existing catalog row. Do not add a row unless a real reusable need has none.
2. Read that row, its specification, and OD-1 through OD-8 where they apply.
3. Add `src/components/<kebab-name>/` with the component, its CSS, and `index.ts`.
4. Export it from `src/components/index.ts`. The package entry already re-exports that file.
5. Leave Status and Design readiness unchanged unless a separate approval changes them.
6. If a semantic mapping is missing, style through the component custom properties and do not invent a color.
7. Update the catalog implementation note and the component specification so they match the code.

## Tests

No test framework is installed. Do not add one here.

```
pnpm --filter @joorweb/shared-ui typecheck
pnpm --filter @joorweb/shared-ui check
```

`check` renders the components and reads their attributes, roles, and stylesheets. It uses Node and the rolldown package already installed for Vite. It does not add a dependency.
