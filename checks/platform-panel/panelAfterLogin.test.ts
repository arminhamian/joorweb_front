import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'

const browser = new Window({ url: 'https://panel.joorweb.com/' })
const exposed = {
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
}
for (const [name, value] of Object.entries(exposed)) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
}

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { PanelLogin } = await import('../../src/components/PanelLogin/PanelLogin.tsx')
const { panelCopy } = await import('../../src/panel-login/copy.ts')

const token = 'c'.repeat(64)

function moduleRow(code: string, name: string, parent: string | null, title: boolean) {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: parent,
    parent_module_name: parent,
    is_title: title,
  }
}

function node(code: string, name: string, parent: string | null, title: boolean) {
  return { ...moduleRow(code, name, parent, title), display_only: true }
}

function address(hostname: string) {
  return { hostname, path_prefix: '/', is_canonical: true, url: `https://${hostname}/` }
}

function area(code: string, name: string, modules: ReturnType<typeof moduleRow>[], menu: ReturnType<typeof node>[]) {
  return {
    area_id: code.length,
    area_code: code,
    area_name: name,
    modules,
    menu_nodes: menu,
    addresses: [address(`${code}.example.com`)],
  }
}

function payload(areas: ReturnType<typeof area>[]) {
  return {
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
        expires_at: '2099-01-01T00:00:00.000Z',
      },
      areas,
      user: {
        first_name: null,
        last_name: null,
        display_name: null,
      },
    },
  }
}

const platformModules = [
  moduleRow('attributes', 'اتریبیوت‌ها', null, true),
  moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
  moduleRow('attribute_list', 'فهرست ویژگی', 'attributes', false),
  moduleRow('categories', 'دسته‌بندی‌ها', null, true),
  moduleRow('store_category_add', 'افزودن دسته', 'categories', false),
  moduleRow('stores', 'فروشگاه‌ها', null, false),
]

const platformMenu = [
  node('attributes', 'اتریبیوت‌ها', null, true),
  node('attribute_add', 'افزودن ویژگی', 'attributes', false),
  node('attribute_list', 'فهرست ویژگی', 'attributes', false),
  node('categories', 'دسته‌بندی‌ها', null, true),
  node('store_category_add', 'افزودن دسته', 'categories', false),
  node('admin_secret', 'مدیریت ادمین', null, false),
  node('stores', 'فروشگاه‌ها', null, false),
]

let root: Root | null = null

async function mount() {
  if (root) {
    await act(async () => {
      root?.unmount()
    })
    root = null
  }
  browser.document.body.textContent = ''
  browser.localStorage.clear()
  browser.sessionStorage.clear()
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  root = createRoot(host)
  await act(async () => {
    root?.render(createElement(PanelLogin))
  })
}

async function typeInto(node: HTMLInputElement, value: string) {
  await act(async () => {
    const prototype = Object.getOwnPropertyDescriptor(browser.HTMLInputElement.prototype, 'value')
    prototype?.set?.call(node, value)
    node.dispatchEvent(new browser.Event('input', { bubbles: true }))
  })
}

function installFetch(body: unknown, status = 200) {
  globalThis.fetch = (async () => new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })) as typeof fetch
}

test('the login form stays on / before a successful login', async () => {
  await mount()
  assert.equal(browser.location.pathname, '/')
  assert.ok(browser.document.getElementById('panel-user'))
  assert.equal(browser.document.querySelector('[data-page="dashboard"]'), null)
})

test('a failed login stays on the form and does not show the panel', async () => {
  await mount()
  installFetch({ error: { code: 'invalid_credentials', message: 'no', message_fa: 'no', message_en: 'no', request_id: 'r' } }, 401)
  const user = browser.document.getElementById('panel-user')
  const pass = browser.document.getElementById('panel-pass')
  assert.ok(user instanceof browser.HTMLInputElement)
  assert.ok(pass instanceof browser.HTMLInputElement)
  await typeInto(user, 'ada')
  await typeInto(pass, 'secret')
  await act(async () => {
    user.form?.dispatchEvent(new browser.Event('submit', { bubbles: true, cancelable: true }))
  })
  assert.equal(browser.document.body.textContent?.includes(panelCopy.invalidCredentials), true)
  assert.ok(browser.document.getElementById('panel-user'))
  assert.equal(browser.document.querySelector('[data-page="dashboard"]'), null)
  assert.equal(browser.location.pathname, '/')
})

