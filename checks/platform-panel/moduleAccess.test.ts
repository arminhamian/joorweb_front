import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { LoginArea, LoginMenuNode, LoginModule } from '../../src/api/authLogin.ts'

const browser = new Window({ url: 'https://panel.joorweb.com/', width: 1280, height: 900 })
for (const [name, value] of Object.entries({
  window: browser,
  document: browser.document,
  HTMLElement: browser.HTMLElement,
  Element: browser.Element,
  Node: browser.Node,
  DocumentFragment: browser.DocumentFragment,
  MutationObserver: browser.MutationObserver,
  getComputedStyle: browser.getComputedStyle.bind(browser),
  sessionStorage: browser.sessionStorage,
  localStorage: browser.localStorage,
  IS_REACT_ACT_ENVIRONMENT: true,
})) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
}

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { createModuleRegistry, loadModule, platformModuleRegistry } = await import('../../src/platform-panel/moduleRegistry.tsx')
const { buildPlatformMenu, flattenMenu } = await import('../../src/platform-panel/panelMenu.ts')
const { inspectArea, permissionContract, resolveMenuItem, resolveModule, resolveOperation } = await import('../../src/platform-panel/permissionResolution.ts')
const { selectLoginArea } = await import('../../src/platform-panel/selectLoginArea.ts')
const { submitPanelLogin } = await import('../../src/panel-login/login.ts')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')

const token = 'a'.repeat(64)

function moduleRow(code: string, name: string, parent: string | null, title: boolean): LoginModule {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: parent,
    parent_module_name: parent,
    is_title: title,
  }
}

function node(code: string, name: string, parent: string | null, title: boolean): LoginMenuNode {
  return { ...moduleRow(code, name, parent, title), display_only: true }
}

function area(code: string, name: string, modules: LoginModule[], menu: LoginMenuNode[]): LoginArea {
  return {
    area_id: code.length,
    area_code: code,
    area_name: name,
    modules,
    menu_nodes: menu,
    addresses: [],
  }
}

const platform = area(
  'platform_panel',
  'پنل پلتفرم',
  [
    moduleRow('attributes', 'اتریبیوت‌ها', null, true),
    moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
    moduleRow('stores', 'فروشگاه‌ها', null, false),
  ],
  [
    node('attributes', 'اتریبیوت‌ها', null, true),
    node('attribute_add', 'افزودن ویژگی', 'attributes', false),
    node('stores', 'فروشگاه‌ها', null, false),
  ],
)

const usersArea = area(
  'store_panel',
  'پنل فروشگاه',
  [moduleRow('users', 'کاربران', null, false)],
  [node('users', 'کاربران', null, false)],
)

function labels(menu = buildPlatformMenu(platform)) {
  return flattenMenu(menu.items).map((item) => item.code)
}

test('panel.joorweb.com selects platform_panel and does not take the first area', () => {
  const areas = [
    area('admin_panel', 'پنل ادمین', [moduleRow('admin_secret', 'مدیریت ادمین', null, false)], [node('admin_secret', 'مدیریت ادمین', null, false)]),
    platform,
    usersArea,
  ]
  const selected = selectLoginArea(
    { hostname: 'panel.joorweb.com', status: 'success', areaCode: 'admin_panel' },
    areas,
  )
  assert.equal(selected.ok, true)
  if (!selected.ok) return
  assert.equal(selected.area.area_code, 'platform_panel')
  assert.equal(selected.area.area_code === areas[0]?.area_code, false)

  const other = selectLoginArea(
    { hostname: 'shop.example.com', status: 'success', areaCode: 'store_panel' },
    areas,
  )
  assert.equal(other.ok, true)
  if (!other.ok) return
  assert.equal(other.area.area_code, 'store_panel')
})

