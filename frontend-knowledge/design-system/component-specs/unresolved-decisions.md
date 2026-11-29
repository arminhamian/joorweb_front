# Owner decision register

This file is the owner-decision register for the component specification library. It records OD-1 through OD-8. It does not merge them into Decisions 01–64 or Decision 65, and it does not renumber them. Those decisions stay in [approved-decisions.md](../token-taxonomy/approved-decisions.md).

Nothing in this register promotes a catalog row to Approved or Established. Design readiness of every specification stays Needs Review. Open rows stay Open.

## OD-1

Do not add an Icon catalog row. Lucide React is used only through a Shared UI Icon abstraction.

Recorded. This is not a new approval of an Icon component. A future catalog row is not approved. The abstraction's props stay unresolved. The glyph source stays Open. A wrapper exists at `packages/shared-ui/src/components/icon`. It does not import `lucide-react`. That package is not a dependency. Optional `children` can show a graphic the caller supplies. The wrapper does not choose or draw a library glyph. The wrapper's `name` prop is not an approved API. The unresolved choices are a caller-supplied graphic, a drawing set owned by Shared UI, or an external library used only inside the wrapper. None of those choices is selected here. The catalog sentence that names Lucide is not an instruction to install it.

## OD-2

Form Field may compose Validation Message. Composition is optional. A field is valid without Validation Message. Form Field does not own validation logic. There is no mandatory import.

Recorded. The implementation import stays unresolved. A mutual import must not be invented.

## OD-3

Nine states are independent: Hover, Focus, Pressed, Selected, Loading, Disabled, Read-only, Error, and Success. Applicability and coexistence are per component. They are not universal. Control or validation Error is distinct from operation or system Error. Both historical state lists stay. No winner is chosen.

Recorded. A combination that a component note does not state is not approved. No full matrix is invented.

## OD-4

Semantic role-based names. Decision 03 shapes are the approved naming. The full inventory, the file format, and the Tailwind mapping stay unresolved. No taxonomy is invented beyond the baseline.

Recorded. Decision 03 is not re-approved here. It already stands in the token taxonomy. Exact identifiers for each component stay Open / Needs Review.

## OD-5

Prop rules only. No component's final props API is decided.

Recorded. Rules are single responsibility, consistent naming, no ambiguous overloaded booleans, a distinction between general and component-specific props, type safety, and only necessary props. Exact prop names stay Open / Needs Review.

## OD-6

Sizes are xs, sm, md, lg, and xl. Not all five are required. Pixels are unresolved.

Recorded. Which names each component uses stay Open / Needs Review. No pixel size is approved.

## OD-7

Breakpoints are semantic and layout-driven, from one shared source. Pixels are Open. Device labels are not the definitions.

Recorded. Company Website, Admin, Builder, and Storefront share that source when the pixels exist. The pixels do not exist yet. The five behavior-category labels stay labels. They are not the definitions. The viewport test-list conflict stays unresolved.

## OD-8

Button and Icon Button share one font-weight token. Destructive does not change it. 500 is a proposal only, not a final value. Persian and English compatibility is pending.

Recorded. The shared token is not a hardcoded number. The numeric value is Open / Needs Review. This is not an approval of 500.

## Still open

These items stay open. This register does not decide them. Part VII of the token taxonomy and components.md section 23 remain in force.

- Final color palettes and raw color values.
- Actual font files and Persian and English compatibility.
- Final typography rendering and weight validation.
- Exact breakpoint pixel values.
- Exact Core and Optional semantic token classification.
- Final per-component props.
- Final per-component size applicability.
- Actual component-specific token definitions.
- The Form Field implementation import.
- Initial light and dark delivery scope.
- Final numeric validation of suggested reference scales.
- Actual component-specific state coexistence.
- Every catalog row marked Open, including Human Handoff at Scope Open and Status Open.
- File format and the Tailwind mapping.
- The calendar, the currency, numeral formatting, and the icon library beyond the OD-1 constraint.
- Table and chart libraries. TanStack Table and Apache ECharts stay Proposed and are not dependencies.
- No catalog row is Approved. None is Established.
