import { type ComponentType } from 'react'
import { PanelModulePage, type PanelBodyProps } from './PanelViews.tsx'
import { menuPageIds, type MenuPageId } from './sourcePages.ts'

/**
 * One registry for every area. A row is not permission.
 * module_id is not in the login response, so the id is module_code.
 * The app does not lazy-load modules, so each ready row holds its component directly.
 * The visible title comes from the selected area, not from this file.
 */

export type ModulePageProps = PanelBodyProps

export type ModuleDefinition = {
  code: string
  icon: string
  implemented: boolean
  Page: ComponentType<ModulePageProps> | null
  loadFailed: boolean
}

export type ModuleLoad =
  | { status: 'ready'; Page: ComponentType<ModulePageProps>; icon: string }
  | { status: 'unknown' }
  | { status: 'unimplemented' }
  | { status: 'failed' }

export type ModuleRegistry = {
  get(code: string): ModuleDefinition | null
  codes(): readonly string[]
}

const pageIcons: Record<MenuPageId, string> = {
  dashboard: '◫',
  stores: '🏬',
  users: '👥',
  accounting: '💳',
  modules: '🧩',
  assignments: '🔗',
  attributes: '🎨',
  notifications: '🔔',
  settings: '⚙',
}

function bind(code: MenuPageId): ComponentType<ModulePageProps> {
  return function RegisteredModulePage(props: ModulePageProps) {
    return <PanelModulePage {...props} moduleCode={code} />
  }
}

export function createModuleRegistry(definitions: readonly ModuleDefinition[]): ModuleRegistry {
  const map = new Map<string, ModuleDefinition>()
  for (const definition of definitions) {
    if (definition.code.trim() === '' || map.has(definition.code)) continue
    const ready = definition.implemented && definition.Page != null && !definition.loadFailed
    map.set(definition.code, {
      ...definition,
      implemented: ready,
      Page: ready ? definition.Page : null,
    })
  }
  return {
    get(code) {
      return map.get(code) ?? null
    },
    codes() {
      return [...map.keys()]
    },
  }
}

export const platformModuleRegistry = createModuleRegistry(
  menuPageIds.map((code) => ({
    code,
    icon: pageIcons[code],
    implemented: true,
    Page: bind(code),
    loadFailed: false,
  })),
)

export function loadModule(code: string, registry: ModuleRegistry = platformModuleRegistry): ModuleLoad {
  if (code.trim() === '') return { status: 'unknown' }
  const entry = registry.get(code)
  if (!entry) return { status: 'unknown' }
  if (entry.loadFailed) return { status: 'failed' }
  if (!entry.implemented || entry.Page == null) return { status: 'unimplemented' }
  return { status: 'ready', Page: entry.Page, icon: entry.icon }
}
