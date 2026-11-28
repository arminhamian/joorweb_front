# Joorweb Design System — Approved Token Taxonomy Decisions

**Document type:** Authoritative Architecture Decision Record  
**Status:** Approved Baseline  
**Decisions:** 1–64  
**Execution Transition:** Decision 65 — Approved  
**Scope:** Enterprise-grade Joorweb Design System

---

## 1. Purpose and Authority

This document records the 64 approved architectural decisions governing the Joorweb Design System Token Taxonomy.

These decisions constitute the approved architectural baseline for implementation.

All implementation work, token definitions, theme configurations, Shared UI components, and design-system documentation must comply with this baseline.

### Interpretation Rules

- Approved architectural rules must not be silently changed.
- Suggested numerical values are not automatically final implementation values.
- Explicitly unresolved matters must remain unresolved until an implementation requirement necessitates a decision.
- Component-specific applicability must not be generalized into universal requirements.
- New architectural decisions must not be introduced merely to expand documentation.
- Any necessary change must be documented, justified, and explicitly approved by the owner.

---

# Part I — Token Architecture and Theme Foundation

## Decision 01 — Three-Layer Token Architecture

**Status: APPROVED**

The Token Taxonomy uses three layers:

1. Reference Tokens
2. Semantic Tokens
3. Component Tokens

Responsibilities:

- Reference Tokens represent raw design values.
- Semantic Tokens represent the meaning and role of design values.
- Component Tokens represent genuine component-specific requirements.

Dependency direction is one-way:

`Reference → Semantic → Component`

Rules:

- Circular dependencies are prohibited.
- Components must not consume Reference Tokens directly.
- Semantic Tokens are the primary public contract for consuming design values.
- Component Tokens are optional and primarily internal.
- Themes map Semantic Tokens to appropriate Reference Tokens.

## Decision 02 — Token Families

**Status: APPROVED**

The Token Taxonomy contains ten families:

1. Color
2. Typography
3. Spacing
4. Sizing
5. Radius
6. Border
7. Shadow
8. Opacity
9. Motion
10. Z-index

These families provide the common classification system across the Design System.

## Decision 03 — Naming Convention

**Status: APPROVED**

Token names use lowercase, dot-separated identifiers.

Reference:

`ref.{family}.{scale}`

Semantic:

`{family}.{role}.{variant}`

Component:

`{component}.{property}.{variant}`

Rules:

- Use lowercase dot-separated naming.
- Do not use kebab-case or snake_case.
- Token identifiers must be independent of their raw values.
- Names must express semantic roles rather than device-specific implementation details.
- Generic mobile/desktop naming must not be used as a substitute for semantic design roles.

## Decision 04 — Semantic Color Families

**Status: APPROVED**

Semantic Color is organized into six families:

- Text
- Surface
- Border
- Icon
- Action
- Feedback

Rules:

- Variants are introduced only when they represent independently meaningful roles.
- Action and Surface remain separate semantic concepts.
- Feedback must not communicate meaning through color alone.
- Semantic identifiers must represent the intended role, not a specific color value.

## Decision 05 — Color State Strategy

**Status: APPROVED**

General and reusable state colors belong in Semantic Tokens.

Component-specific state colors may belong in Component Tokens only when a genuine component-specific requirement exists.

Rules:

- Prefer reusable Semantic Tokens.
- Avoid duplicating semantic color definitions in components.
- Component Tokens must not become an alternative general-purpose color system.

## Decision 06 — Semantic Color Variant Vocabulary

**Status: APPROVED**

The approved vocabulary is:

**Text**
- primary
- secondary
- tertiary
- disabled
- inverse

**Surface**
- default
- subtle
- raised
- sunken
- inverse

**Border**
- default
- subtle
- strong
- focus
- disabled

**Icon**
- primary
- secondary
- tertiary
- disabled
- inverse

**Action**
- primary
- secondary
- tertiary
- destructive

**Feedback**
- success
- warning
- error
- info

These variants are an approved vocabulary, not a requirement that every theme or component must implement every variant.

