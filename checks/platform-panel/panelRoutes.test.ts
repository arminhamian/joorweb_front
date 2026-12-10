import assert from 'node:assert/strict'
import { register } from 'node:module'
import { beforeEach, test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { LoginArea, LoginModule } from '../../src/api/authLogin.ts'

const browser = new Window({ url: 'https://panel.joorweb.com/', width: 390, height: 800 })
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
const { BrowserRouter } = await import('react-router-dom')
const { PanelRoutes } = await import('../../src/platform-panel/panelAppRoutes.tsx')
const { clearStoredPanelSession, saveStoredPanelSession } = await import('../../src/panel-login/storedSession.ts')

const token = 'ab'.repeat(32)

function moduleRow(code: string, name: string, parent: string | null = null, title = false): LoginModule {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: parent,
    parent_module_name: parent,
    is_title: title,
  }
}

function area(modules: LoginModule[]): LoginArea {
  return {
    area_id: 8,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules,
    menu_nodes: modules.map((item) => ({ ...item, display_only: true as const })),
    addresses: [],
  }
}

const storeModules = [
  moduleRow('attributes', 'اتریبیوت‌ها', null, true),
  moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
  moduleRow('stores', 'فروشگاه‌ها'),
  moduleRow('modules', 'ماژول‌ها'),
  moduleRow('users', 'کاربران'),
]

function storeRecord(id: string, name: string) {
  return {
    store_id: id,
    store_type_code: 'PLATFORM_SHOP',
    name,
    name_en: null,
    unique_name: null,
    owner_name: 'نادر',
    domain: 'joorweb.com',
    active_modules: [{ module_code: 'store_create', module_name: 'ساخت فروشگاه' }],
    created_at: '2026-09-17T12:52:23Z',
    parent_store_id: '1',
    parent_store_name: 'پلتفرم',
    parent_store_type_code: 'PLATFORM',
    status: 'active',
  }
}

function saveSession(modules = storeModules, username = 'ada') {
  saveStoredPanelSession({
    token,
    token_type: 'Bearer',
    expires_at: '2099-01-01T00:00:00.000Z',
    username,
    user: { first_name: 'نرگس', last_name: null, display_name: 'نرگس' },
    area: area(modules),
  })
}

let root: Root | null = null

beforeEach(async () => {
  if (!root) return
  await act(async () => {
    root?.unmount()
  })
  root = null
})
const calls: { url: string; body: string }[] = []

function installFetch() {
  calls.length = 0
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    const body = String(init?.body ?? '')
    calls.push({ url, body })
    if (!url.endsWith('/api/v1/platform/stores/get')) return new Response('{}', { status: 404 })
    const parsed = JSON.parse(body || '{}') as { target_store_id?: string; after_id?: string }
    if (parsed.target_store_id) {
      return Response.json({ data: { store: storeRecord(parsed.target_store_id, 'فروشگاه بیست') } })
    }
    if (parsed.after_id) {
      return Response.json({
        data: {
          items: [storeRecord('20', 'فروشگاه بیست')],
          total_count: '2',
          has_more: false,
          next_after_id: null,
        },
      })
    }
    return Response.json({
      data: {
        items: [storeRecord('12', 'فروشگاه اول')],
        total_count: '2',
        has_more: true,
        next_after_id: '12',
      },
    })
  }) as typeof fetch
}