test('module membership stays inside the selected area', () => {
  assert.equal(resolveModule(platform, 'stores').allowed, true)
  assert.equal(resolveModule(platform, 'users').reason, 'absent-module')
  assert.equal(resolveModule(usersArea, 'stores').reason, 'absent-module')
  assert.equal(resolveModule(usersArea, 'users').allowed, true)
  assert.equal(resolveModule(platform, 'attribute_add').allowed, true)
  assert.equal(resolveModule(platform, 'attributes').reason, 'title-only')
  assert.equal(labels().includes('stores'), true)
  assert.equal(labels().includes('users'), false)
  assert.equal(labels(buildPlatformMenu(usersArea)).includes('stores'), false)
  assert.equal(labels(buildPlatformMenu(usersArea)).includes('users'), true)
})

test('an empty module list grants nothing and an incomplete list is not full access', () => {
  const empty = area('platform_panel', 'پنل پلتفرم', [], [])
  assert.equal(resolveModule(empty, 'stores').reason, 'no-modules')
  assert.deepEqual(buildPlatformMenu(empty).items, [])
  assert.equal(buildPlatformMenu(empty).dashboard.page, 'dashboard')
  assert.equal(inspectArea({ area_code: 'platform_panel', modules: [{ module_code: 'stores' }] }).ok, false)
  assert.equal(resolveModule({ area_code: 'platform_panel' }, 'stores').reason, 'incomplete')
  assert.equal(resolveModule(null, 'stores').reason, 'invalid-area')
  assert.equal(resolveModule({ modules: [] }, 'stores').reason, 'invalid-area')
})

test('menu nodes do not grant a page, and display_only is not read', () => {
  const decision = resolveMenuItem(platform, node('attribute_add', 'افزودن ویژگی', 'attributes', false))
  assert.equal(decision.include, true)
  assert.equal(decision.interactive, false)
  assert.equal(decision.kind, 'module')
  const title = resolveMenuItem(platform, node('attributes', 'اتریبیوت‌ها', null, true))
  assert.equal(title.kind, 'title')
  assert.equal(title.interactive, false)
  const hidden = resolveMenuItem(platform, node('admin_secret', 'مدیریت ادمین', null, false))
  assert.equal(hidden.include, false)
  assert.equal(hidden.reason, 'absent-module')
  assert.equal(permissionContract.displayOnly.includes('display_only'), true)
  const add = flattenMenu(buildPlatformMenu(platform).items).find((item) => item.code === 'attribute_add')
  assert.equal(add?.page, null)
  assert.equal(labels().includes('attribute_add'), true)
})

test('an unregistered module is listed without a page and is not loaded', () => {
  assert.equal(platformModuleRegistry.get('attribute_add'), null)
  assert.equal(loadModule('attribute_add').status, 'unknown')
  const add = flattenMenu(buildPlatformMenu(platform).items).find((item) => item.code === 'attribute_add')
  assert.equal(add?.page, null)
  assert.equal(add?.children.length, 0)
})

test('a registered module without an implementation is not executed', () => {
  let calls = 0
  const registry = createModuleRegistry([
    {
      code: 'stores',
      icon: '🏬',
      implemented: false,
      Page: () => {
        calls += 1
        return null
      },
      loadFailed: false,
    },
  ])
  const loaded = loadModule('stores', registry)
  assert.equal(loaded.status, 'unimplemented')
  assert.equal(calls, 0)
  const stores = flattenMenu(buildPlatformMenu(platform, registry).items).find((item) => item.code === 'stores')
  assert.equal(stores?.page, null)
})

test('a failed module load does not return the component', () => {
  let calls = 0
  const registry = createModuleRegistry([
    {
      code: 'stores',
      icon: '🏬',
      implemented: true,
      Page: () => {
        calls += 1
        return null
      },
      loadFailed: true,
    },
  ])
  assert.equal(loadModule('stores', registry).status, 'failed')
  assert.equal(calls, 0)
  const stores = flattenMenu(buildPlatformMenu(platform, registry).items).find((item) => item.code === 'stores')
  assert.equal(stores?.page, null)
})