Additional rules:

- Destructive represents action intent.
- Error represents an outcome or feedback condition.
- Primary Action represents a semantic role, not necessarily the brand color.
- Foreground, background, and border roles may be separately represented where necessary.

## Decision 07 — Light and Dark Theme Architecture

**Status: APPROVED**

Light and Dark Themes share identical Semantic Token identifiers.

Each Theme maps those identifiers to its own appropriate Reference Token values.

Rules:

- Semantic identifiers remain stable across Themes.
- Components consume Semantic Tokens only.
- Components must not detect or depend directly on the active Theme.
- Enterprise Themes follow the same contract.
- Component Tokens derive from Semantic Tokens.
- This decision does not establish the initial release schedule or shipping status of individual Themes.

## Decision 08 — Enterprise Theme Customization

**Status: APPROVED**

Enterprise customers may customize:

- Reference Token values.
- Semantic-to-Reference mappings.

They may not:

- Delete or redefine core Semantic Token identifiers.
- Change the structure of the core Semantic contract.
- Break compatibility with Shared UI components.

Adding new Semantic Tokens must follow the official Design System governance process.

Enterprise customization must preserve compatibility and accessibility requirements.

## Decision 09 — Theme Inheritance

**Status: APPROVED**

Themes may inherit from parent Themes.

Examples include base Light, Dark, and Enterprise Theme configurations.

Rules:

- A child Theme overrides only the values it needs to change.
- Unspecified values are inherited from the parent.
- Inheritance chains must remain limited and acyclic.
- Circular Theme inheritance is prohibited.

## Decision 10 — Theme Resolution

**Status: APPROVED**

Theme resolution follows this order:

1. Child Theme override.
2. Parent Theme value.
3. Joorweb base Theme value.

Rules:

- Resolution must be deterministic.
- Missing or invalid required values must produce Build/Publish validation errors.
- Silent or arbitrary fallback values are prohibited.
- An invalid Theme must not be publishable.

## Decision 11 — Theme Validation

**Status: APPROVED**

Theme validation must cover:

- Required Semantic Token coverage.
- Token type compatibility.
- References to missing or deleted tokens.
- Circular references.
- Circular inheritance.
- Type-safe overrides.
- Traceable validation errors.

Validation errors must identify the affected token and relevant path.

Invalid Themes must be blocked from publishing.

---

# Part II — Token Layer Responsibilities and Governance

## Decision 12 — Layer Responsibility

**Status: APPROVED**

Each layer has a distinct responsibility:

**Reference**
- Stores raw design values.

**Semantic**
- Defines the meaning and intended role of values.

**Component**
- Defines genuine component-specific requirements.

Component Tokens are permitted only when Semantic Tokens cannot sufficiently express a documented component requirement.

They must not be introduced merely to shorten names or duplicate existing Semantic Tokens.

## Decision 13 — Reference Token Values

**Status: APPROVED**

Reference Tokens use stable scales and raw values.

Rules:

- Scale identifiers must remain independent of their underlying values.
- Values may be updated without changing the semantic meaning of the identifier.
- Reference Tokens are the foundation for Theme mappings.
- Raw values must not become the public contract for component implementation.

## Decision 14 — Semantic Token Values

**Status: APPROVED**

Semantic Tokens should preferably reference Reference Tokens or other appropriate Semantic Tokens.

Rules:

- Circular dependencies are prohibited.
- Semantic relationships must remain traceable.
- Direct raw values are permitted only as documented exceptions.
- Semantic Tokens must express meaning rather than duplicate raw-value catalogs.

## Decision 15 — Typography Families

**Status: APPROVED**

Typography includes five Reference Token families:

1. Font Family
2. Font Size
3. Font Weight
4. Line Height
5. Letter Spacing

Semantic Typography may compose multiple typography properties into a meaningful role.

Rules:

- Persian and English must be supported.
- Typography must not be unnecessarily hardcoded in components.
- Language compatibility must be considered in font selection and rendering.

## Decision 16 — Spacing and Sizing Independence

**Status: APPROVED**

