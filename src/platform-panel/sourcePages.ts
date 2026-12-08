/** Pages that exist in the static platform panel. Detail screens need an id and are not menu links. */
export const menuPageIds = [
  'dashboard',
  'stores',
  'users',
  'accounting',
  'modules',
  'assignments',
  'attributes',
  'notifications',
  'settings',
] as const

export type MenuPageId = (typeof menuPageIds)[number]

/** Visible names for pages this app already implements. These are not API fields. */
export const menuPageLabels: Record<MenuPageId, string> = {
  dashboard: 'داشبورد',
  stores: 'فروشگاه‌ها',
  users: 'کاربران',
  accounting: 'حسابداری',
  modules: 'ماژول‌ها',
  assignments: 'تخصیص‌ها',
  attributes: 'اتریبیوت‌ها',
  notifications: 'اعلان‌ها',
  settings: 'تنظیمات',
}

export type PanelTarget =
  | { page: 'dashboard' }
  | { page: 'stores' }
  | { page: 'store'; id: number }
  | { page: 'store'; storeId: string; storeTypeCode: string }
  | { page: 'store'; storeId: string }
  | { page: 'users' }
  | { page: 'user'; id: number }
  | { page: 'accounting' }
  | { page: 'modules' }
  | { page: 'assignments' }
  | { page: 'attributes' }
  | { page: 'notifications' }
  | { page: 'settings' }

const menuPages = new Set<string>(menuPageIds)

/** A module code opens a page only when the static panel already has that screen. */
export function menuPageForModule(moduleCode: string): MenuPageId | null {
  if (moduleCode === 'dashboard') return null
  return menuPages.has(moduleCode) ? (moduleCode as MenuPageId) : null
}

export function moduleCodeForTarget(target: PanelTarget): MenuPageId {
  if (target.page === 'store') return 'stores'
  if (target.page === 'user') return 'users'
  return target.page
}

export function targetForMenuPage(page: MenuPageId): PanelTarget {
  switch (page) {
    case 'dashboard':
      return { page: 'dashboard' }
    case 'stores':
      return { page: 'stores' }
    case 'users':
      return { page: 'users' }
    case 'accounting':
      return { page: 'accounting' }
    case 'modules':
      return { page: 'modules' }
    case 'assignments':
      return { page: 'assignments' }
    case 'attributes':
      return { page: 'attributes' }
    case 'notifications':
      return { page: 'notifications' }
    case 'settings':
      return { page: 'settings' }
    default: {
      const unreachable: never = page
      return unreachable
    }
  }
}
