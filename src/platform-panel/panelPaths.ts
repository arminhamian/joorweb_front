import type { PanelTarget } from './sourcePages.ts'

const typeCode = /^[A-Za-z][A-Za-z0-9_-]{0,31}$/
const userIdPattern = /^[1-9][0-9]{0,18}$/

export const panelPaths = {
  login: '/login',
  dashboard: '/dashboard',
  stores: '/dashboard/stores',
  modules: '/dashboard/modules',
  users: '/dashboard/users',
  accounting: '/dashboard/accounting',
  assignments: '/dashboard/assignments',
  attributes: '/dashboard/attributes',
  notifications: '/dashboard/notifications',
  settings: '/dashboard/settings',
} as const

const sectionPaths: Record<string, string> = {
  dashboard: panelPaths.dashboard,
  stores: panelPaths.stores,
  modules: panelPaths.modules,
  users: panelPaths.users,
  accounting: panelPaths.accounting,
  assignments: panelPaths.assignments,
  attributes: panelPaths.attributes,
  notifications: panelPaths.notifications,
  settings: panelPaths.settings,
}

export type PanelLocation =
  | PanelTarget
  | { page: 'not-found' }

function normalize(pathname: string): string {
  if (pathname === '' || pathname === '/') return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function pathForTarget(target: PanelTarget, sample = false): string {
  const path = basePath(target)
  const params = new URLSearchParams()
  if (sample) params.set('sample-panel', '1')
  if (target.page === 'store' && 'storeTypeCode' in target) params.set('store_type_code', target.storeTypeCode)
  const query = params.toString()
  return query === '' ? path : `${path}?${query}`
}

function basePath(target: PanelTarget): string {
  switch (target.page) {
    case 'dashboard':
    case 'stores':
    case 'modules':
    case 'users':
    case 'accounting':
    case 'assignments':
    case 'attributes':
    case 'notifications':
    case 'settings':
      return sectionPaths[target.page]
    case 'store':
      if ('storeId' in target) return `${panelPaths.stores}/${encodeURIComponent(target.storeId)}`
      return `${panelPaths.stores}/${encodeURIComponent(String(target.id))}`
    case 'user':
      return `${panelPaths.users}/${encodeURIComponent(String(target.id))}`
    default: {
      const unreachable: never = target
      return unreachable
    }
  }
}

export function viewFromLocation(pathname: string, search: string): PanelLocation | null {
  const path = normalize(pathname)
  if (path === panelPaths.dashboard) return { page: 'dashboard' }
  if (path === panelPaths.stores) return { page: 'stores' }
  if (path === panelPaths.modules) return { page: 'modules' }
  if (path === panelPaths.users) return { page: 'users' }
  if (path === panelPaths.accounting) return { page: 'accounting' }
  if (path === panelPaths.assignments) return { page: 'assignments' }
  if (path === panelPaths.attributes) return { page: 'attributes' }
  if (path === panelPaths.notifications) return { page: 'notifications' }
  if (path === panelPaths.settings) return { page: 'settings' }
  const store = /^\/dashboard\/stores\/([^/]+)$/.exec(path)
  if (store) {
    const storeId = decodeURIComponent(store[1])
    if (storeId.trim() === '') return { page: 'not-found' }
    const type = new URLSearchParams(search).get('store_type_code')
    if (type && typeCode.test(type)) return { page: 'store', storeId, storeTypeCode: type }
    return { page: 'store', storeId }
  }
  const user = /^\/dashboard\/users\/([^/]+)$/.exec(path)
  if (user) {
    const raw = decodeURIComponent(user[1])
    if (!userIdPattern.test(raw)) return { page: 'not-found' }
    return { page: 'user', id: Number(raw) }
  }
  if (path === '/dashboard' || path.startsWith('/dashboard/')) return { page: 'not-found' }
  return null
}

/** A panel path from login state. Anything else is dropped. */
export function returnPath(state: unknown): string | null {
  if (typeof state !== 'object' || state === null || !('from' in state)) return null
  const from = (state as { from?: unknown }).from
  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//') || from.includes('\\') || from.includes('://')) return null
  let url: URL
  try {
    url = new URL(from, 'http://panel.local')
  } catch {
    return null
  }
  if (url.origin !== 'http://panel.local') return null
  const view = viewFromLocation(url.pathname, url.search)
  if (!view || view.page === 'not-found') return null
  return `${url.pathname}${url.search}`
}