Spacing and Sizing are independent token families.

**Spacing** defines distances and layout gaps.

**Sizing** defines dimensions such as width, height, and component dimensions.

Rules:

- Both families use centralized scales.
- Arbitrary values must be restricted.
- A spacing value must not be used as a substitute for a sizing role merely because their numeric values match.

## Decision 17 — Radius, Border, and Shadow Independence

**Status: APPROVED**

Radius, Border, and Shadow remain separate families.

Rules:

- Radius defines corner geometry.
- Border defines boundary properties.
- Shadow defines depth and elevation.
- Border Color references the Color family.
- Shadow must not replace essential border information.
- Theme-aware values must be supported.

## Decision 18 — Opacity, Motion, and Z-index Independence

**Status: APPROVED**

These are independent token families.

Motion includes:

- Duration
- Easing
- Delay

Rules:

- Reduced Motion must be supported.
- Z-index roles must be centralized.
- Opacity must use a controlled scale.
- Motion behavior must remain consistent across components.

## Decision 19 — Theme Awareness Across Semantic Families

**Status: APPROVED**

All Semantic Token families are Theme-aware.

Rules:

- Semantic roles remain stable across Themes.
- Theme-specific values may differ.
- Component contracts remain independent of Theme implementation.
- Semantic Tokens must be consumed according to their intended component roles.

## Decision 20 — State Token Strategy

**Status: APPROVED**

General state tokens belong in the Semantic layer.

Component-specific state tokens are permitted only when justified by an actual component requirement.

Rules:

- Not every state affects every component.
- Components must consume only the tokens relevant to their applicable states.
- Duplicate state definitions must be avoided.
- State applicability must be documented at the component level.

## Decision 21 — Alias and Dependency Traceability

**Status: APPROVED**

Token aliases and resolution relationships must be:

- Traceable.
- Deterministic.
- Acyclic.

Changes and removals must include dependency analysis.

The system must be able to identify which Semantic Tokens, Component Tokens, Themes, and components depend on an affected token.

## Decision 22 — Accessibility Requirements

**Status: APPROVED**

Semantic Color combinations and important Text/Surface combinations must be evaluated for contrast.

WCAG 2.2 AA is the target accessibility standard.

Rules:

- Color must not be the sole carrier of important meaning.
- Feedback states must have non-color semantic cues.
- Focus and interaction states must remain perceivable.
- Token validation should support accessibility evaluation.

This decision establishes an accessibility target, not an automatic claim of WCAG conformance.

## Decision 23 — Token Lifecycle

**Status: APPROVED**

Token lifecycle:

`Proposed → Active → Deprecated → Removed`

Rules:

- Replacements must be identified.
- Migration guidance must be provided.
- Dependencies must be checked before removal.
- Breaking changes must follow versioning rules.
- Deprecated tokens must not be silently removed.

## Decision 24 — Build and Runtime Architecture

**Status: APPROVED**

Token source data must be centralized and framework-independent.

The architecture must support:

- CSS Custom Properties output.
- Theme loading and replacement.
- Token resolution.
- Build-time validation.
- Runtime Theme consumption.

Invalid token definitions must be blocked through validation.

The token source must not be coupled to a specific frontend framework.

---

# Part III — Reference Token Catalog

## Decision 25 — Reference Color Scale

**Status: APPROVED**

Reference Color naming:

`ref.color.{palette}.{scale}`

A suggested scale is:

`50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950`

Rules:

- The scale is a reference vocabulary.
- 500 is a midpoint, not necessarily the brand color.
- Palette names and actual color values require separate implementation validation.
- Actual palette definitions are not finalized by this decision.

## Decision 26 — Reference Typography Scales

**Status: APPROVED**

Reference Typography naming:

- `ref.typography.font-family.*`
- `ref.typography.font-size.*`
- `ref.typography.font-weight.*`
- `ref.typography.line-height.*`
- `ref.typography.letter-spacing.*`

Suggested Font Size values:

`12, 14, 16, 18, 20, 24, 30, 36, 48, 60`

