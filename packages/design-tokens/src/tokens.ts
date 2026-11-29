// Approved swatches only. Numeric ramps and semantic role mappings are not implied.

export const tokenLayerOrder = ["reference", "semantic", "component"] as const

export type TokenLayer = (typeof tokenLayerOrder)[number]

export const referenceColorTokens = [
  {
    layer: "reference",
    name: "ref.color.navy",
    palette: "navy",
    scale: null,
    value: "#101B35",
  },
  {
    layer: "reference",
    name: "ref.color.primary",
    palette: "primary",
    scale: null,
    value: "#2563EB",
  },
  {
    layer: "reference",
    name: "ref.color.accent",
    palette: "accent",
    scale: null,
    value: "#06B6D4",
  },
  {
    layer: "reference",
    name: "ref.color.light.background",
    palette: "light",
    scale: "background",
    value: "#F1F5F9",
  },
  {
    layer: "reference",
    name: "ref.color.white",
    palette: "white",
    scale: null,
    value: "#FFFFFF",
  },
] as const

export type ReferenceColorName = (typeof referenceColorTokens)[number]["name"]

export interface ReferenceColorToken {
  readonly layer: "reference"
  readonly name: ReferenceColorName
  readonly palette: (typeof referenceColorTokens)[number]["palette"]
  /** Decision 25 scale segment. Null means no ramp step is approved. */
  readonly scale: (typeof referenceColorTokens)[number]["scale"]
  readonly value: (typeof referenceColorTokens)[number]["value"]
}

/** Decision 35–40 identifiers. Names only; none is assigned a value or a reference mapping here. */
export const semanticColorIds = [
  "color.text.primary",
  "color.text.secondary",
  "color.text.tertiary",
  "color.text.disabled",
  "color.text.inverse",
  "color.surface.default",
  "color.surface.subtle",
  "color.surface.raised",
  "color.surface.sunken",
  "color.surface.inverse",
  "color.border.default",
  "color.border.subtle",
  "color.border.strong",
  "color.border.focus",
  "color.border.disabled",
  "color.icon.primary",
  "color.icon.secondary",
  "color.icon.tertiary",
  "color.icon.disabled",
  "color.icon.inverse",
  "color.action.primary",
  "color.action.secondary",
  "color.action.tertiary",
  "color.action.destructive",
  "color.feedback.success",
  "color.feedback.warning",
  "color.feedback.error",
  "color.feedback.info",
] as const

export type SemanticColorName = (typeof semanticColorIds)[number]

export interface SemanticToken {
  readonly layer: "semantic"
  readonly name: SemanticColorName
  readonly alias: ReferenceColorName | SemanticColorName
}

export interface ComponentToken {
  readonly layer: "component"
  readonly name: `${string}.${string}.${string}`
  readonly alias: SemanticColorName | `${string}.${string}.${string}`
}

/** No Decision 35–40 role is unambiguous for the five approved hexes. */
export const semanticTokens: readonly SemanticToken[] = []

/** No documented component-specific requirement. Components do not alias reference tokens. */
export const componentTokens: readonly ComponentToken[] = []

export type DesignToken = ReferenceColorToken | SemanticToken | ComponentToken

export const designTokens: readonly DesignToken[] = [
  ...referenceColorTokens,
  ...semanticTokens,
  ...componentTokens,
]

export const unresolvedTokenItems = [
  {
    id: "reference-color-numeric-scale",
    detail:
      "Decision 25 steps 50–950 are not used. Navy, primary, accent, and white have no approved scale segment. Light background uses the given words light.background, not a ramp step.",
  },
  {
    id: "semantic-color-mapping",
    detail:
      "Navy, primary, accent, light background, and white do not each match one Decision 35–40 identifier. Primary is not mapped to color.action.primary (Decision 39). Accent is not a Decision 06 role. Light background is not encoded as a light-only semantic id (Decision 07).",
  },
  {
    id: "light-theme-semantic-map",
    detail:
      "Semantic identifiers stay stable across themes, and no light-theme reference mapping is unambiguous yet.",
  },
  {
    id: "dark-theme",
    detail: "No dark reference values or semantic mappings are defined.",
  },
  {
    id: "enterprise-theme",
    detail: "No enterprise reference values or semantic mappings are defined.",
  },
  {
    id: "component-tokens",
    detail:
      "Component tokens stay empty until a documented component requirement cannot be expressed by semantic tokens.",
  },
  {
    id: "typography",
    detail: "Decision 26 suggested type scales and font files are not defined.",
  },
  {
    id: "spacing",
    detail: "Decision 27 suggested spacing scale is not defined.",
  },
  {
    id: "sizing",
    detail: "No sizing values are defined.",
  },
  {
    id: "radius",
    detail: "Decision 29 suggested radius scale is not defined.",
  },
  {
    id: "border",
    detail: "Border width and style are not defined. Border color is unmapped.",
  },
  {
    id: "shadow",
    detail: "No shadow values are defined.",
  },
  {
    id: "opacity",
    detail: "No opacity values are defined.",
  },
  {
    id: "motion",
    detail: "No duration, easing, or delay values are defined.",
  },
  {
    id: "z-index",
    detail: "Decision 34 suggested stacking values are not defined.",
  },
  {
    id: "core-optional-classification",
    detail: "Decision 52 core versus optional classification is not decided.",
  },
  {
    id: "action-feedback-subroles",
    detail:
      "Decision 39 and 40 allow background, foreground, and border subroles where necessary. No such split is defined.",
  },
] as const
