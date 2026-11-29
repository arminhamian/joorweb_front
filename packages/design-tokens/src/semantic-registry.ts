import { semanticColorIds, type SemanticColorName } from "./tokens.ts"

const colorRoles = ["text", "surface", "border", "icon", "action", "feedback"] as const

type ColorRole = (typeof colorRoles)[number]

export interface SemanticRegistryRecord {
  readonly id: SemanticColorName
  readonly family: "color"
  readonly role: ColorRole
  readonly variant: string
  readonly valueType: "color"
  readonly mapping: null
  readonly value: null
  readonly status: "missing"
}

export interface SemanticRoleListing {
  readonly family: "color" | "typography" | "spacing" | "sizing" | "radius" | "border" | "shadow" | "opacity" | "motion" | "z-index"
  readonly decision: "39" | "40" | "41" | "42" | "43" | "44" | "45" | "46" | "47" | "48" | "49"
  readonly group: string | null
  readonly roles: readonly string[]
}

function isColorRole(value: string): value is ColorRole {
  return (colorRoles as readonly string[]).includes(value)
}

function registerColorId(id: SemanticColorName): SemanticRegistryRecord {
  const parts = id.split(".")
  const family = parts[0]
  const role = parts[1]
  const variant = parts[2]
  if (parts.length !== 3 || family !== "color" || role === undefined || variant === undefined || !isColorRole(role)) {
    throw new Error(`Decision 35–40 id cannot be registered: ${id}`)
  }
  return {
    id,
    family: "color",
    role,
    variant,
    valueType: "color",
    mapping: null,
    value: null,
    status: "missing",
  }
}

/** Decision 35–40 identifiers only. No reference mapping and no raw value. */
export const semanticRegistry: readonly SemanticRegistryRecord[] = semanticColorIds.map(registerColorId)

/**
 * Roles the taxonomy names without a final `{family}.{role}.{variant}` id.
 * These strings are not registry ids and are not token names.
 */
export const semanticRolesWithoutFinalId: readonly SemanticRoleListing[] = [
  {
    family: "color",
    decision: "39",
    group: "action",
    roles: ["background", "foreground", "border"],
  },
  {
    family: "color",
    decision: "40",
    group: "feedback",
    roles: ["background", "foreground", "border"],
  },
  {
    family: "typography",
    decision: "41",
    group: null,
    roles: ["display", "heading", "body", "label", "caption", "code"],
  },
  {
    family: "spacing",
    decision: "42",
    group: null,
    roles: ["inline", "stack", "inset", "layout", "section"],
  },
  {
    family: "sizing",
    decision: "43",
    group: null,
    roles: ["icon", "control", "avatar", "container", "content"],
  },
  {
    family: "radius",
    decision: "44",
    group: null,
    roles: [
      "surface.default",
      "surface.raised",
      "control.default",
      "control.compact",
      "container.default",
      "overlay.default",
      "full",
    ],
  },
  {
    family: "border",
    decision: "45",
    group: "width",
    roles: ["default", "strong", "focus"],
  },
  {
    family: "border",
    decision: "45",
    group: "style",
    roles: ["default", "emphasis"],
  },
  {
    family: "shadow",
    decision: "46",
    group: null,
    roles: ["surface.default", "surface.raised", "overlay.default", "overlay.emphasis", "focus"],
  },
  {
    family: "opacity",
    decision: "47",
    group: null,
    roles: ["disabled", "overlay", "scrim", "decorative"],
  },
  {
    family: "motion",
    decision: "48",
    group: "duration",
    roles: ["instant", "fast", "normal", "slow"],
  },
  {
    family: "motion",
    decision: "48",
    group: "easing",
    roles: ["standard", "emphasized", "exit"],
  },
  {
    family: "motion",
    decision: "48",
    group: "delay",
    roles: ["none", "short", "normal"],
  },
  {
    family: "z-index",
    decision: "49",
    group: null,
    roles: ["base", "raised", "dropdown", "sticky", "overlay", "modal", "popover", "toast", "tooltip"],
  },
]