Suggested Font Weight values:

`300, 400, 500, 600, 700, 800`

Suggested Line Height values:

`1.0, 1.25, 1.5, 1.75`

Suggested Letter Spacing range:

`-0.04em` to `0.08em`

Rules:

- These are proposed reference values, not final validated font configurations.
- Actual font files require validation.
- Persian and English font compatibility must be evaluated before final implementation.

## Decision 27 — Reference Spacing Scale

**Status: APPROVED**

Reference Spacing naming:

`ref.spacing.{scale}`

Base unit:

`4px`

Suggested values:

`0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px`

Rules:

- The scale is centralized.
- Components must use approved scale values rather than scattered arbitrary spacing.
- Additional values require justification.

## Decision 28 — Reference Sizing Scale

**Status: APPROVED**

Sizing is independent from Spacing.

Rules:

- Sizing uses a centralized numeric scale.
- Common dimensions should generally align with multiples of 4px.
- Minimum and maximum constraints may be defined where necessary.
- Sizing must support component dimensions and layout requirements without conflating them with spacing.

## Decision 29 — Reference Radius Scale

**Status: APPROVED**

Suggested Radius values:

`0, 2, 4, 6, 8, 12, 16, 24, full`

`full` represents a fully rounded shape, with a suggested reference value of `9999px`.

These values form the approved scale proposal; final usage must follow component contracts.

## Decision 30 — Reference Border Scale

**Status: APPROVED**

Suggested Border Width values:

`0, 1, 2, 3, 4px`

Supported Border Styles:

- solid
- dashed
- dotted
- none

Rules:

- Border Color comes from the Color family.
- Border Width, Style, and Color remain distinct properties.

## Decision 31 — Reference Shadow Structure

**Status: APPROVED**

Shadow values are composed of:

- X
- Y
- Blur
- Spread
- Color

Rules:

- Multilayer shadows are supported.
- Shadow values must support Theme mapping.
- Shadow must represent depth rather than replace semantic borders or focus indicators.

## Decision 32 — Reference Opacity Scale

**Status: APPROVED**

Suggested Opacity values:

`0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100%`

Opacity values must be centrally managed.

## Decision 33 — Reference Motion Scales

**Status: APPROVED**

Suggested Duration values:

`0, 100, 150, 200, 300, 500, 700ms`

Supported Easing values:

- linear
- ease-in
- ease-out
- ease-in-out
- standard
- emphasized

Suggested Delay values:

`0, 50, 100, 150, 200, 300ms`

Reduced Motion support is mandatory.

These scales establish the reference vocabulary; component-specific motion behavior must use appropriate semantic roles.

## Decision 34 — Reference Z-index Scale

**Status: APPROVED**

Suggested values:

| Role | Value |
|---|---:|
| base | 0 |
| raised | 10 |
| dropdown | 100 |
| sticky | 200 |
| overlay | 300 |
| modal | 400 |
| popover | 500 |
| toast | 600 |
| tooltip | 700 |

These values are an approved baseline proposal requiring implementation validation.

Z-index roles must remain centralized and must account for stacking contexts.

---

# Part IV — Semantic Token Catalog

## Decision 35 — Semantic Text Color

**Status: APPROVED**

Semantic identifiers:

- `color.text.primary`
- `color.text.secondary`
- `color.text.tertiary`
- `color.text.disabled`
- `color.text.inverse`

These identifiers express text roles, not raw color values.

## Decision 36 — Semantic Surface Color

**Status: APPROVED**

Semantic identifiers:

- `color.surface.default`
- `color.surface.subtle`
- `color.surface.raised`
- `color.surface.sunken`
- `color.surface.inverse`

These identifiers express surface roles and must be mapped appropriately by each Theme.

## Decision 37 — Semantic Border Color

**Status: APPROVED**

Semantic identifiers:

- `color.border.default`
- `color.border.subtle`
- `color.border.strong`
- `color.border.focus`
- `color.border.disabled`

Border roles must remain independent of Border Width and Border Style.

## Decision 38 — Semantic Icon Color

