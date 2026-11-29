# Text Input

**Catalog display name:** Text Input
**Category:** Foundations
**Layer:** Primitive
**Scope:** Shared
**Status:** Proposed
**Design readiness:** Needs Review

This note follows components.md section 21. It is not an approved implementation. Nothing in it is Established as a built component.

## 1. Name

Text Input is the catalog display name from components.md section 14. The kebab-case folder name is `text-input`. A structural implementation exists at `packages/shared-ui/src/components/text-input`. Status stays Proposed. Design readiness stays Needs Review. That implementation is not an approval of the final export name, props, sizes, or tokens. The catalog display name is not by itself a file name, an export name, or a prop name.

## 2. Purpose

Accepts a single line of text. design-system.md section 9 names text input as a class example.

## 3. Layer

Text Input is a Primitive. A Primitive is one behavior with no business meaning. It owns its style and lives in its own folder once implementation is approved. The examples of the class in the catalog are not an approved inventory.

## 4. Ownership

Scope is Shared. If Text Input is later approved, shared application-agnostic UI belongs in `packages/ui`. This note does not create that export. Text Input does not depend on Puck and must not be used as a Puck adapter. Page Schema is independent of Puck. Applications do not import applications. Shared packages do not import applications.

## 5. Use cases

- Accepts a single line of text. design-system.md section 9 names text input as a class example.
- Accept one line of text the caller supplies.
- Keep the value free of business meaning inside the primitive.
- The component does not turn a module workflow into itself.

## 6. When not to use

- Use Textarea when the text is more than one line.
- Use Search Field when the job is to find items in a set the application supplies.
- Use Password Input for a secret string.
- Use Number Input for a quantity.
- Use Combobox when the person is choosing by typing.

## 7. API responsibilities

The caller provides the content and the behavior. The component renders what it is given. It does not reach into a module, an API, or another application to discover them. It does not own business logic, authorization, API contracts, or business data. It does not scatter HTTP calls.

Prop rules only (OD-5). This note does not define the final props API. Props, when later approved, stay single-responsibility, consistently named, free of ambiguous overloaded booleans, distinguished between general and component-specific, type-safe, and limited to what is necessary. Exact prop names, event names, slot names, and TypeScript interfaces are Open / Needs Review.

The caller supplies the value and the label association. Text Input does not invent business data and does not own validation logic.

## 8. Variants

No variant list is approved for this component. Official variants, if later approved, use semantic token roles. Action intent and visual weight stay separate concepts (Decision 58). This note does not invent variants. Variants are Open / Needs Review.

## 9. Sizes

The shared size vocabulary is xs, sm, md, lg, and xl (Decision 59 and OD-6). Text Input is not required to support all five. Only a size that is meaningful for this job may apply. Which of those names apply is Open / Needs Review. Actual dimensions come from semantic sizing tokens. Pixel sizes, control heights, icon-slot sizes, and touch-target minimums are unresolved. This note does not assign a pixel.

## 10. States

Two historical state lists both stand. This note does not pick a winner and does not declare the lists synonyms (components.md sections 8 and 24, and OD-3).

The rules and the architecture list Default, Hover, Focus, Active, Disabled, Loading, Error, Success, and Empty.

The design-system list also includes Selected and Read-only.

The semantic state vocabulary in Decision 60 and OD-3 is Hover, Focus, Pressed, Selected, Loading, Disabled, Read-only, Error, and Success. These nine states are independent. Applicability and coexistence are specific to Text Input. Independence is not a requirement that every combination appear. No universal combination is imposed.

Control or validation Error is distinct from operation or system Error. Loading is not success. Disabled is not read-only, and a disabled presentation is not an authorization decision. Success is shown only after the platform confirms the outcome.

Hover, Focus, Pressed, Disabled, and Loading can occur on an operated field. Read-only can occur when the value is visible and not editable. Whether it is required in every use is Open / Needs Review. A validation Error stays distinct from an operation or system Error. The message itself is not owned by this primitive.

## 11. Slots

No slot is approved. Slot names are Open / Needs Review.

## 12. Keyboard interaction

Every pointing-device action on Text Input can be completed from the keyboard. Focus is visible and is not color alone. Focus order follows the task. Focus is not trapped except inside a modal that provides a close action. This component is not that modal. Specific shortcuts stay unlisted until approved.

