/**
 * Login contract, authLogin only. No field is inferred.
 *
 * Area.modules is the effective module list for that area. An empty list grants nothing.
 * Area.menu_nodes are display nodes, not execution permission.
 * Module.is_title true is a title and has no action.
 * MenuNode.display_only is layout metadata and is not read.
 * Area.addresses do not grant an operation.
 * Session has no operation permission.
 * The login operation says final operation control is separate, and it documents no field for it.
 */

export const permissionContract = {
  moduleMembership: 'Area.modules lists the effective modules of that area. An empty list grants nothing.',
  menuNodes: 'Area.menu_nodes are display nodes. They are not execution permission.',
  title: 'Module.is_title true is a title without an action.',
  displayOnly: 'MenuNode.display_only is layout only and is not read.',
  addresses: 'Area.addresses do not grant an operation.',
  operationPermission: 'No login field documents an operation permission. Operations are denied.',
} as const

export type ModuleRow = {
  module_code: string
  is_title: boolean
}

export type AreaInspection =
  | { ok: true; areaCode: string; modules: readonly ModuleRow[] }
  | { ok: false; reason: 'invalid-area' | 'incomplete' }

export type ModuleDecision = {
  allowed: boolean
  reason: 'allowed' | 'invalid-area' | 'incomplete' | 'no-modules' | 'absent-module' | 'title-only'
}

export type MenuDecision = {
  include: boolean
  /** Membership does not make a menu node a control. A page still needs the registry. */
  interactive: false
  kind: 'title' | 'module' | 'hidden'
  reason: 'title' | ModuleDecision['reason']
}

export type OperationDecision = {
  allowed: false
  reason: ModuleDecision['reason'] | 'no-operation-contract' | 'incomplete'
  /** Hiding or showing a control is not backend authorization. */
  displayOnly: true
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readModules(value: unknown): { ok: true; modules: ModuleRow[] } | { ok: false } {
  if (!Array.isArray(value)) return { ok: false }
  const modules: ModuleRow[] = []
  for (const row of value) {
    if (!isRecord(row)) return { ok: false }
    if (typeof row.module_code !== 'string' || row.module_code.trim() === '') return { ok: false }
    if (typeof row.is_title !== 'boolean') return { ok: false }
    modules.push({ module_code: row.module_code, is_title: row.is_title })
  }
  return { ok: true, modules }
}

/** One selected area. Other areas are not accepted and cannot leak in. */
export function inspectArea(area: unknown): AreaInspection {
  if (!isRecord(area)) return { ok: false, reason: 'invalid-area' }
  if (typeof area.area_code !== 'string' || area.area_code.trim() === '') return { ok: false, reason: 'invalid-area' }
  const modules = readModules(area.modules)
  if (!modules.ok) return { ok: false, reason: 'incomplete' }
  return { ok: true, areaCode: area.area_code, modules: modules.modules }
}

export function resolveModule(area: unknown, moduleCode: unknown): ModuleDecision {
  const inspected = inspectArea(area)
  if (!inspected.ok) return { allowed: false, reason: inspected.reason }
  if (typeof moduleCode !== 'string' || moduleCode.trim() === '') return { allowed: false, reason: 'incomplete' }
  if (inspected.modules.length === 0) return { allowed: false, reason: 'no-modules' }
  const rows = inspected.modules.filter((row) => row.module_code === moduleCode)
  if (rows.length === 0) return { allowed: false, reason: 'absent-module' }
  if (rows.every((row) => row.is_title)) return { allowed: false, reason: 'title-only' }
  return { allowed: true, reason: 'allowed' }
}

export function resolveMenuItem(area: unknown, node: unknown): MenuDecision {
  const inspected = inspectArea(area)
  if (!inspected.ok) return { include: false, interactive: false, kind: 'hidden', reason: inspected.reason }
  if (!isRecord(node) || typeof node.module_code !== 'string' || typeof node.is_title !== 'boolean') {
    return { include: false, interactive: false, kind: 'hidden', reason: 'incomplete' }
  }
  if (node.is_title) return { include: true, interactive: false, kind: 'title', reason: 'title' }
  const moduleDecision = resolveModule(area, node.module_code)
  if (!moduleDecision.allowed) {
    return { include: false, interactive: false, kind: 'hidden', reason: moduleDecision.reason }
  }
  return { include: true, interactive: false, kind: 'module', reason: 'allowed' }
}

/** Separate from module visibility. There is no documented operation grant, so this stays denied. */
export function resolveOperation(area: unknown, moduleCode: unknown, operation: unknown): OperationDecision {
  if (typeof operation !== 'string' || operation.trim() === '') {
    return { allowed: false, reason: 'incomplete', displayOnly: true }
  }
  const moduleDecision = resolveModule(area, moduleCode)
  if (!moduleDecision.allowed) return { allowed: false, reason: moduleDecision.reason, displayOnly: true }
  return { allowed: false, reason: 'no-operation-contract', displayOnly: true }
}
