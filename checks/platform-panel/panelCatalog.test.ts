import assert from 'node:assert/strict'
import { register } from 'node:module'
import { beforeEach, test } from 'node:test'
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
const { PanelLogin } = await import('../../src/components/PanelLogin/PanelLogin.tsx')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')
const { submitPanelLogin } = await import('../../src/panel-login/login.ts')
const { clearStoredPanelSession, enforceStoredPanelSession, panelSessionKey, saveStoredPanelSession } = await import('../../src/panel-login/storedSession.ts')
const { moduleCatalogGet } = await import('../../src/api/moduleCatalogGet.ts')
const { StoresApi } = await import('../../src/api/storesApi.ts')
const { parsePlatformStoresGet } = await import('../../src/api/platformStoresGet.ts')
const { StoreCatalogSelectionsApi } = await import('../../src/api/storeCatalogSelectionsApi.ts')

const token = 'ab'.repeat(32)
const future = '2099-01-01T00:00:00.000Z'
const past = '2020-01-01T00:00:00.000Z'

function moduleRow(code: string, name: string): LoginModule {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: null,
    parent_module_name: null,
    is_title: false,
  }
}

function node(code: string, name: string): LoginMenuNode {
  return { ...moduleRow(code, name), display_only: true as const }
}

function area(): LoginArea {
  return {
    area_id: 8,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules: [moduleRow('stores', 'فروشگاه‌ها'), moduleRow('modules', 'ماژول‌ها')],
    menu_nodes: [node('stores', 'فروشگاه‌ها'), node('modules', 'ماژول‌ها')],
    addresses: [],
  }
}

function user() {
  return { first_name: 'نرگس', last_name: null, display_name: 'نرگس رضایی' }
}

function loginBody(expiresAt: string) {
  return {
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
        expires_at: expiresAt,
      },
      areas: [area()],
      user: user(),
    },
  }
}

function storeItem(name: string) {
  return {
    store_id: '12',
    store_type_code: 'shop',
    name,
    name_en: null,
    unique_name: null,
    owner_name: 'نادر',
    domain: 'north.example',
    active_modules: [{ module_code: 'store_create', module_name: 'ساخت فروشگاه' }],
    created_at: '2026-06-01T08:30:00.000Z',
    parent_store_id: '3',
    parent_store_name: 'جوروب',
    parent_store_type_code: 'org',
    status: 'active',
  }
}

function moduleItem(name: string) {
  return {
    module_id: '9',
    module_code: 'inventory',
    module_name: name,
    description: 'انبار',
    category: 'specific',
    parent_module_id: null,
    parent_module_code: null,
    parent_module_name: null,
    is_title: false,
    is_locked: false,
    isDeactive: false,
    isDelete: false,
    auto_grant_with_parent: false,
    reseller_grant_mode: 'manual',
    store_grant_mode: 'manual',
    status: 'active',
  }
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function storePage(name: string) {
  return { data: { items: [storeItem(name)], total_count: '1', has_more: false, next_after_id: null } }
}

function modulePage(name: string) {
  return { data: { modules: [moduleItem(name)], total_count: '1', has_more: false, next_after_id: null } }
}

type Seen = { url: string; method: string; body: string; authorization: string | null }

function headerValue(headers: HeadersInit | undefined, name: string): string | null {
  if (!headers) return null
  if (headers instanceof Headers) return headers.get(name)
  if (Array.isArray(headers)) {
    const found = headers.find(([key]) => key.toLowerCase() === name.toLowerCase())
    return found ? found[1] : null
  }
  const record = headers as Record<string, string>
  const key = Object.keys(record).find((item) => item.toLowerCase() === name.toLowerCase())
  return key ? record[key] : null
}

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

async function renderLogin() {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PanelLogin))
  })
  return {
    host,
    async unmount() {
      await act(async () => {
        root.unmount()
      })
      host.remove()
    },
  }
}