test('a successful panel.joorweb.com login shows the dashboard on /', async () => {
  await mount()
  const areas = [
    area('admin_panel', 'پنل ادمین', [moduleRow('admin_secret', 'مدیریت ادمین', null, false)], [node('admin_secret', 'مدیریت ادمین', null, false)]),
    area('platform_panel', 'پنل پلتفرم', platformModules, platformMenu),
    area('reseller_panel', 'ریسلر', [moduleRow('reseller_home', 'خانه ریسلر', null, false)], [node('reseller_home', 'خانه ریسلر', null, false)]),
  ]
  installFetch(payload(areas))
  const user = browser.document.getElementById('panel-user')
  const pass = browser.document.getElementById('panel-pass')
  assert.ok(user instanceof browser.HTMLInputElement)
  assert.ok(pass instanceof browser.HTMLInputElement)
  await typeInto(user, 'ada')
  await typeInto(pass, 'secret')
  await act(async () => {
    user.form?.dispatchEvent(new browser.Event('submit', { bubbles: true, cancelable: true }))
    await Promise.resolve()
  })
  assert.equal(browser.location.pathname, '/')
  assert.equal(browser.document.getElementById('panel-user'), null)
  assert.match(browser.document.body.textContent ?? '', /سلام ada، روز خوبی داشته باشید/)
  const panel = browser.document.querySelector('.platform-panel')
  assert.equal(panel?.getAttribute('data-area'), 'platform_panel')
  assert.equal(panel?.querySelectorAll('a[href]').length, 0)
  const nav = panel?.querySelector('nav.pp-nav')
  assert.ok(nav)
  const entryLabel = (node: Element) => node.querySelector('.pp-menu-label')?.textContent ?? node.textContent
  const entries = [...nav.querySelectorAll('button, span.pp-grp, span.pp-link')].map((node) => entryLabel(node))
  assert.deepEqual(entries, [
    'داشبورد',
    'اتریبیوت‌ها',
    'دسته‌بندی‌ها',
    'فروشگاه‌ها',
  ])
  const dashboard = [...nav.querySelectorAll('button')].find((node) => entryLabel(node) === 'داشبورد')
  assert.equal(dashboard?.getAttribute('aria-current'), 'page')
  assert.equal(dashboard?.getAttribute('href'), null)
  assert.equal(dashboard?.querySelector('.pp-menu-label')?.getAttribute('aria-hidden'), null)
  const group = [...nav.querySelectorAll('button')].find((node) => entryLabel(node) === 'اتریبیوت‌ها')
  assert.ok(group)
  assert.equal(group.getAttribute('type'), 'button')
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), false)
  await act(async () => {
    group.click()
  })
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), true)
  assert.equal(panel?.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')
  await act(async () => {
    group.click()
  })
  assert.equal(nav.textContent?.includes('فهرست ویژگی'), false)
  assert.equal(nav.textContent?.includes('افزودن دسته'), false)
  const stores = [...nav.querySelectorAll('button')].find((node) => entryLabel(node) === 'فروشگاه‌ها')
  assert.equal(stores?.tagName, 'BUTTON')
  assert.equal(stores?.getAttribute('href'), null)
  assert.equal(nav.textContent?.includes('مدیریت ادمین'), false)
  assert.equal(panel?.querySelector('[data-module-code="admin_secret"]'), null)
  assert.equal(panel?.querySelector('[data-module-code="reseller_home"]'), null)
  assert.equal(panel?.textContent?.includes('خانه ریسلر'), false)
  assert.equal(browser.localStorage.getItem('joorweb-panel-auth'), null)
  assert.equal(browser.sessionStorage.getItem('joorweb-panel-auth'), null)
  assert.equal(browser.sessionStorage.length, 0)
  const stored = browser.localStorage.getItem('joorweb.panel.session.v1')
  assert.ok(stored)
  const saved = JSON.parse(stored) as { token?: string; password?: string; expires_at?: string }
  assert.equal(saved.token, token)
  assert.equal(saved.expires_at, '2099-01-01T00:00:00.000Z')
  assert.equal(Object.hasOwn(saved, 'password'), false)
  assert.equal(JSON.stringify(panel?.outerHTML ?? '').includes(token), false)
})

test('a successful login without platform_panel stays on the form', async () => {
  await mount()
  installFetch(payload([
    area('admin_panel', 'پنل ادمین', [moduleRow('admin_secret', 'مدیریت ادمین', null, false)], []),
  ]))
  const user = browser.document.getElementById('panel-user')
  const pass = browser.document.getElementById('panel-pass')
  assert.ok(user instanceof browser.HTMLInputElement)
  assert.ok(pass instanceof browser.HTMLInputElement)
  await typeInto(user, 'ada')
  await typeInto(pass, 'secret')
  await act(async () => {
    user.form?.dispatchEvent(new browser.Event('submit', { bubbles: true, cancelable: true }))
    await Promise.resolve()
  })
  assert.equal(browser.document.body.textContent?.includes(panelCopy.invalidArea), true)
  assert.ok(browser.document.getElementById('panel-user'))
  assert.equal(browser.document.querySelector('.platform-panel'), null)
  assert.equal(browser.location.pathname, '/')
  assert.equal(browser.localStorage.length, 0)
  assert.equal(browser.sessionStorage.length, 0)
})
