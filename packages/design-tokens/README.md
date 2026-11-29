# @joorweb/design-tokens

Token source and theme runtime for the Joorweb design system. The package does not import React, Next, Vite, or Puck. It does not import an application.

Decisions 01–65 stay the architecture. This package does not add a decision and does not classify Core versus Optional tokens. Decision 52 stays open.

## Semantic registry

`semanticRegistry` in `src/semantic-registry.ts` registers only ids that Decisions 35–40 name as semantic identifiers. There are 28. Each record stores the documented id, family `color`, the role inside that id (`text`, `surface`, `border`, `icon`, `action`, or `feedback`), the variant, and value type `color`.

No record has a reference mapping or a raw value. `mapping` and `value` are `null`. `status` is `missing`. `semanticTokens` stays an empty alias list, because a mapped semantic token requires an alias and none is approved. Catalog CSS therefore emits no semantic custom property.

`ref.color.primary` is not mapped to `color.action.primary`.

Decision 52 is not classified. The registry does not mark any id Core or Optional.

`componentTokens` stays empty. Decision 54 allows a component token only when a documented component need cannot be expressed by semantic tokens. No such need is recorded here.

## Roles with no final id

`semanticRolesWithoutFinalId` lists role words from Decisions 39–49 that are not final ids. They are not registered, not mapped, and not emitted.

| Family | Decision | What is named | Final id |
|---|---|---|---|
| Color action subroles | 39 | background, foreground, border, where necessary | None |
| Color feedback subroles | 40 | background, foreground, border, where necessary | None |
| Typography | 41 | display, heading, body, label, caption, code | None |
| Spacing | 42 | inline, stack, inset, layout, section | None |
| Sizing | 43 | icon, control, avatar, container, content | None |
| Radius | 44 | `surface.default`, `surface.raised`, `control.default`, `control.compact`, `container.default`, `overlay.default`, `full` | None. These are not prefixed into `radius.*` ids |
| Border | 45 | width default, strong, focus; style default, emphasis | None |
| Shadow | 46 | `surface.default`, `surface.raised`, `overlay.default`, `overlay.emphasis`, `focus` | None |
| Opacity | 47 | disabled, overlay, scrim, decorative | None |
| Motion | 48 | duration, easing, and delay role words | None |
| Z-index | 49 | base, raised, dropdown, sticky, overlay, modal, popover, toast, tooltip | None |

Decision 34’s z-index numbers and Decisions 26–33’s suggested scales are not final values and are not stored.

## What is stored

Reference color records live in `src/tokens.ts`. They are raw values. The registry names the 28 color ids and does not point them at those values.

The catalog CSS from `src/build-css.ts` writes the reference values to `dist/tokens.css` under `:root`. The semantic and component sections stay empty.

## Theme definition

A theme has:

- `id`, a lowercase identifier
- optional `metadata` (`title`, `description`)
- optional `parent`, another theme id
- `mappings`, each a semantic id and, when supplied, a reference token id

`defineTheme` copies that input. Metadata does not affect resolution.

`joorwebBaseTheme` is the Decision 10 base. Its id is `joorweb`. Its mapping list is empty, so it is incomplete. Callers can pass their own theme with that id when they have a mapping to supply. That call does not change `joorwebBaseTheme`.

```ts
import { defineTheme } from "@joorweb/design-tokens"

const dawn = defineTheme({
  id: "dawn",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
```

That mapping is caller-supplied. It is not an approved product mapping.

## Resolution and inheritance

`resolveTheme(themeId, themes)` walks theme documents. This is not CSS inheritance.

Order, from Decision 10:

1. The theme's own mapping.
2. The parent theme, then that theme's parent.
3. The Joorweb base.

The first mapping found for a semantic id wins. A child value replaces the parent value. A missing entry inherits. An entry with no reference does not inherit a parent value, because a missing reference is unsupplied information, not a request to guess.

The result is a `ThemeResolution`: status, chain, issues, and resolved tokens. Each resolved token records the reference id, the reference value, the theme that defined it, and `source`: `self`, `parent`, or `base`.