function menuButton(label: string): HTMLButtonElement | undefined {
  return [...browser.document.querySelectorAll('nav.pp-nav button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === label) as HTMLButtonElement | undefined
}

function saveSession(expiresAt = future) {
  saveStoredPanelSession({
    token,
    token_type: 'Bearer',
    expires_at: expiresAt,
    username: 'ada',
    user: user(),
    area: area(),
  })
}

beforeEach(() => {
  clearStoredPanelSession()
  browser.localStorage.clear()
  browser.sessionStorage.clear()
})

test('a successful login stores the token and expires_at and not the password', async () => {
  let authorization: string | null = 'unset'
  const outcome = await submitPanelLogin('ada', 'secret', {
    status: 'success',
    areaCode: 'platform_panel',
    hostname: 'panel.joorweb.com',
    pathname: '/',
    reason: 'matched',
    authDomain: 'panel.joorweb.com',
  }, {
    fetchImpl: async (_input, init) => {
      authorization = headerValue(init?.headers, 'authorization')
      return jsonResponse(loginBody(future))
    },
  })
  assert.equal(outcome.ok, true)
  assert.equal(authorization, null)
  const raw = browser.localStorage.getItem(panelSessionKey)
  assert.ok(raw)
  const stored = JSON.parse(raw) as { token: string; token_type: string; expires_at: string; username: string }
  assert.equal(stored.token, token)
  assert.equal(stored.token_type, 'Bearer')
  assert.equal(stored.expires_at, future)
  assert.equal(stored.username, 'ada')
  assert.equal(raw.includes('secret'), false)
  assert.equal(JSON.stringify(outcome).includes(token), false)
})

test('a valid stored session restores the panel without another login', async () => {
  saveSession()
  const view = await renderLogin()
  try {
    assert.ok(browser.document.querySelector('.platform-panel'))
    assert.equal(browser.document.getElementById('panel-user'), null)
    assert.equal(browser.localStorage.getItem(panelSessionKey)?.includes(token), true)
  } finally {
    await view.unmount()
  }
})

test('an expired session is cleared and the login form is shown', async () => {
  saveSession(past)
  assert.ok(browser.localStorage.getItem(panelSessionKey))
  const view = await renderLogin()
  try {
    assert.equal(browser.localStorage.getItem(panelSessionKey), null)
    assert.equal(enforceStoredPanelSession(), null)
    assert.ok(browser.document.getElementById('panel-user'))
    assert.equal(browser.document.querySelector('.platform-panel'), null)
  } finally {
    await view.unmount()
  }
})

test('logout clears the stored session and returns to login', async () => {
  saveSession()
  const view = await renderLogin()
  try {
    const account = browser.document.querySelector('.pp-who-trigger')
    assert.ok(account instanceof browser.HTMLButtonElement)
    await act(async () => {
      account.click()
    })
    const logout = [...browser.document.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'خروج از حساب')
    assert.ok(logout)
    await act(async () => {
      logout.click()
    })
    assert.equal(browser.localStorage.getItem(panelSessionKey), null)
    assert.ok(browser.document.getElementById('panel-user'))
    assert.equal(browser.document.querySelector('.platform-panel'), null)
  } finally {
    await view.unmount()
  }
})

test('both catalog calls are POST through the central client and send Bearer', async () => {
  saveSession()
  const seen: Seen[] = []
  const fetchImpl: typeof fetch = async (input, init) => {
    const url = String(input)
    seen.push({
      url,
      method: init?.method ?? '',
      body: String(init?.body ?? ''),
      authorization: headerValue(init?.headers, 'authorization'),
    })
    if (url.endsWith('/api/v1/platform/stores/get')) return jsonResponse(storePage('فروشگاه شمال'))
    if (url.endsWith('/api/v1/modules/get')) return jsonResponse(modulePage('انبارداری'))
    return jsonResponse({}, 404)
  }
  const stores = await StoresApi.get({}, { fetchImpl })
  const modules = await moduleCatalogGet({}, { fetchImpl })
  assert.equal(stores.ok, true)
  assert.equal(modules.ok, true)
  if (stores.ok && 'items' in stores.body.data) assert.equal(stores.body.data.items[0]?.name, 'فروشگاه شمال')
  if (modules.ok) assert.equal(modules.body.data.modules[0]?.module_name, 'انبارداری')
  assert.equal(seen.length, 2)
  assert.equal(new URL(seen[0].url).pathname, '/api/v1/platform/stores/get')
  assert.equal(new URL(seen[1].url).pathname, '/api/v1/modules/get')
  for (const call of seen) {
    assert.equal(call.method, 'POST')
    assert.equal(call.body, '{}')
    assert.equal(call.authorization, `Bearer ${token}`)
  }

  clearStoredPanelSession()
  let called = false
  const blocked = await StoresApi.get({}, {
    fetchImpl: async () => {
      called = true
      return jsonResponse(storePage('نباید'))
    },
  })
  assert.equal(called, false)
  assert.equal(blocked.ok, false)
})

test('store get, create, and catalog selection use the documented methods', async () => {
  saveSession()
  const seen: Seen[] = []
  const fetchImpl: typeof fetch = async (input, init) => {
    const url = String(input)
    seen.push({
      url,
      method: init?.method ?? '',
      body: String(init?.body ?? ''),
      authorization: headerValue(init?.headers, 'authorization'),
    })
    if (url.endsWith('/api/v1/platform/stores/get')) {
      const body = JSON.parse(String(init?.body ?? '{}')) as { target_store_id?: string }
      if (body.target_store_id) return jsonResponse({ data: { store: storeItem('فروشگاه شمال') } })
      return jsonResponse(storePage('فروشگاه شمال'))
    }
    if (url.endsWith('/api/v1/stores')) {
      return jsonResponse({
        data: {
          store: {
            store_id: 55,
            parent_store_id: 2,
            owner_customer_id: 104,
            owner_user_id: 9,
            owner_membership_id: 77,
            store_name: 'فروشگاه آزمایشی',
            platform_product_code: 'goods_store',
            store_host: 'fixture-shop.joorweb.test',
            store_path: '/fixture-shop',
            admin_host: 'admin.joorweb.test',
            admin_path: '/admin',
            customer_host: 'customer.joorweb.test',
            customer_path: '/customer',
            store_type_code: 'STORE_SHOP',
            host_status: 'active',
          },
        },
      }, 201)
    }
    if (url.endsWith('/api/v1/platform/stores/catalog/selections/get')) {
      return jsonResponse({
        data: {
          target_store_id: '12',
          category_id: null,
          items: [{ id: '4', title: 'پوشاک', label: 'پوشاک', is_selected: true }],
          next_after_id: null,
        },
      })
    }
    if (url.endsWith('/api/v1/platform/stores/catalog/selections/add')) {
      return jsonResponse({
        data: { target_store_id: '12', category_id: '4', attribute_ids: ['17', '18'] },
      })
    }
    return jsonResponse({}, 404)
  }

  const detail = await StoresApi.get({ target_store_id: '12', store_type_code: 'shop' }, { fetchImpl })
  assert.equal(detail.ok, true)
  if (detail.ok && 'store' in detail.body.data) {
    assert.equal(detail.body.data.store.store_id, '12')
    assert.equal(detail.body.data.store.status, 'active')
    assert.equal('owner' in detail.body.data.store, false)
  }
  const created = await StoresApi.create({
    parent_store_id: 2,
    owner_customer_id: 104,
    name: 'فروشگاه آزمایشی',
    unique_name: 'fixture-shop',
    owner_username: 'fixture_owner',
    owner_password: 'secret-value',
    platform_product_code: 'goods_store',
    module_package_code: null,
    grant_from_platform_product: true,
    owner_can_delegate: false,
  }, { fetchImpl })
  assert.equal(created.ok, true)
  if (created.ok) {
    assert.equal(created.status, 201)
    assert.equal(created.body.data.store.store_id, 55)
    assert.equal(StoresApi.listId(created.body.data.store.store_id), '55')
  }
  const selection = await StoreCatalogSelectionsApi.get({ target_store_id: '12' }, { fetchImpl })
  const added = await StoreCatalogSelectionsApi.add({
    target_store_id: '12',
    category_id: '4',
    attribute_ids: ['17', '18'],
  }, { fetchImpl })
  assert.equal(selection.ok, true)
  assert.equal(added.ok, true)
  if (selection.ok) assert.equal(selection.body.data.category_id, null)
  assert.deepEqual(seen.map((call) => new URL(call.url).pathname), [
    '/api/v1/platform/stores/get',
    '/api/v1/stores',
    '/api/v1/platform/stores/catalog/selections/get',
    '/api/v1/platform/stores/catalog/selections/add',
  ])
  const duplicateResponse = await StoreCatalogSelectionsApi.add({
    target_store_id: '12',
    category_id: '4',
    attribute_ids: ['17'],
  }, {
    fetchImpl: async () => jsonResponse({
      data: { target_store_id: '12', category_id: '4', attribute_ids: ['17', '17'] },
    }),
  })
  assert.equal(duplicateResponse.ok, true)
  if (duplicateResponse.ok) assert.deepEqual(duplicateResponse.body.data.attribute_ids, ['17', '17'])
  let duplicateRequestCalled = false
  const duplicateRequest = await StoreCatalogSelectionsApi.add({
    target_store_id: '12',
    category_id: '4',
    attribute_ids: ['17', '17'],
  }, {
    fetchImpl: async () => {
      duplicateRequestCalled = true
      return jsonResponse({})
    },
  })
  assert.equal(duplicateRequestCalled, false)
  assert.equal(duplicateRequest.ok, false)
  assert.equal(seen[0]?.body, '{"target_store_id":"12","store_type_code":"shop"}')
  assert.equal(JSON.parse(seen[1]?.body ?? '{}').module_package_code, null)
  assert.equal(seen.every((call) => call.method === 'POST' && call.authorization === `Bearer ${token}`), true)

  let called = false
  const rejected = await StoresApi.get({ target_store_id: '12', store_type_code: 'shop', after_id: '0' } as never, {
    fetchImpl: async () => {
      called = true
      return jsonResponse({})
    },
  })
  assert.equal(called, false)
  assert.equal(rejected.ok, false)
})

test('platformStoresGet maps the observed list item and still accepts the short detail', () => {
  const item = {
    store_id: '2',
    store_type_code: 'PLATFORM_SHOP',
    name: 'جوروب',
    name_en: null,
    unique_name: null,
    owner_name: 'نادر',
    domain: 'joorweb.com',
    active_modules: [
      { module_code: 'customer_auth_password', module_name: 'ورود و ثبت‌نام مشتری با رمز عبور' },
      { module_code: 'customer_auth_sms', module_name: 'ورود و ثبت‌نام پیامکی مشتری' },
      { module_code: 'store_create', module_name: 'ساخت فروشگاه' },
    ],
    created_at: '2026-09-17T12:52:23Z',
    parent_store_id: '1',
    parent_store_name: 'پلتفرم',
    parent_store_type_code: 'PLATFORM',
    status: 'active',
  }
  const parsed = parsePlatformStoresGet({
    data: {
      items: [item, { ...item, store_id: '4', owner_name: '', domain: '', active_modules: [] }],
      total_count: '5',
      has_more: false,
      next_after_id: null,
    },
  })
  assert.ok('items' in parsed.data)
  if (!('items' in parsed.data)) return
  assert.equal(typeof parsed.data.total_count, 'string')
  assert.equal(parsed.data.total_count, '5')
  assert.equal(parsed.data.items[0]?.store_id, '2')
  assert.equal(parsed.data.items[0]?.name_en, null)
  assert.equal(parsed.data.items[0]?.unique_name, null)
  assert.equal(parsed.data.items[0]?.active_modules[0]?.module_name, 'ورود و ثبت‌نام مشتری با رمز عبور')
  assert.equal(parsed.data.items[0]?.status, 'active')
  assert.equal(parsed.data.items[1]?.domain, '')
  assert.throws(() => parsePlatformStoresGet({
    data: { items: [{ ...item, city: 'تهران' }], total_count: '5', has_more: false, next_after_id: null },
  }))
  assert.throws(() => parsePlatformStoresGet({
    data: { items: [item], total_count: 5, has_more: false, next_after_id: null },
  }))
  const detail = parsePlatformStoresGet({
    data: {
      store: {
        store_id: '2',
        name: 'جوروب',
        status: 'active',
        store_type_code: 'PLATFORM_SHOP',
        parent_store_id: '1',
        parent_store_name: 'پلتفرم',
        parent_store_type_code: 'PLATFORM',
        created_at: '2026-09-17T12:52:23Z',
      },
    },
  })
  assert.ok('store' in detail.data)
  if ('store' in detail.data) assert.equal('owner_name' in detail.data.store, false)
  const full = parsePlatformStoresGet({ data: { store: item } })
  assert.ok('store' in full.data)
  if ('store' in full.data) {
    assert.equal('domain' in full.data.store, true)
    assert.equal(full.data.store.store_id, '2')
  }
})

test('the stores list shows owner, domain, parent, and active module names', async () => {
  saveSession()
  const item = {
    store_id: '2',
    store_type_code: 'PLATFORM_SHOP',
    name: 'جوروب',
    name_en: null,
    unique_name: null,
    owner_name: 'نادر',
    domain: 'joorweb.com',
    active_modules: [
      { module_code: 'customer_auth_password', module_name: 'ورود و ثبت‌نام مشتری با رمز عبور' },
      { module_code: 'customer_auth_sms', module_name: 'ورود و ثبت‌نام پیامکی مشتری' },
      { module_code: 'store_create', module_name: 'ساخت فروشگاه' },
    ],
    created_at: '2026-09-17T12:52:23Z',
    parent_store_id: '1',
    parent_store_name: 'پلتفرم',
    parent_store_type_code: 'PLATFORM',
    status: 'active',
  }
  const bodies: string[] = []
  const urls: string[] = []
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    urls.push(url)
    if (url.endsWith('/api/v1/modules/get')) return jsonResponse(modulePage('انبارداری'))
    if (!url.endsWith('/api/v1/platform/stores/get')) return jsonResponse({}, 404)
    const body = String(init?.body ?? '')
    bodies.push(body)
    const parsed = JSON.parse(body || '{}') as { target_store_id?: string }
    if (parsed.target_store_id) return jsonResponse({ data: { store: item } })
    return jsonResponse({
      data: {
        items: [
          item,
          { ...item, store_id: '4', name: 'خالی', owner_name: '', domain: '', active_modules: [] },
          {
            ...item,
            store_id: '6',
            name: 'تک‌ماژول',
            active_modules: [{ module_code: 'solo_module', module_name: 'ماژول تنها' }],
          },
        ],
        total_count: '5',
        has_more: false,
        next_after_id: null,
      },
    })
  }) as typeof fetch
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  try {
    await act(async () => {
      root.render(createElement(PlatformPanel, { area: area(), username: 'ada', user: user() }))
    })
    const stores = menuButton('فروشگاه‌ها')
    assert.ok(stores)
    await act(async () => {
      stores.click()
    })
    await flush()
    const text = host.textContent ?? ''
    assert.match(text, /۵ فروشگاه/)
    assert.match(text, /جوروب/)
    assert.match(text, /نادر/)
    assert.match(text, /joorweb\.com/)
    assert.match(text, /پلتفرم/)
    assert.match(text, /۳ ماژول/)
    assert.match(text, /۱ ماژول/)
    assert.equal(text.includes('ماژول تنها'), false)
    assert.equal(text.includes('customer_auth_password'), false)
    const emptyRow = [...host.querySelectorAll('tr')].find((row) => row.textContent?.includes('خالی'))
    assert.match(emptyRow?.textContent ?? '', /—/)
    assert.equal([...host.querySelectorAll('button')].some((button) => button.textContent?.trim() === 'فهرست'), false)
    const one = [...host.querySelectorAll('button')].find((button) => button.textContent?.trim() === '۱ ماژول')
    assert.ok(one)
    const oneRow = [...host.querySelectorAll('tr')].find((row) => row.textContent?.includes('تک‌ماژول'))
    assert.match(oneRow?.textContent ?? '', /۱ ماژول/)
    assert.equal(oneRow?.textContent?.includes('ماژول تنها'), false)
    await act(async () => {
      one.click()
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /ماژول تنها/)
    assert.equal((host.querySelector('[role="dialog"]')?.textContent ?? '').includes('solo_module'), false)
    const closeOne = host.querySelector('[aria-label="بستن"]')
    assert.ok(closeOne instanceof browser.HTMLElement)
    await act(async () => {
      closeOne.click()
    })
    const list = [...host.querySelectorAll('button')].find((button) => button.textContent?.trim() === '۳ ماژول')
    assert.ok(list)
    await act(async () => {
      list.click()
    })
    const dialog = host.querySelector('[role="dialog"]')
    assert.match(dialog?.textContent ?? '', /ورود و ثبت‌نام مشتری با رمز عبور/)
    assert.equal((dialog?.textContent ?? '').includes('customer_auth_password'), false)
    assert.equal(bodies.some((body) => body.includes('target_store_id')), false)
    const close = host.querySelector('[aria-label="بستن"]')
    assert.ok(close instanceof browser.HTMLElement)
    await act(async () => {
      close.click()
    })
    const storeRow = [...host.querySelectorAll('tr')].find((item) => item.textContent?.includes('جوروب'))
    assert.ok(storeRow)
    await act(async () => {
      storeRow.click()
    })
    await flush()
    const detail = host.textContent ?? ''
    assert.match(detail, /ماژول‌های این فروشگاه/)
    assert.match(detail, /ورود و ثبت‌نام مشتری با رمز عبور/)
    assert.match(detail, /customer_auth_password/)
    assert.match(detail, /نادر/)
    assert.match(detail, /joorweb\.com/)
    assert.match(detail, /اطلاعات موجود نیست/)
    assert.equal(detail.includes('نگار سلطانی'), false)
    assert.equal(detail.includes('سازمانی'), false)
    assert.equal(detail.includes('1,850'), false)
    assert.equal(detail.includes('نام:'), false)
    assert.equal(detail.includes('شناسه:'), false)
    assert.ok(host.querySelector('.pp-store-detail-grid'))
    assert.ok(host.querySelector('.pp-store-info'))
    assert.ok(host.querySelector('.pp-store-subscription'))
    assert.ok(host.querySelector('.pp-store-modules-card'))
    assert.equal(host.querySelectorAll('.pp-store-modules-card th').length, 5)
    const headers = [...host.querySelectorAll('.pp-store-modules-card th')].map((cell) => cell.textContent?.trim())
    assert.deepEqual(headers, ['ماژول', 'تاریخ شروع', 'تاریخ پایان', 'وضعیت', 'عملیات'])
    const assign = [...host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'تخصیص ماژول')
    const edit = [...host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'ویرایش')
    const suspend = [...host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'تعلیق فروشگاه')
    assert.ok(assign)
    assert.ok(edit)
    assert.ok(suspend)
    const revoke = [...host.querySelectorAll('.pp-store-revoke')]
    assert.ok(revoke.length > 0)
    assert.equal(revoke.every((button) => button.hasAttribute('disabled')), true)
    const beforeStatus = host.querySelector('.pp-store-info')?.textContent ?? ''
    await act(async () => {
      edit.click()
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /API Required/)
    assert.equal(urls.some((url) => url.includes('/api/v1/modules/grant') || url.includes('/api/v1/modules/revoke')), false)
    assert.equal(host.querySelector('.pp-store-info')?.textContent, beforeStatus)
    const closeNotice = [...host.querySelectorAll('[aria-label="بستن"]')].at(-1)
    assert.ok(closeNotice instanceof browser.HTMLElement)
    await act(async () => {
      closeNotice.click()
    })
    await act(async () => {
      suspend.click()
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /وضعیت عوض نشد/)
    assert.equal(host.querySelector('.pp-store-info')?.textContent, beforeStatus)
    const closeSuspend = [...host.querySelectorAll('[aria-label="بستن"]')].at(-1)
    assert.ok(closeSuspend instanceof browser.HTMLElement)
    await act(async () => {
      closeSuspend.click()
    })
    await act(async () => {
      assign.click()
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /target_membership_id/)
    assert.equal(urls.some((url) => url.includes('/api/v1/modules/grant') || url.includes('/api/v1/modules/revoke') || url.includes('/catalog/selections/')), false)
    assert.match(host.textContent ?? '', /ورود و ثبت‌نام مشتری با رمز عبور/)
    const stats = [...host.querySelectorAll('.pp-store-stat strong')].map((node) => node.textContent?.trim())
    assert.deepEqual(stats, ['—', '—'])
  } finally {
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
})

test('the stores list bar shows search and the two filters without changing the request', async () => {
  saveSession()
  const bodies: string[] = []
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    if (!url.endsWith('/api/v1/platform/stores/get')) return jsonResponse({}, 404)
    const body = String(init?.body ?? '')
    bodies.push(body)
    return jsonResponse({
      data: {
        items: [{
          store_id: '2',
          store_type_code: 'PLATFORM_SHOP',
          name: 'جوروب',
          name_en: null,
          unique_name: null,
          owner_name: 'نادر',
          domain: 'joorweb.com',
          active_modules: [],
          created_at: '2026-09-17T12:52:23Z',
          parent_store_id: null,
          parent_store_name: null,
          parent_store_type_code: null,
          status: 'active',
        }],
        total_count: '1',
        has_more: false,
        next_after_id: null,
      },
    })
  }) as typeof fetch
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  try {
    await act(async () => {
      root.render(createElement(PlatformPanel, { area: area(), username: 'ada', user: user() }))
    })
    await act(async () => {
      menuButton('فروشگاه‌ها')?.click()
    })
    await flush()
    const bar = host.querySelector('.pp-store-filters')
    assert.ok(bar)
    assert.equal(bar.getAttribute('dir'), 'rtl')
    const search = bar.querySelector('input')
    const selects = [...bar.querySelectorAll('select')]
    assert.ok(search)
    assert.equal(search.getAttribute('placeholder'), 'نام، دامنه یا شهر...')
    assert.equal(selects.length, 2)
    assert.equal(selects[0]?.getAttribute('aria-label'), 'همه وضعیت‌ها')
    assert.equal(selects[0]?.querySelector('option')?.textContent, 'همه وضعیت‌ها')
    assert.equal(selects[0]?.querySelectorAll('option').length, 1)
    assert.equal(selects[1]?.getAttribute('aria-label'), 'همه طرح‌ها')
    assert.equal(selects[1]?.querySelector('option')?.textContent, 'همه طرح‌ها')
    assert.equal(selects[1]?.querySelectorAll('option').length, 1)
    const order = [...bar.querySelectorAll('input, select')]
    assert.equal(order[0], search)
    assert.equal(order[1], selects[0])
    assert.equal(order[2], selects[1])
    const before = bodies.length
    await act(async () => {
      search.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /API Required/)
    assert.equal((host.querySelector('[role="dialog"]')?.textContent ?? '').includes('موفق'), false)
    assert.match(host.textContent ?? '', /جوروب/)
    assert.equal(bodies.length, before)
    assert.equal(bodies.every((body) => body === '{}'), true)
    const close = host.querySelector('[aria-label="بستن"]')
    assert.ok(close instanceof browser.HTMLElement)
    await act(async () => {
      close.click()
    })
    await act(async () => {
      selects[0]?.dispatchEvent(new browser.PointerEvent('pointerdown', { bubbles: true }))
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /فیلتر وضعیت API Required/)
    await act(async () => {
      host.querySelector('[aria-label="بستن"]')?.dispatchEvent(new browser.MouseEvent('click', { bubbles: true }))
    })
    await act(async () => {
      selects[1]?.dispatchEvent(new browser.PointerEvent('pointerdown', { bubbles: true }))
    })
    assert.match(host.querySelector('[role="dialog"]')?.textContent ?? '', /فیلتر طرح API Required/)
    assert.equal(bodies.length, before)
    assert.match(host.textContent ?? '', /جوروب/)
  } finally {
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
})

test('returning from a store keeps the list after_id', async () => {
  saveSession()
  const bodies: string[] = []
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    const body = String(init?.body ?? '')
    if (url.endsWith('/api/v1/modules/get')) return jsonResponse(modulePage('انبارداری'))
    if (!url.endsWith('/api/v1/platform/stores/get')) return jsonResponse({}, 404)
    bodies.push(body)
    const parsed = JSON.parse(body || '{}') as { target_store_id?: string; after_id?: string }
    if (parsed.target_store_id) return jsonResponse({ data: { store: storeItem('فروشگاه شمال') } })
    if (parsed.after_id) {
      return jsonResponse({
        data: {
          items: [{ ...storeItem('فروشگاه دوم'), store_id: '20' }],
          total_count: '2',
          has_more: false,
          next_after_id: null,
        },
      })
    }
    return jsonResponse({
      data: {
        items: [storeItem('فروشگاه شمال')],
        total_count: '2',
        has_more: true,
        next_after_id: '12',
      },
    })
  }) as typeof fetch
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  try {
    await act(async () => {
      root.render(createElement(PlatformPanel, { area: area(), username: 'ada', user: user() }))
    })
    const stores = menuButton('فروشگاه‌ها')
    assert.ok(stores)
    await act(async () => {
      stores.click()
    })
    await flush()
    const more = [...host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'ادامه')
    assert.ok(more)
    await act(async () => {
      more.click()
    })
    await flush()
    const row = [...host.querySelectorAll('tr')].find((item) => item.textContent?.includes('فروشگاه دوم'))
    assert.ok(row)
    await act(async () => {
      row.click()
    })
    await flush()
    assert.equal([...host.querySelectorAll('.pp-store-detail-actions button')].some((item) => item.textContent?.trim() === 'فروشگاه‌ها'), false)
    const back = host.querySelector('a[href="/dashboard/stores"]')
    assert.ok(back)
    await act(async () => {
      back.click()
    })
    await flush()
    assert.equal(bodies.filter((body) => body === '{}').length, 1)
    assert.equal(bodies.filter((body) => body === '{"after_id":"12"}').length, 1)
    assert.equal(bodies.some((body) => body.includes('"target_store_id":"20"')), true)
    assert.match(host.textContent ?? '', /فروشگاه دوم/)
  } finally {
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
})

test('the stores and modules pages show returned rows, and cover loading, empty, error, and 401', async () => {
  saveSession()
  const calls: string[] = []
  let storesMode: 'pending' | 'empty' | 'error' | 'ready' | 'unauthorized' = 'pending'
  let release: (response: Response) => void = () => undefined
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input)
    calls.push(new URL(url).pathname)
    if (url.endsWith('/api/v1/modules/get')) return jsonResponse(modulePage('انبارداری'))
    if (storesMode === 'pending') {
      return new Promise<Response>((resolve) => {
        release = resolve
      })
    }
    if (storesMode === 'empty') {
      return jsonResponse({ data: { items: [], total_count: '0', has_more: false, next_after_id: null } })
    }
    if (storesMode === 'error') return jsonResponse({}, 500)
    if (storesMode === 'unauthorized') return jsonResponse({}, 401)
    return jsonResponse(storePage('فروشگاه شمال'))
  }) as typeof fetch

  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: area(), username: 'ada', user: user() }))
  })
  const stores = menuButton('فروشگاه‌ها')
  assert.ok(stores)
  await act(async () => {
    stores.click()
  })
  await flush()
  assert.equal(host.querySelector('.pp-stores .jw-skeleton'), null)
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 200))
  })
  assert.ok(host.querySelector('.pp-stores .jw-skeleton'))
  assert.match(host.textContent ?? '', /در حال دریافت/)
  storesMode = 'ready'
  await act(async () => {
    release(jsonResponse(storePage('فروشگاه شمال')))
    await new Promise((resolve) => setTimeout(resolve, 0))
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  assert.match(host.textContent ?? '', /فروشگاه شمال/)
  assert.equal(host.querySelector('.pp-stores .jw-skeleton'), null)
  assert.equal(calls.includes('/api/v1/platform/stores/get'), true)

  storesMode = 'empty'
  const modules = menuButton('ماژول‌ها')
  assert.ok(modules)
  await act(async () => {
    modules.click()
  })
  await flush()
  assert.match(host.textContent ?? '', /انبارداری/)
  assert.equal(calls.includes('/api/v1/modules/get'), true)

  const clientHost = host
  await act(async () => {
    root.unmount()
  })
  clientHost.remove()

  storesMode = 'empty'
  const emptyHost = browser.document.createElement('div')
  browser.document.body.append(emptyHost)
  const emptyRoot: Root = createRoot(emptyHost)
  await act(async () => {
    emptyRoot.render(createElement(PlatformPanel, { area: area(), username: 'ada', user: user() }))
  })
  const emptyStores = [...emptyHost.querySelectorAll('nav.pp-nav button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
  assert.ok(emptyStores)
  await act(async () => {
    emptyStores.click()
  })
  await flush()
  assert.match(emptyHost.textContent ?? '', /فروشگاهی نیست/)
  assert.equal(emptyHost.querySelector('.pp-stores .jw-skeleton'), null)
  await act(async () => {
    emptyRoot.unmount()
  })
  emptyHost.remove()

  storesMode = 'error'
  const errorHost = browser.document.createElement('div')
  browser.document.body.append(errorHost)
  const errorRoot: Root = createRoot(errorHost)
  await act(async () => {
    errorRoot.render(createElement(PlatformPanel, { area: area(), username: 'ada', user: user() }))
  })
  const errorStores = [...errorHost.querySelectorAll('nav.pp-nav button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
  assert.ok(errorStores)
  await act(async () => {
    errorStores.click()
  })
  await flush()
  assert.match(errorHost.textContent ?? '', /دریافت فروشگاه‌ها انجام نشد/)
  assert.equal(errorHost.querySelector('.pp-stores .jw-skeleton'), null)
  const retry = [...errorHost.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'تلاش دوباره')
  assert.ok(retry)
  storesMode = 'ready'
  await act(async () => {
    retry.click()
  })
  await flush()
  assert.match(errorHost.textContent ?? '', /فروشگاه شمال/)
  await act(async () => {
    errorRoot.unmount()
  })
  errorHost.remove()

  saveSession()
  storesMode = 'unauthorized'
  const denied = await renderLogin()
  try {
    const deniedStores = menuButton('فروشگاه‌ها')
    assert.ok(deniedStores)
    await act(async () => {
      deniedStores.click()
    })
    await flush()
    assert.equal(browser.localStorage.getItem(panelSessionKey), null)
    assert.ok(browser.document.getElementById('panel-user'))
    assert.equal(browser.document.querySelector('.platform-panel'), null)
  } finally {
    await denied.unmount()
  }
})