**Status: APPROVED**

Semantic identifiers:

- `color.icon.primary`
- `color.icon.secondary`
- `color.icon.tertiary`
- `color.icon.disabled`
- `color.icon.inverse`

Icon color roles must remain consistent with the semantic meaning of the surrounding interface.

## Decision 39 — Semantic Action Color

**Status: APPROVED**

Semantic identifiers:

- `color.action.primary`
- `color.action.secondary`
- `color.action.tertiary`
- `color.action.destructive`

Where necessary, Action roles may separately define:

- Background
- Foreground
- Border

Rules:

- Destructive represents action intent.
- Destructive is not an Error state.
- Primary is a semantic action role, not a synonym for brand color.

## Decision 40 — Semantic Feedback Color

**Status: APPROVED**

Semantic identifiers:

- `color.feedback.success`
- `color.feedback.warning`
- `color.feedback.error`
- `color.feedback.info`

Where necessary, each Feedback role may define:

- Foreground
- Background
- Border

Feedback meaning must never rely exclusively on color.

## Decision 41 — Semantic Typography Roles

**Status: APPROVED**

Semantic Typography families:

- display
- heading
- body
- label
- caption
- code

A Semantic Typography Token may combine:

- Font Family
- Font Size
- Font Weight
- Line Height
- Letter Spacing

Rules:

- Semantic Typography must be language-independent.
- Persian and English must both be supported.
- Components must consume typography roles instead of unnecessarily hardcoding values.

## Decision 42 — Semantic Spacing Roles

**Status: APPROVED**

Semantic Spacing families:

- inline
- stack
- inset
- layout
- section

Rules:

- Inline spacing follows writing direction.
- Left/right-specific identifiers should be avoided where direction-independent semantics are possible.
- Semantic spacing expresses layout relationships, not arbitrary numeric values.

## Decision 43 — Semantic Sizing Roles

**Status: APPROVED**

Semantic Sizing families:

- icon
- control
- avatar
- container
- content

Rules:

- Sizing remains independent from Spacing.
- Sizing must support responsive layout requirements.
- Components consume sizing roles appropriate to their contracts.

## Decision 44 — Semantic Radius Roles

**Status: APPROVED**

Semantic Radius roles:

- `surface.default`
- `surface.raised`
- `control.default`
- `control.compact`
- `container.default`
- `overlay.default`
- `full`

These roles express geometry according to the intended interface element.

## Decision 45 — Semantic Border Roles

**Status: APPROVED**

Semantic Border roles:

**Width**
- default
- strong
- focus

**Style**
- default
- emphasis

Rules:

- Border Color is sourced from Semantic Color.
- Border properties remain semantically distinct.

## Decision 46 — Semantic Shadow Roles

**Status: APPROVED**

Semantic Shadow roles:

- `surface.default`
- `surface.raised`
- `overlay.default`
- `overlay.emphasis`
- `focus`

Rules:

- Shadow represents depth and elevation.
- Shadow must not be the sole focus indicator.
- Theme-aware shadow mapping must be supported.

## Decision 47 — Semantic Opacity Roles

**Status: APPROVED**

Semantic Opacity roles:

- disabled
- overlay
- scrim
- decorative

Opacity must be applied according to the semantic purpose of the element.

## Decision 48 — Semantic Motion Roles

**Status: APPROVED**

Semantic Motion roles:

**Duration**
- instant
- fast
- normal
- slow

**Easing**
- standard
- emphasized
- exit

**Delay**
- none
- short
- normal

Reduced Motion must be respected when resolving and applying motion behavior.

## Decision 49 — Semantic Z-index Roles

**Status: APPROVED**

Semantic Z-index roles:

- base
- raised
- dropdown
- sticky
- overlay
- modal
- popover
- toast
- tooltip

Rules:

- These roles form a shared stacking contract.
- Implementation must account for CSS stacking contexts.
- Components must not introduce arbitrary uncontrolled z-index values.

## Decision 50 — Semantic State Mapping

**Status: APPROVED**

State tokens provide general reusable guidance.