## 13. Accessibility semantics

The target is WCAG 2.2 Level AA. This note does not claim conformance. Name, role, and state are exposed. Color is never the only signal. Status is never weight alone or size alone. Reduced motion is respected. Text must be able to resize to 200 percent. The resize mechanism is Open. The control has a label. The label, help, and any error stay associated with the field in both directions.

## 14. RTL and LTR

Persian is RTL. English is LTR. Both are first-class. Direction is part of the component, not a later patch. Prefer logical properties: inline start and end, not physical left and right. URLs, email addresses, phone numbers, and code are isolated so they keep their own direction. Icons that imply direction mirror in RTL. Icons that depict an object do not mirror when mirroring would change their meaning. The internationalization library, phone-number numerals, and tabular figures stay Open.

## 15. Responsive behavior

Behavior is required across the documented viewport categories mobile, tablet, laptop, desktop, and large desktop. Those device labels are not the breakpoint definitions (OD-7). Breakpoints are semantic and layout-driven, from one shared source used by Company Website, Admin, Builder, and Storefront. Pixel values are Open. This note does not invent a pixel threshold. The viewport test list in the rules names mobile, tablet, and desktop, and the behavior categories also include laptop and large desktop. Both statements stand. This note does not pick a winner.

## 16. Token dependencies

Names are semantic and role-based (Decision 03 and OD-4). The approved shapes are `ref.{family}.{scale}`, `{family}.{role}.{variant}`, and `{component}.{property}.{variant}`. The full inventory, the file format, and the Tailwind mapping stay unresolved. This note does not invent a token identifier. Concrete identifiers for this component are Open / Needs Review. Components consume Semantic Tokens. They do not consume Reference Tokens directly (Decision 01). The families are Color, Typography, Spacing, Sizing, Radius, Border, Shadow, Opacity, Motion, and Z-index. Elevation is a usage concept, not a family. Breakpoints are a layout concern, not a family. Semantic color families are Text, Surface, Border, Icon, Action, and Feedback. Brand is not a seventh family. Feedback roles are success, warning, error, and info. Semantic spacing roles are inline, stack, inset, layout, and section. Which of those roles this component uses is Open / Needs Review. Core and Optional classification stays open (Decision 52 and Part VII). Light and dark must be representable. Whether both ship is Open. A Proposed color value is not promoted by being named here. This note does not name one.

## 17. Testing requirements

The checks in components.md section 22 apply when they can occur for this component: TypeScript, Persian RTL and English LTR, the viewport categories, loading, empty, and error where those conditions can occur, long text where the component shows text, and light and dark when both exist. Whether both themes ship is Open. The first end-to-end workflows are Open. Vitest, React Testing Library, and Playwright stay Proposed and are not installed by this note. A written specification is not evidence that the component works. A change to Text Input needs an impact look across Company Website, Admin, Builder, and Storefront. Catalog status stays Proposed. Design readiness stays Needs Review. This note does not mark the component Established.

## 18. Current structure

`packages/shared-ui` exports `TextInput`. The current props are required `label`, `value`, and `onChange`, optional `type` (`text` or `tel`, default `text`), optional `id`, optional `help`, `validationMessage`, `operationMessage`, `disabled`, `readOnly`, `loading`, and `name`. The control is a single-line input. `tel` chooses a telephone keypad. The component does not validate a phone pattern. The label is the shared `Label`, tied with `htmlFor` to the input id. A caller-supplied `id` is the same id, so another `Label` can name the field. Without `id`, the field generates one. It does not validate. The caller supplies any message. `validationMessage` sets `aria-invalid`. `operationMessage` is associated as text and does not set `aria-invalid`. `disabled` and `readOnly` are separate native states. `loading` sets `aria-busy` and does not call `onChange`. `dir="auto"` lets the value keep its own direction. These names are the structure in code. They are not an approved final API. No variant and no size are implemented.

No semantic token is consumed. The stylesheet sets `font: inherit` and reads `--jw-text-input-*` custom properties. A missing variable does not become a color. Reference tokens are not read. Hover, focus, and pressed use `:hover`, `:focus-visible`, and `:active`. Read-only and invalid read different properties. The user-agent outline is not removed. Color, size, and border are still unset.