A cycle, a missing parent, or a duplicate theme id stops the walk. That theme publishes no CSS.

## Mapping

A mapping is valid only when all of these hold:

- The semantic id is in the catalog passed to the call. The default catalog is `themeCatalog()`, which reads `semanticRegistry`.
- The reference id is in that catalog.
- The reference family matches the semantic family.
- The reference value can be placed in a custom property without `var()`.

Anything else is an issue. The default catalog has no semantic-to-reference pairs. Passing a catalog into `resolveTheme` does not approve new product tokens. A check fixture can add a reference so type mismatch is observable. That fixture is not part of `src/tokens.ts`.

## CSS

`generateThemeCss(themeId, themes)` emits one block for that theme.

- The Joorweb base uses `:root`, the same selector as the catalog renderer.
- Every other theme uses `[data-theme="id"]`.
- The custom property name comes from the semantic id (`color.text.primary` becomes `--color-text-primary`).
- The value is the resolved reference value.
- Declarations are sorted by semantic id.
- There is no `var()` fallback and no default color.
- An invalid theme emits an empty string.
- An incomplete theme emits only tokens that resolved. A token with no reference is omitted.
- Two themes with the same semantic id and different reference ids produce two strings. Each string is self-contained. Loading one does not require the other.

## Validation

`validateThemes` resolves every theme in the list.

Status:

- `invalid` means the structure or a mapping is wrong: bad id, duplicate theme, duplicate mapping, cycle, missing parent, missing semantic id, missing reference id, type mismatch, or a target that is not a reference id. An invalid theme is not publishable. Its CSS is empty.
- `incomplete` means required mapping information was not supplied. The shipped base is incomplete. A declared semantic id with no reference is `incomplete-mapping`, and it does not fall through to a parent. Incomplete is never reported as complete.
- `incomplete-mapping` is not `invalid-mapping`. A missing reference on a known id is incomplete. A target that is not a reference id is invalid. An unknown semantic id is `missing-semantic`. A reference id that is not in the catalog is `missing-reference`. A family mismatch is `type-mismatch`. None of those emit CSS.
- Registry status `missing` means the product registry has no mapping for that id. It is not a theme error code.
- `complete` means the walk produced at least one resolved token and no issues.

Unlisted semantic ids are not required. Decision 52 does not name a customer Core set, and this package does not invent one.

`themeErrorReport` prints the status and each issue as `code: path`. The path runs from the theme being resolved to the theme and token that failed.

## Public API

Exported from `@joorweb/design-tokens`:

- `defineTheme`
- `validateThemes`
- `resolveTheme`
- `generateThemeCss`
- `themeErrorReport`
- `themeCatalog`
- `joorwebBaseTheme`
- `JOORWEB_BASE_THEME_ID`
- `semanticRegistry`
- `semanticRolesWithoutFinalId`

Types: `ThemeDefinition`, `ThemeMapping`, `ThemeMetadata`, `ThemeCatalog`, `ThemeResolution`, `ResolvedThemeToken`, `ThemeIssue`, `ThemeIssueCode`, `ThemeValidationReport`, `ThemeValidationStatus`, `ThemeValueSource`, `ThemeSemanticRecord`, `ThemeReferenceRecord`, `SemanticRegistryRecord`, `SemanticRoleListing`.

Chain walking and id checks stay inside `src/theme.ts`. Existing catalog exports (`semanticTokens`, `referenceColorTokens`, `tokenLayerOrder`, `tokensCss`, and the rest) are unchanged.

## Build and usage

```
pnpm --filter @joorweb/design-tokens typecheck
pnpm --filter @joorweb/design-tokens check:themes
pnpm --filter @joorweb/design-tokens check:registry
pnpm --filter @joorweb/design-tokens build
```

`typecheck` is `tsc --noEmit`. `check:themes` runs `src/theme-checks.ts`. `check:registry` runs `src/registry-checks.ts`. Both use `node --experimental-strip-types`. No test framework is installed. `build` typechecks, runs both checks, then writes `dist/tokens.css`.

Applications choose which theme block to load. This package does not read `jw-theme`, website CSS, or admin CSS, and it does not import those apps.