Rules:

- Not every token applies to every component.
- Component-specific applicability must be documented.
- Components must consume only the semantic tokens needed by their actual state behavior.
- State mapping must not create unnecessary token combinations.

## Decision 51 — Semantic Token Composition

**Status: APPROVED**

Semantic Token composition is permitted.

Rules:

- Simple and compound semantic definitions may be used.
- Dependencies must remain acyclic.
- Components consume Semantic Tokens.
- Components must not redefine or alter the shared Semantic contract.

## Decision 52 — Core and Optional Semantic Tokens

**Status: APPROVED**

Semantic Token families may distinguish between:

- Core
- Optional

Rules:

- Core tokens form part of the base Design System contract.
- Themes must not remove Core tokens.
- Components do not need to consume every token.
- Validation must check required token coverage.

The exact Core/Optional classification remains unresolved and requires a separate implementation decision.

## Decision 53 — Semantic Theme Mapping

**Status: APPROVED**

Semantic Token identifiers remain stable across Themes.

Rules:

- Themes change values and Reference mappings, not semantic meanings.
- Mapping must be validated and traceable.
- Light, Dark, and Enterprise Theme mappings must follow the same contract.
- Theme changes must not require component-level Theme detection.

---

# Part V — Component Token Architecture

## Decision 54 — Component Token Necessity

**Status: APPROVED**

Component Tokens are permitted only when a real, documented component-specific requirement cannot be sufficiently represented by Semantic Tokens.

Rules:

- Semantic First.
- No duplication of existing Semantic Tokens.
- No Component Tokens merely for shorter naming.
- Component Tokens must have a documented reason for existence.

## Decision 55 — Component Token Naming

**Status: APPROVED**

Component Token naming:

`{component}.{property}.{variant}`

Rules:

- Lowercase dot-separated naming.
- Component identifiers must match the official component catalog.
- Raw values must not be embedded in token identifiers.
- Property and variant names must express their actual purpose.

## Decision 56 — Component Token Ownership

**Status: APPROVED**

Each Component Token belongs to exactly one component.

Rules:

- Other components must not directly consume another component's Component Tokens.
- Shared needs belong in Semantic Tokens.
- Component ownership must remain explicit and traceable.

## Decision 57 — Semantic First Consumption

**Status: APPROVED**

Components consume Semantic Tokens by default.

Component Tokens are permitted only for genuine component-specific needs and must derive from Semantic Tokens.

Rules:

- Direct Reference Token consumption by components is prohibited.
- Component Tokens must not bypass the Semantic layer.
- Existing shared semantic roles must be reused.

## Decision 58 — Component Variant Contract

**Status: APPROVED**

Official component variants must use semantic token roles.

Rules:

- Avoid unnecessary combination-specific tokens.
- Action intent and visual weight remain separate concepts.
- Destructive is an action intent, not a Button Weight.
- Button weights remain Primary, Secondary, and Tertiary.
- Component variants must not introduce redundant semantic definitions.

## Decision 59 — Component Size Contract

**Status: APPROVED**

Components use Semantic Sizing and the shared size vocabulary:

`xs, sm, md, lg, xl`

Rules:

- Components are not required to support all five sizes.
- Actual dimensions are defined through tokens.
- Size vocabulary must remain consistent across applicable components.
- Component-specific size requirements must be documented.

## Decision 60 — Component State Contract

**Status: APPROVED**

Components support only states applicable to their actual behavior.

The approved semantic state vocabulary includes:

- Hover
- Focus
- Pressed
- Selected
- Loading
- Disabled
- Read-only
- Error
- Success

Rules:

- States are semantically independent.
- Their coexistence and applicability are component-specific.
- Validation Error is distinct from Operation/System Error.
- Loading, Disabled, and Read-only remain independent concepts.
- No universal state combination is imposed on every component.

## Decision 61 — Public and Internal Component Tokens

**Status: APPROVED**

Component Tokens are Internal by default.

A Component Token may become Public only when a documented requirement justifies it.

Rules:

- Public tokens require a clear compatibility contract.
- Internal tokens are not customer customization APIs.
- Public exposure must follow Design System governance and versioning rules.
- Internal tokens may change under controlled implementation evolution.

## Decision 62 — Slots and Subcomponents

**Status: APPROVED**

Slots and subcomponents must use Semantic Tokens according to their semantic roles.

Rules:

- Component Tokens may be introduced for genuine slot-specific requirements.
- Ownership must remain clear.
- Token definitions must not be coupled unnecessarily to internal DOM structure.
- Implementation details must not become public semantic contracts without justification.

## Decision 63 — Component Theme Compatibility

**Status: APPROVED**

Component Tokens must derive from Theme-aware Semantic Tokens.

Rules:

- Components must not detect the active Theme directly.
- Enterprise Theme compatibility must not require component code changes.
- Theme customization must preserve accessibility and component API contracts.
- Controlled overrides must not break component behavior.

## Decision 64 — Component Token Governance

**Status: APPROVED**

Every Component Token must follow governance requirements.

These include:

- Clear ownership.
- Documented purpose.
- Usage tracking.
- Duplicate prevention.
- Dependency analysis.
- Versioning for Public tokens.
- Dependency review before removal.
- Theme impact review.
- Accessibility impact review.

Adding or removing Component Tokens must follow the official Design System governance process.

---

# Part VI — Execution Transition

## Decision 65 — Freeze Architecture and Begin Execution

**Status: APPROVED**

The 64 approved Token Taxonomy decisions form the frozen architectural baseline.

The project transitions from architecture deliberation to implementation.

Approved execution rules:

1. Freeze the Token Taxonomy architecture based on decisions 1–64.
2. Stop expanding architecture discussions unless a genuine implementation blocker is discovered.
3. Complete remaining documentation alongside development.
4. Begin Shared UI implementation, starting with Token Foundation and Core components.
5. Begin actual page design and implementation without waiting for all 90 components to be completed.
6. Develop Backend/API work in parallel.
7. Keep unresolved decisions open until an actual implementation requirement necessitates resolution.

### Execution Principles

- Implementation progress takes priority over unnecessary documentation expansion.
- Documentation must support implementation, not delay it.
- Approved architectural decisions must be respected.
- Open decisions must not be silently converted into approved decisions.
- Component implementation must follow the established catalog and ownership rules.
- Shared UI must remain reusable across Joorweb applications.
- Page design and real implementation must begin incrementally.

### First Execution Priorities

1. Token source and schema.
2. Reference and Semantic Token implementation.
3. Theme resolution and validation.
4. CSS Custom Properties generation.
5. Shared UI foundations.
6. Core component implementation.
7. First real Joorweb page.
8. First end-to-end API integration.

**Decision 65 marks the official transition to execution.**

---

# Part VII — Explicitly Unresolved Matters

The following matters are not finalized merely by approving the architectural decisions above.

They must remain open until validated or required by implementation:

- Final color palettes and raw color values.
- Actual font files and Persian/English compatibility.
- Final typography rendering and weight validation.
- Exact breakpoint pixel values.
- Exact Core/Optional Semantic Token classification.
- Final per-component Props.
- Final per-component size applicability.
- Actual component-specific Token definitions.
- Form Field implementation/import dependency.
- Initial Light/Dark Theme delivery scope and schedule.
- Final numeric validation of suggested Reference scales.
- Actual component-specific state coexistence.
- Any unresolved component catalog decisions.

No implementation agent may silently treat these matters as approved.

---

# Part VIII — Governance and Change Control

This document is the authoritative record of the approved Token Taxonomy baseline.

Any future change must:

1. Identify the affected decision number.
2. Explain the concrete implementation or architectural reason.
3. Identify dependent tokens, components, Themes, and applications.
4. Assess accessibility and compatibility impact.
5. Propose a specific change.
6. Obtain explicit owner approval.
7. Update this document and relevant implementation specifications.

Approved decisions must not be changed merely to simplify implementation or documentation.

**End of Approved Token Taxonomy Baseline.**
