# Icon Button

**Catalog display name:** Icon Button
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note follows components.md section 21. It is not an approved implementation. Nothing in it is Established as a built component.

## 1. Name

Icon Button is the catalog display name from components.md section 14. The kebab-case folder name is `icon-button`. A structural implementation exists at `packages/shared-ui/src/components/icon-button`. Status stays Proposed. Design readiness stays Needs Review. That implementation is not an approval of the final export name, props, sizes, or tokens. The catalog display name is not by itself a file name, an export name, or a prop name.

## 2. Purpose

An action shown as an icon. It still has an accessible name. The icon library is Open.

Icon Button uses the same weights as Button: Primary, Secondary, and Tertiary. Destructive is an Action Intent, not a fourth weight. Loading replaces the icon with Spinner. An accessible name is required. Tooltip is never that name. Do not add an Icon catalog row. Lucide React is used only through a Shared UI Icon abstraction. Applications do not import Lucide directly. This note does not define that abstraction's props.

## 3. Layer

Icon Button is a Primitive. A Primitive is one behavior with no business meaning. It owns its style and lives in its own folder once implementation is approved. The examples of the class in the catalog are not an approved inventory.

## 4. Ownership

Scope is Shared. If Icon Button is later approved, shared application-agnostic UI belongs in `packages/ui`. This note does not create that export. Icon Button does not depend on Puck and must not be used as a Puck adapter. Page Schema is independent of Puck. Applications do not import applications. Shared packages do not import applications.

## 5. Use cases

- An action shown as an icon. It still has an accessible name. The icon library is Open.
- Start or confirm an action whose visible content is an icon.
- Expose an accessible name that does not depend on a tooltip.
- Show Spinner in place of the icon while the outcome is unknown.
- The component does not turn a module workflow into itself.

## 6. When not to use

- Use Button when the action is shown as text.
- Do not use Tooltip as the accessible name.
- Do not add an Icon catalog row beside this one.

## 7. API responsibilities

The caller provides the content and the behavior. The component renders what it is given. It does not reach into a module, an API, or another application to discover them. It does not own business logic, authorization, API contracts, or business data. It does not scatter HTTP calls.

Prop rules only (OD-5). This note does not define the final props API. Props, when later approved, stay single-responsibility, consistently named, free of ambiguous overloaded booleans, distinguished between general and component-specific, type-safe, and limited to what is necessary. Exact prop names, event names, slot names, and TypeScript interfaces are Open / Needs Review.

The caller supplies the accessible name and the action. The icon is presented through the Shared UI Icon abstraction. This note does not name icon props. Loading replaces the icon with Spinner.

## 8. Variants

Button weights are Primary, Secondary, and Tertiary. Destructive is an Action Intent, not a fourth weight (Decision 58). Icon Button uses the same weights as Button. No other variant is defined. Further variants are Open / Needs Review. This note does not invent a variant name beyond that contract.

## 9. Sizes

The shared size vocabulary is xs, sm, md, lg, and xl (Decision 59 and OD-6). Icon Button is not required to support all five. Only a size that is meaningful for this job may apply. Which of those names apply is Open / Needs Review. Actual dimensions come from semantic sizing tokens. Pixel sizes, control heights, icon-slot sizes, and touch-target minimums are unresolved. This note does not assign a pixel. Button text uses the Button role recorded in typography.md. That file records 14px and line height 1.4 for the role. Those figures are type metrics, not a control height. Numeric validation of suggested scales stays open. This note does not turn them into a component size.

## 10. States

Two historical state lists both stand. This note does not pick a winner and does not declare the lists synonyms (components.md sections 8 and 24, and OD-3).

The rules and the architecture list Default, Hover, Focus, Active, Disabled, Loading, Error, Success, and Empty.

The design-system list also includes Selected and Read-only.

The semantic state vocabulary in Decision 60 and OD-3 is Hover, Focus, Pressed, Selected, Loading, Disabled, Read-only, Error, and Success. These nine states are independent. Applicability and coexistence are specific to Icon Button. Independence is not a requirement that every combination appear. No universal combination is imposed.

Control or validation Error is distinct from operation or system Error. Loading is not success. Disabled is not read-only, and a disabled presentation is not an authorization decision. Success is shown only after the platform confirms the outcome.

Hover, Focus, Pressed, Disabled, and Loading can occur. While Loading, the icon is replaced by Spinner. Loading is not success. Whether Selected, Read-only, Error, Success, or Empty occur on Icon Button itself is Open / Needs Review.

## 11. Slots

The icon is not an approved slot name. Loading's replacement of the icon with Spinner is behavior, not a named slot. Slot names are Open / Needs Review.

## 12. Keyboard interaction

