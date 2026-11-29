# Navigation Menu

**Catalog display name:** Navigation Menu
**Category:** Navigation
**Layer:** Composite
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note follows components.md section 21. It is not an approved implementation. Nothing in it is Established as a built component.

## 1. Name

Navigation Menu is the catalog display name from components.md section 14. The kebab-case folder name, once implementation is approved, is `navigation-menu`. That name is not permission to create the implementation now. The catalog display name is not a file name, an export name, or a prop name.

## 2. Purpose

A navigation pattern. The link inventory stays in the application. design-system.md section 6.

## 3. Layer

Navigation Menu is a Composite. A Composite assembles primitives for a repeated interface job that is still not an application workflow. It does not encode one module's process.

## 4. Ownership

Scope is Shared. If Navigation Menu is later approved, shared application-agnostic UI belongs in `packages/ui`. This note does not create that export. Navigation Menu does not depend on Puck and must not be used as a Puck adapter. Page Schema is independent of Puck. Applications do not import applications. Shared packages do not import applications.

## 5. Use cases

- A navigation pattern. The link inventory stays in the application. design-system.md section 6.
- Present navigation the application supplies.
- Reflect only destinations the person can actually use. The permission decision stays on the backend.
- The component does not turn a module workflow into itself.

## 6. When not to use

- Do not put Admin's module list in this component.
- Use Sidebar Navigation when the job is the side region rather than the navigation pattern alone.
- Use Tabs for panels of one task.

## 7. API responsibilities

The caller provides the content and the behavior. The component renders what it is given. It does not reach into a module, an API, or another application to discover them. It does not own business logic, authorization, API contracts, or business data. It does not scatter HTTP calls.

Prop rules only (OD-5). This note does not define the final props API. Props, when later approved, stay single-responsibility, consistently named, free of ambiguous overloaded booleans, distinguished between general and component-specific, type-safe, and limited to what is necessary. Exact prop names, event names, slot names, and TypeScript interfaces are Open / Needs Review.

The application supplies the links. Navigation Menu does not own the route list or the module map.

## 8. Variants

No variant list is approved for this component. Official variants, if later approved, use semantic token roles. Action intent and visual weight stay separate concepts (Decision 58). This note does not invent variants. Variants are Open / Needs Review.

## 9. Sizes

The shared size vocabulary is xs, sm, md, lg, and xl (Decision 59 and OD-6). Navigation Menu is not required to support all five. Only a size that is meaningful for this job may apply. Which of those names apply is Open / Needs Review. Actual dimensions come from semantic sizing tokens. Pixel sizes, control heights, icon-slot sizes, and touch-target minimums are unresolved. This note does not assign a pixel.

## 10. States

Two historical state lists both stand. This note does not pick a winner and does not declare the lists synonyms (components.md sections 8 and 24, and OD-3).

The rules and the architecture list Default, Hover, Focus, Active, Disabled, Loading, Error, Success, and Empty.

The design-system list also includes Selected and Read-only.

The semantic state vocabulary in Decision 60 and OD-3 is Hover, Focus, Pressed, Selected, Loading, Disabled, Read-only, Error, and Success. These nine states are independent. Applicability and coexistence are specific to Navigation Menu. Independence is not a requirement that every combination appear. No universal combination is imposed.

Control or validation Error is distinct from operation or system Error. Loading is not success. Disabled is not read-only, and a disabled presentation is not an authorization decision. Success is shown only after the platform confirms the outcome.

The menu contains links or controls. Which of the nine states apply to the menu versus to a link is Open / Needs Review. Selected may name the current location. That use is Open / Needs Review.

## 11. Slots

Links are composition, not approved slot names. Slot names are Open / Needs Review.

## 12. Keyboard interaction

Navigation Menu contains actions or controls. The keyboard path belongs to those controls. Which keys apply to the row versus to the control inside it is Open / Needs Review. Focus is visible and is not color alone. Specific shortcuts stay unlisted until approved.

## 13. Accessibility semantics

The target is WCAG 2.2 Level AA. This note does not claim conformance. Name, role, and state are exposed. Color is never the only signal. Status is never weight alone or size alone. Reduced motion is respected. Text must be able to resize to 200 percent. The resize mechanism is Open. The current location is text, not color alone. The menu is keyboard reachable.

## 14. RTL and LTR

Persian is RTL. English is LTR. Both are first-class. Direction is part of the component, not a later patch. Prefer logical properties: inline start and end, not physical left and right. URLs, email addresses, phone numbers, and code are isolated so they keep their own direction. Icons that imply direction mirror in RTL. Icons that depict an object do not mirror when mirroring would change their meaning. The internationalization library, phone-number numerals, and tabular figures stay Open.

## 15. Responsive behavior

Behavior is required across the documented viewport categories mobile, tablet, laptop, desktop, and large desktop. Those device labels are not the breakpoint definitions (OD-7). Breakpoints are semantic and layout-driven, from one shared source used by Company Website, Admin, Builder, and Storefront. Pixel values are Open. This note does not invent a pixel threshold. The viewport test list in the rules names mobile, tablet, and desktop, and the behavior categories also include laptop and large desktop. Both statements stand. This note does not pick a winner.

## 16. Token dependencies

Names are semantic and role-based (Decision 03 and OD-4). The approved shapes are `ref.{family}.{scale}`, `{family}.{role}.{variant}`, and `{component}.{property}.{variant}`. The full inventory, the file format, and the Tailwind mapping stay unresolved. This note does not invent a token identifier. Concrete identifiers for this component are Open / Needs Review. Components consume Semantic Tokens. They do not consume Reference Tokens directly (Decision 01). The families are Color, Typography, Spacing, Sizing, Radius, Border, Shadow, Opacity, Motion, and Z-index. Elevation is a usage concept, not a family. Breakpoints are a layout concern, not a family. Semantic color families are Text, Surface, Border, Icon, Action, and Feedback. Brand is not a seventh family. Feedback roles are success, warning, error, and info. Semantic spacing roles are inline, stack, inset, layout, and section. Which of those roles this component uses is Open / Needs Review. Core and Optional classification stays open (Decision 52 and Part VII). Light and dark must be representable. Whether both ship is Open. A Proposed color value is not promoted by being named here. This note does not name one.

## 17. Testing requirements

The checks in components.md section 22 apply when they can occur for this component: TypeScript, Persian RTL and English LTR, the viewport categories, loading, empty, and error where those conditions can occur, long text where the component shows text, and light and dark when both exist. Whether both themes ship is Open. The first end-to-end workflows are Open. Vitest, React Testing Library, and Playwright stay Proposed and are not installed by this note. A written specification is not evidence that the component works. A change to Navigation Menu needs an impact look across Company Website, Admin, Builder, and Storefront. Catalog status stays Proposed. Design readiness stays Needs Review. This note does not mark the component Established.

## 18. Current structure

`packages/shared-ui` exports `NavigationMenu`. The current props are required `label` and `items`, plus optional `open`. Each item has `href`, `label`, optional `current`, optional `disabled`, and optional `onClick`. These names are the structure in code. They are not an approved final API. The application supplies the links. A current item sets `aria-current="page"` and keeps its label as the location text. A disabled item is not a link. `open` sets `data-open="true"` so a caller can show a disclosure without the component owning that layout. `onClick` runs for an enabled link and does not replace navigation. Keyboard reach belongs to the link. No variant and no size are implemented. Whether Selected names the current location stays Open.

No semantic token is consumed. The stylesheet sets `font: inherit` and reads `--jw-navigation-menu-*` custom properties. A missing variable does not become a color. Reference tokens are not read. Status stays Proposed. Design readiness stays Needs Review.
