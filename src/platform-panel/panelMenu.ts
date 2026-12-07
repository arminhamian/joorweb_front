import type { LoginMenuNode, LoginModule } from '../api/authLogin.ts'
import { loadModule, platformModuleRegistry, type ModuleRegistry } from './moduleRegistry.tsx'
import { inspectArea } from './permissionResolution.ts'
import { menuPageForModule, menuPageLabels, type MenuPageId } from './sourcePages.ts'

/**
 * display_only is layout metadata from the parser. It is not read.
 * is_title is structural. It does not decide a click.
 * A node with visible children toggles. A childless allowed node opens its registry page.
 * A childless node with no page stays in the menu and does not open. An unallowed node is omitted.
 * A group whose children are all omitted is omitted with them.
 */
export const displayOnlyDoesNotDecideAction =
  'display_only is true on group titles and on operational nodes, so the menu does not use it to open or hide a page.'

export type MenuItem = {
  code: string
  label: string
  isTitle: boolean
  parentCode: string | null
  page: MenuPageId | null
  children: MenuItem[]
}

export type BuiltMenu = {
  dashboard: { code: 'dashboard'; label: 'داشبورد'; page: 'dashboard' }
  items: MenuItem[]
}

export const fixedDashboard: BuiltMenu['dashboard'] = {
  code: 'dashboard',
  label: 'داشبورد',
  page: 'dashboard',
}

function itemFrom(
  node: Pick<LoginModule, 'module_code' | 'module_name' | 'parent_module_code'>,
  isTitle: boolean,
  page: MenuPageId | null,
): MenuItem {
  return {
    code: node.module_code,
    label: node.module_name,
    isTitle,
    parentCode: node.parent_module_code,
    page,
    children: [],
  }
}

type Draft = MenuItem & { menuChildCount: number }

/** Membership in Area.modules. is_title does not remove a module from this list. */
export function moduleIsListed(area: unknown, moduleCode: string): boolean {
  const inspected = inspectArea(area)
  if (!inspected.ok || moduleCode.trim() === '') return false
  return inspected.modules.some((row) => row.module_code === moduleCode)
}

function menuNode(value: unknown): Pick<LoginMenuNode, 'module_code' | 'module_name' | 'parent_module_code' | 'is_title'> | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null
  const node = value as Record<string, unknown>
  if (typeof node.module_code !== 'string' || typeof node.module_name !== 'string' || typeof node.is_title !== 'boolean') return null
  if (node.parent_module_code !== null && typeof node.parent_module_code !== 'string') return null
  return {
    module_code: node.module_code,
    module_name: node.module_name,
    parent_module_code: node.parent_module_code,
    is_title: node.is_title,
  }
}

function pageFor(code: string, registry: ModuleRegistry): MenuPageId | null {
  const loaded = loadModule(code, registry)
  if (loaded.status !== 'ready') return null
  return menuPageForModule(code)
}

function asItem(item: Draft, page: MenuPageId | null, children: MenuItem[]): MenuItem {
  return {
    code: item.code,
    label: item.label,
    isTitle: item.isTitle,
    parentCode: item.parentCode,
    page,
    children,
  }
}

/** A group whose children are all omitted is dropped. A listed leaf stays. */
function visibleItems(items: readonly Draft[]): MenuItem[] {
  const visible: MenuItem[] = []
  for (const item of items) {
    const children = visibleItems(item.children as Draft[])
    if (item.menuChildCount > 0) {
      if (children.length === 0) continue
      visible.push(asItem(item, null, children))
      continue
    }
    visible.push(asItem(item, item.page, []))
  }
  return visible
}

/**
 * Children make a group. Permission and the registry decide a childless item.
 * is_title and display_only are not consulted.
 */
export function buildPlatformMenu(area: unknown, registry: ModuleRegistry = platformModuleRegistry): BuiltMenu {
  const inspected = inspectArea(area)
  const menuNodes = typeof area === 'object' && area !== null && !Array.isArray(area)
    ? (area as { menu_nodes?: unknown }).menu_nodes
    : undefined
  if (!inspected.ok || !Array.isArray(menuNodes)) return { dashboard: fixedDashboard, items: [] }
  const parsed = menuNodes.flatMap((value) => {
    const node = menuNode(value)
    if (!node || node.module_code === fixedDashboard.code) return []
    return [node]
  })
  const menuChildCount = new Map<string, number>()
  for (const node of parsed) {
    if (node.parent_module_code == null) continue
    menuChildCount.set(node.parent_module_code, (menuChildCount.get(node.parent_module_code) ?? 0) + 1)
  }
  const listed = new Set(inspected.modules.map((row) => row.module_code))
  const drafts: Draft[] = []
  for (const node of parsed) {
    if (!listed.has(node.module_code)) continue
    drafts.push({
      ...itemFrom(node, node.is_title, pageFor(node.module_code, registry)),
      menuChildCount: menuChildCount.get(node.module_code) ?? 0,
    })
  }

  const byCode = new Map(drafts.map((item) => [item.code, item]))
  const roots: Draft[] = []
  for (const item of drafts) {
    const parent = item.parentCode == null ? undefined : byCode.get(item.parentCode)
    if (parent && parent !== item) parent.children.push(item)
    else roots.push(item)
  }
  return { dashboard: fixedDashboard, items: visibleItems(roots) }
}

/**
 * Implemented registry pages only. Area.modules and menu_nodes are not read.
 * The registry has no parent links, so each implemented page is its own control.
 */
export function buildRegistryMenu(registry: ModuleRegistry = platformModuleRegistry): BuiltMenu {
  const items: MenuItem[] = []
  for (const code of registry.codes()) {
    if (code === fixedDashboard.code) continue
    const page = pageFor(code, registry)
    if (page == null || !(page in menuPageLabels)) continue
    items.push({
      code,
      label: menuPageLabels[page],
      isTitle: false,
      parentCode: null,
      page,
      children: [],
    })
  }
  return { dashboard: fixedDashboard, items }
}

export function flattenMenu(items: readonly MenuItem[]): MenuItem[] {
  return items.flatMap((item) => [item, ...flattenMenu(item.children)])
}