Every pointing-device action on Icon Button can be completed from the keyboard. Focus is visible and is not color alone. Focus order follows the task. Focus is not trapped except inside a modal that provides a close action. This component is not that modal. Specific shortcuts stay unlisted until approved.

## 13. Accessibility semantics

The target is WCAG 2.2 Level AA. This note does not claim conformance. Name, role, and state are exposed. Color is never the only signal. Status is never weight alone or size alone. Reduced motion is respected. Text must be able to resize to 200 percent. The resize mechanism is Open. An icon-only control has an accessible name before any icon library exists. Tooltip is never that name. Lucide stays available only through the Shared UI Icon abstraction and is not a catalog row.

## 14. RTL and LTR

Persian is RTL. English is LTR. Both are first-class. Direction is part of the component, not a later patch. Prefer logical properties: inline start and end, not physical left and right. URLs, email addresses, phone numbers, and code are isolated so they keep their own direction. Icons that imply direction mirror in RTL. Icons that depict an object do not mirror when mirroring would change their meaning. The internationalization library, phone-number numerals, and tabular figures stay Open. Directional icons mirror. Object icons do not mirror when mirroring would change their meaning.

## 15. Responsive behavior

Behavior is required across the documented viewport categories mobile, tablet, laptop, desktop, and large desktop. Those device labels are not the breakpoint definitions (OD-7). Breakpoints are semantic and layout-driven, from one shared source used by Company Website, Admin, Builder, and Storefront. Pixel values are Open. This note does not invent a pixel threshold. The viewport test list in the rules names mobile, tablet, and desktop, and the behavior categories also include laptop and large desktop. Both statements stand. This note does not pick a winner.

## 16. Token dependencies

Names are semantic and role-based (Decision 03 and OD-4). The approved shapes are `ref.{family}.{scale}`, `{family}.{role}.{variant}`, and `{component}.{property}.{variant}`. The full inventory, the file format, and the Tailwind mapping stay unresolved. This note does not invent a token identifier. Concrete identifiers for this component are Open / Needs Review. Components consume Semantic Tokens. They do not consume Reference Tokens directly (Decision 01). The families are Color, Typography, Spacing, Sizing, Radius, Border, Shadow, Opacity, Motion, and Z-index. Elevation is a usage concept, not a family. Breakpoints are a layout concern, not a family. Semantic color families are Text, Surface, Border, Icon, Action, and Feedback. Brand is not a seventh family. Feedback roles are success, warning, error, and info. Semantic spacing roles are inline, stack, inset, layout, and section. Which of those roles this component uses is Open / Needs Review. Core and Optional classification stays open (Decision 52 and Part VII). Light and dark must be representable. Whether both ship is Open. A Proposed color value is not promoted by being named here. This note does not name one. Button and Icon Button share one font-weight token. Destructive does not change it (OD-8). 500 is a proposal only, not a final value. Persian and English compatibility is pending. The numeric weight is Open / Needs Review.

## 17. Testing requirements

The checks in components.md section 22 apply when they can occur for this component: TypeScript, Persian RTL and English LTR, the viewport categories, loading, empty, and error where those conditions can occur, long text where the component shows text, and light and dark when both exist. Whether both themes ship is Open. The first end-to-end workflows are Open. Vitest, React Testing Library, and Playwright stay Proposed and are not installed by this note. A written specification is not evidence that the component works. A change to Icon Button needs an impact look across Company Website, Admin, Builder, and Storefront. Check the accessible name without a tooltip, and check that Loading shows Spinner rather than the icon. Catalog status stays Proposed. Design readiness stays Needs Review. This note does not mark the component Established.

## 18. Current structure

`packages/shared-ui` exports `IconButton`. The current props are `weight`, optional `intent` (`destructive`), required `accessibleName`, required `icon` (a name passed to the Icon wrapper), optional `children`, optional `type`, optional `disabled`, optional `loading`, and optional `onClick`. There is no tooltip prop and no title prop. `accessibleName` is `aria-label`. Optional `aria-describedby` is placed on the button so `Tooltip` can describe it. That text is not the accessible name. These names are the structure in code. They are not an approved final API.

While `loading` is set, the icon is not rendered and `Spinner` is rendered instead. `aria-busy` is set. `disabled` is not set for loading. The Icon wrapper does not import Lucide, because `lucide-react` is not a dependency and the glyph source stays Open. The icon name is stored on `data-icon` and is hidden from the accessible name. Optional `children` are the graphic the caller supplies. This package does not draw a library glyph.

No semantic token is consumed. The stylesheet sets `font: inherit` and reads `--jw-icon-button-*` custom properties. A missing variable does not become a color. Reference tokens are not read. Hover, focus, and pressed use `:hover`, `:focus-visible`, and `:active`. The user-agent outline is not removed. Color, size, and the shared font-weight token are still unset. The glyph is still blocked because `lucide-react` is not installed.