async function mount(url: string) {
  if (root) {
    await act(async () => {
      root?.unmount()
    })
    root = null
  }
  browser.history.replaceState(null, '', url)
  document.body.textContent = ''
  const host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  await act(async () => {
    root?.render(createElement(BrowserRouter, null, createElement(PanelRoutes, { landing: createElement('div', null, 'public') })))
  })
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

function menuButton(label: string) {
  return [...document.querySelectorAll('nav.pp-nav button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === label)
}

async function click(node: Element | undefined) {
  assert.ok(node instanceof browser.HTMLElement)
  await act(async () => {
    node.click()
  })
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

async function historyStep(direction: 'back' | 'forward') {
  await act(async () => {
    if (direction === 'back') browser.history.back()
    else browser.history.forward()
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

test('a successful login on the panel host opens /dashboard', async () => {
  clearStoredPanelSession()
  installFetch()
  globalThis.fetch = (async () => Response.json({
    data: {
      token,
      token_type: 'Bearer',
      session: {
        session_id: 1000,
        user_id: 7,
        store_id: 2,
        entry_area_id: 8,
        users_stores_id: 7,
        user_customers_id: null,
        entry_area_code: 'platform_panel',
        menu_source: 'database',
        expires_at: '2099-01-01T00:00:00.000Z',
      },
      areas: [area(storeModules)],
      user: { first_name: null, last_name: null, display_name: null },
    },
  })) as typeof fetch
  await mount('https://panel.joorweb.com/')
  const user = document.getElementById('panel-user')
  const pass = document.getElementById('panel-pass')
  assert.ok(user instanceof browser.HTMLInputElement)
  assert.ok(pass instanceof browser.HTMLInputElement)
  await act(async () => {
    const prototype = Object.getOwnPropertyDescriptor(browser.HTMLInputElement.prototype, 'value')
    prototype?.set?.call(user, 'ada')
    user.dispatchEvent(new browser.Event('input', { bubbles: true }))
    prototype?.set?.call(pass, 'secret')
    pass.dispatchEvent(new browser.Event('input', { bubbles: true }))
    user.form?.dispatchEvent(new browser.Event('submit', { bubbles: true, cancelable: true }))
    await Promise.resolve()
  })
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  assert.equal(window.location.pathname, '/dashboard')
  assert.equal(document.querySelectorAll('.platform-panel').length, 1)
  assert.match(document.body.textContent ?? '', /روز خوبی داشته باشید/)
})

test('an unauthenticated panel path goes to /login and an authenticated /login returns to the path', async () => {
  clearStoredPanelSession()
  installFetch()
  await mount('https://panel.joorweb.com/dashboard/stores')
  assert.equal(window.location.pathname, '/login')
  assert.equal(document.querySelector('.platform-panel'), null)
  await act(async () => {
    saveSession()
  })
  await mount('https://panel.joorweb.com/login')
  assert.equal(window.location.pathname, '/dashboard')
  assert.equal(document.querySelectorAll('.platform-panel').length, 1)
})

test('direct store routes, back and forward, the cursor, the active item, and one shell', async () => {
  clearStoredPanelSession()
  saveSession()
  installFetch()
  await mount('https://panel.joorweb.com/dashboard/stores')
  assert.equal(window.location.pathname, '/dashboard/stores')
  assert.match(document.body.textContent ?? '', /فروشگاه اول/)
  const shell = document.querySelector('.platform-panel')
  const nav = document.querySelector('nav.pp-nav')
  assert.equal(document.querySelectorAll('.platform-panel').length, 1)
  const group = menuButton('اتریبیوت‌ها')
  await click(group)
  assert.match(nav?.textContent ?? '', /افزودن ویژگی/)
  assert.equal(window.location.pathname, '/dashboard/stores')
  await click(group)
  assert.equal(nav?.textContent?.includes('افزودن ویژگی'), false)
  const opener = [...document.querySelectorAll('button')].find((item) => item.getAttribute('aria-label') === 'باز کردن منو' || item.textContent?.includes('☰'))
  await click(opener)
  assert.equal(document.querySelector('aside.pp-side')?.classList.contains('is-open'), true)
  await click(menuButton('داشبورد'))
  assert.equal(window.location.pathname, '/dashboard')
  assert.equal(document.querySelector('aside.pp-side')?.classList.contains('is-open'), false)
  assert.equal(menuButton('داشبورد')?.getAttribute('aria-current'), 'page')
  await click(menuButton('فروشگاه‌ها'))
  assert.equal(window.location.pathname, '/dashboard/stores')
  await click([...document.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'ادامه'))
  assert.equal(calls.filter((call) => call.body.includes('"after_id":"12"')).length, 1)
  assert.match(document.body.textContent ?? '', /فروشگاه بیست/)
  const row = [...document.querySelectorAll('tr')].find((item) => item.textContent?.includes('فروشگاه بیست'))
  await click(row)
  assert.equal(window.location.pathname, '/dashboard/stores/20')
  assert.equal(window.location.search.includes('store_type_code=PLATFORM_SHOP'), true)
  const detail = calls.filter((call) => call.body.includes('target_store_id'))
  assert.equal(detail.at(-1)?.body.includes('"target_store_id":"20"'), true)
  assert.equal(detail.at(-1)?.body.includes('"target_store_id":20'), false)
  assert.equal(menuButton('فروشگاه‌ها')?.getAttribute('aria-current'), 'page')
  assert.equal(menuButton('داشبورد')?.getAttribute('aria-current'), null)
  assert.equal([...document.querySelectorAll('.pp-store-detail-actions button')].some((item) => item.textContent?.trim() === 'فروشگاه‌ها'), false)
  assert.ok([...document.querySelectorAll('button')].some((item) => item.textContent?.trim() === 'ویرایش'))
  assert.ok([...document.querySelectorAll('button')].some((item) => item.textContent?.trim() === 'تعلیق فروشگاه'))
  assert.match(document.querySelector('.pp-store-info')?.textContent ?? '', /فعال/)
  assert.equal(document.querySelector('.pp-store-info')?.textContent?.includes('active'), false)
  assert.equal(document.querySelector('.platform-panel'), shell)
  assert.equal(document.querySelector('nav.pp-nav'), nav)
  const listCalls = calls.filter((call) => call.url.endsWith('/api/v1/platform/stores/get') && !call.body.includes('target_store_id')).length
  await historyStep('back')
  assert.equal(window.location.pathname, '/dashboard/stores')
  assert.match(document.body.textContent ?? '', /فروشگاه بیست/)
  assert.equal(calls.filter((call) => call.url.endsWith('/api/v1/platform/stores/get') && !call.body.includes('target_store_id')).length, listCalls)
  await historyStep('back')
  assert.equal(window.location.pathname, '/dashboard')
  await historyStep('forward')
  assert.equal(window.location.pathname, '/dashboard/stores')
  assert.match(document.body.textContent ?? '', /فروشگاه بیست/)
  await historyStep('forward')
  assert.equal(window.location.pathname, '/dashboard/stores/20')
  assert.match(document.body.textContent ?? '', /فروشگاه بیست/)
  assert.equal(window.location.hostname, 'panel.joorweb.com')
  assert.equal(document.querySelector('.platform-panel'), shell)
})

test('a direct /dashboard/stores/20 fetches that string id when the list cache is missing', async () => {
  clearStoredPanelSession()
  saveSession()
  calls.length = 0
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    const body = String(init?.body ?? '')
    calls.push({ url: String(_input), body })
    const parsed = JSON.parse(body || '{}') as { target_store_id?: string }
    if (parsed.target_store_id) return Response.json({ data: { store: storeRecord('20', 'فروشگاه بیست') } })
    return Response.json({
      data: {
        items: [storeRecord('20', 'فروشگاه بیست')],
        total_count: '1',
        has_more: false,
        next_after_id: null,
      },
    })
  }) as typeof fetch
  await mount('https://panel.joorweb.com/dashboard/stores/20')
  assert.equal(window.location.pathname, '/dashboard/stores/20')
  const detail = calls.find((call) => call.body.includes('target_store_id'))
  assert.equal(detail?.body.includes('"target_store_id":"20"'), true)
  assert.equal(detail?.body.includes('PLATFORM_SHOP'), true)
  assert.match(document.body.textContent ?? '', /فروشگاه بیست/)
  assert.equal([...document.querySelectorAll('.pp-store-detail-actions button')].some((item) => item.textContent?.trim() === 'فروشگاه‌ها'), false)
  assert.match(document.querySelector('.pp-store-info')?.textContent ?? '', /فعال/)
  assert.equal(document.querySelectorAll('.platform-panel').length, 1)
})

test('a forbidden url stays blocked and an unknown panel path is Not Found in the shell', async () => {
  clearStoredPanelSession()
  saveSession([moduleRow('modules', 'ماژول‌ها')])
  installFetch()
  await mount('https://panel.joorweb.com/dashboard/stores')
  const main = document.querySelector('main.pp-view')
  assert.equal(main?.getAttribute('data-module-state'), 'denied')
  assert.match(main?.textContent ?? '', /این بخش برای این ناحیه مجاز نیست/)
  assert.equal(main?.textContent?.includes('ماژول‌های این فروشگاه'), false)
  assert.equal(document.querySelectorAll('.platform-panel').length, 1)
  await act(async () => {
    saveSession()
  })
  await mount('https://panel.joorweb.com/dashboard/missing')
  assert.equal(window.location.pathname, '/dashboard/missing')
  assert.match(document.querySelector('main.pp-view')?.textContent ?? '', /Not Found/)
  assert.equal(document.querySelectorAll('.platform-panel').length, 1)
  assert.equal(document.querySelector('.panel-login'), null)
  assert.equal(window.location.hostname, 'panel.joorweb.com')
})

test('the account menu logs out, and outside click and Escape close it', async () => {
  clearStoredPanelSession()
  saveSession()
  installFetch()
  await mount('https://panel.joorweb.com/dashboard')
  const before = calls.length
  const trigger = document.querySelector('.pp-who-trigger')
  assert.ok(trigger instanceof window.HTMLButtonElement)
  assert.equal([...document.querySelectorAll('button')].some((item) => item.textContent?.trim() === 'خروج'), false)
  await click(trigger)
  assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  assert.ok(document.querySelector('#pp-account-menu'))
  await act(async () => {
    document.body.dispatchEvent(new window.PointerEvent('pointerdown', { bubbles: true }))
  })
  assert.equal(document.querySelector('#pp-account-menu'), null)
  await click(trigger)
  await act(async () => {
    document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  })
  assert.equal(document.querySelector('#pp-account-menu'), null)
  await click(trigger)
  await click([...document.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'خروج از حساب'))
  assert.equal(window.location.pathname, '/login')
  assert.equal(document.querySelector('.platform-panel'), null)
  assert.equal(calls.length, before)
})
