import type { LoginArea, LoginModule } from '../api/authLogin.ts'
import { PlatformPanel } from './PlatformPanel.tsx'
import { menuPageIds } from './sourcePages.ts'

const pageLabel: Partial<Record<(typeof menuPageIds)[number], string>> = {
  stores: 'فروشگاه‌ها',
  users: 'کاربران',
  accounting: 'حسابداری',
  modules: 'ماژول‌ها',
  assignments: 'تخصیص‌ها',
  attributes: 'اتریبیوت‌ها',
  notifications: 'اعلان‌ها',
  settings: 'تنظیمات',
}

/** Development-only. A query is not a session and it never calls login. */
export function samplePanelRequested(href: string, dev: boolean): boolean {
  if (!dev) return false
  try {
    return new URL(href, 'http://localhost').searchParams.get('sample-panel') === '1'
  } catch {
    return false
  }
}

export function samplePanelArea(): LoginArea {
  const modules: LoginModule[] = menuPageIds.flatMap((code) => {
    if (code === 'dashboard') return []
    return [{
      module_code: code,
      module_name: pageLabel[code] ?? code,
      parent_module_code: null,
      parent_module_name: null,
      is_title: false,
    }]
  })
  return {
    area_id: 0,
    area_code: 'platform_panel',
    area_name: 'نمونهٔ آزمایشی — بدون ورود',
    modules,
    menu_nodes: modules.map((item) => ({ ...item, display_only: true })),
    addresses: [],
  }
}

export function SamplePanelScreen() {
  return <PlatformPanel area={samplePanelArea()} experimental />
}