test('an operation has no documented grant and is denied', () => {
  const allowedModule = resolveOperation(platform, 'stores', 'save')
  assert.equal(allowedModule.allowed, false)
  assert.equal(allowedModule.reason, 'no-operation-contract')
  assert.equal(allowedModule.displayOnly, true)
  assert.equal(resolveOperation(platform, 'users', 'save').reason, 'absent-module')
  assert.equal(resolveOperation(usersArea, 'stores', 'save').reason, 'absent-module')
  assert.equal(resolveOperation(platform, 'stores', '   ').reason, 'incomplete')
  assert.equal(resolveOperation({ area_code: 'platform_panel' }, 'stores', 'save').reason, 'incomplete')
  assert.equal(permissionContract.operationPermission, 'No login field documents an operation permission. Operations are denied.')
})

test('duplicate registry codes keep the first row', () => {
  const registry = createModuleRegistry([
    { code: 'stores', icon: 'اول', implemented: false, Page: null, loadFailed: false },
    { code: 'stores', icon: 'دوم', implemented: true, Page: () => null, loadFailed: false },
    { code: ' ', icon: 'خالی', implemented: true, Page: () => null, loadFailed: false },
  ])
  assert.equal(registry.get('stores')?.icon, 'اول')
  assert.equal(registry.codes().includes(' '), false)
})

test('one shell renders several areas, and login still returns only the selected area', async () => {
  assert.equal(createElement(PlatformPanel, { area: platform }).type, PlatformPanel)
  assert.equal(createElement(PlatformPanel, { area: usersArea }).type, PlatformPanel)

  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: platform }))
  })
  const first = browser.document.querySelector('.platform-panel')
  assert.equal(first?.getAttribute('data-area'), 'platform_panel')
  assert.equal(first?.querySelectorAll('.platform-panel').length, 0)
  assert.ok(first?.querySelector('nav.pp-nav'))
  assert.equal(first?.querySelector('[data-module-code="dashboard"]')?.getAttribute('data-module-state'), 'ready')
  assert.equal(first?.querySelectorAll('a[href]').length, 0)
  assert.match(first?.textContent ?? '', /روز خوبی داشته باشید/)
  assert.equal(first?.textContent?.includes('آرمین'), false)
  const firstNav = first?.querySelector('nav.pp-nav')
  assert.equal(firstNav?.textContent?.includes('افزودن ویژگی'), false)
  assert.equal(firstNav?.textContent?.includes('کاربران'), false)
  const stores = [...(first?.querySelectorAll('button') ?? [])].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
  assert.equal(stores?.tagName, 'BUTTON')
  assert.equal(stores?.getAttribute('href'), null)
  const group = [...(first?.querySelectorAll('button') ?? [])].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'اتریبیوت‌ها')
  assert.ok(group)
  assert.equal(group.getAttribute('type'), 'button')

  await act(async () => {
    root.render(createElement(PlatformPanel, { area: usersArea }))
  })
  const second = browser.document.querySelector('.platform-panel')
  assert.equal(second?.getAttribute('data-area'), 'store_panel')
  assert.equal(second?.querySelector('[data-module-code="dashboard"]')?.getAttribute('data-module-state'), 'ready')
  assert.equal(second?.querySelector('nav.pp-nav')?.textContent?.includes('فروشگاه'), false)
  const users = [...(second?.querySelectorAll('button') ?? [])].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'کاربران')
  assert.equal(users?.tagName, 'BUTTON')
  await act(async () => {
    users?.click()
  })
  assert.equal(second?.querySelector('[data-module-code="users"]')?.getAttribute('data-module-state'), 'ready')
  assert.match(second?.textContent ?? '', /کاربر پلتفرم/)
  assert.equal(second?.textContent?.includes('فروشگاه روی پلتفرم'), false)

  await act(async () => {
    root.render(createElement(PlatformPanel, {
      area: { ...platform, area_code: '   ' },
    }))
  })
  const invalid = browser.document.querySelector('.platform-panel')
  assert.equal(invalid?.querySelector('main')?.getAttribute('data-module-state'), 'invalid-area')
  assert.match(invalid?.textContent ?? '', /این ناحیه معتبر نیست/)
  assert.equal(invalid?.textContent?.includes('سلام آرمین'), false)

  await act(async () => {
    root.render(createElement(PlatformPanel, {
      area: { ...platform, modules: [{ module_code: 'stores', module_name: 'فروشگاه‌ها', parent_module_code: null, parent_module_name: null }] } as unknown as LoginArea,
    }))
  })
  const incomplete = browser.document.querySelector('.platform-panel')
  assert.equal(incomplete?.querySelector('main')?.getAttribute('data-module-state'), 'incomplete')

  const home = platformModuleRegistry.get('dashboard')
  assert.ok(home)
  let boomCalls = 0
  await act(async () => {
    root.render(createElement(PlatformPanel, {
      area: platform,
      registry: createModuleRegistry([
        home,
        {
          code: 'stores',
          icon: '🏬',
          implemented: true,
          Page: () => {
            boomCalls += 1
            throw new Error('module failed')
          },
          loadFailed: false,
        },
      ]),
    }))
  })
  const boomHost = browser.document.querySelector('.platform-panel')
  const boomStores = [...(boomHost?.querySelectorAll('button') ?? [])].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
  const reportError = console.error
  console.error = () => undefined
  try {
    await act(async () => {
      boomStores?.click()
    })
  } finally {
    console.error = reportError
  }
  assert.equal(boomCalls > 0, true)
  assert.match(boomHost?.textContent ?? '', /بارگذاری این بخش انجام نشد/)
  assert.ok(boomHost?.querySelector('nav.pp-nav'))
  assert.equal(boomHost?.className.includes('platform-panel'), true)

  await act(async () => {
    root.unmount()
  })

  const result = await submitPanelLogin('ada', 'secret', {
    status: 'success',
    areaCode: 'platform_panel',
    hostname: 'panel.joorweb.com',
    pathname: '/',
    reason: 'matched',
    authDomain: 'panel.joorweb.com',
  }, {
    fetchImpl: async (_input, init) => {
      const body = JSON.parse(String(init?.body)) as { domain?: string }
      assert.equal(body.domain, 'panel.joorweb.com')
      return new Response(JSON.stringify({
        data: {
          token,
          token_type: 'Bearer',
          session: {
            session_id: 1000,
            user_id: 103,
            store_id: 2,
            entry_area_id: 1,
            users_stores_id: 103,
            user_customers_id: null,
            entry_area_code: 'admin_panel',
            menu_source: 'database',
            expires_at: '2026-10-20T09:00:00.000000Z',
          },
          areas: [
            area('admin_panel', 'پنل ادمین', [moduleRow('admin_secret', 'مدیریت ادمین', null, false)], [node('admin_secret', 'مدیریت ادمین', null, false)]),
            platform,
          ],
          user: {
            first_name: null,
            last_name: null,
            display_name: null,
          },
        },
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    },
  })
  assert.equal(result.ok, true)
  if (!result.ok) return
  assert.equal(result.session, 'not-established')
  assert.equal(result.area.area_code, 'platform_panel')
  assert.equal(JSON.stringify(result).includes(token), false)
  const stored = browser.localStorage.getItem('joorweb.panel.session.v1')
  assert.ok(stored)
  assert.equal(stored.includes(token), true)
  assert.equal(stored.includes('2026-10-20T09:00:00.000000Z'), true)
  assert.equal(stored.includes('secret'), false)
  const { enforceStoredPanelSession } = await import('../../src/panel-login/storedSession.ts')
  assert.equal(enforceStoredPanelSession(), null)
  assert.equal(browser.localStorage.getItem('joorweb.panel.session.v1'), null)
  assert.equal(browser.sessionStorage.length, 0)
})
