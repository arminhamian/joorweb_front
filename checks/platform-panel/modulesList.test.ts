import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { LoginArea, LoginModule } from '../../src/api/authLogin.ts'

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
const { BrowserRouter } = await import('react-router-dom')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')
const { PanelRoutes } = await import('../../src/platform-panel/panelAppRoutes.tsx')
const { clearStoredPanelSession, saveStoredPanelSession } = await import('../../src/panel-login/storedSession.ts')

const token = 'ab'.repeat(32)

function moduleRow(code: string, name: string): LoginModule {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: null,
    parent_module_name: null,
    is_title: false,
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

const catalogModules = [moduleRow('stores', 'فروشگاه‌ها'), moduleRow('modules', 'ماژول‌ها')]

function saveSession(modules = catalogModules, username = 'ada') {
  saveStoredPanelSession({
    token,
    token_type: 'Bearer',
    expires_at: '2099-01-01T00:00:00.000Z',
    username,
    user: { first_name: 'نرگس', last_name: null, display_name: 'نرگس' },
    area: area(modules),
  })
}

function catalogItem(name: string, id = '9', status: 'active' | 'inactive' = 'active') {
  return {
    module_id: id,
    module_code: id === '9' ? 'inventory' : 'ledger',
    module_name: name,
    description: id === '9' ? 'انبار' : null,
    category: id === '9' ? 'specific' : 'common',
    parent_module_id: id === '9' ? '4' : null,
    parent_module_code: id === '9' ? 'goods' : null,
    parent_module_name: id === '9' ? 'کالا' : null,
    is_title: false,
    is_locked: false,
    isDeactive: false,
    isDelete: false,
    auto_grant_with_parent: false,
    reseller_grant_mode: 'manual',
    store_grant_mode: 'manual',
    status,
  }
}

function catalogPage(items: ReturnType<typeof catalogItem>[], more: { has_more: boolean; next_after_id: string | null } = { has_more: false, next_after_id: null }) {
  return {
    data: {
      modules: items,
      total_count: String(items.length),
      has_more: more.has_more,
      next_after_id: more.next_after_id,
    },
  }
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

type Call = { url: string; body: string; signal: AbortSignal | undefined }

function installFetch(handler: (call: Call) => Response | Promise<Response>) {
  const calls: Call[] = []
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const call: Call = { url: String(input), body: String(init?.body ?? ''), signal: init?.signal ?? undefined }
    calls.push(call)
    return handler(call)
  }) as typeof fetch
  return calls
}

function moduleCalls(calls: Call[]) {
  return calls.filter((call) => call.url.includes('/api/v1/modules/get'))
}

async function wait(ms: number) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms))
  })
}

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

function menuButton(label: string) {
  return [...browser.document.querySelectorAll('nav.pp-nav button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === label)
}

async function click(node: Element | undefined) {
  assert.ok(node instanceof browser.HTMLElement)
  await act(async () => {
    node.click()
  })
  await flush()
}

function labeled(text: string): HTMLElement | null {
  const label = [...browser.document.querySelectorAll('label')].reverse().find((item) => item.textContent?.trim() === text)
  const id = label?.getAttribute('for')
  return id ? browser.document.getElementById(id) : null
}

async function setControl(node: HTMLElement | null, value: string) {
  assert.ok(node)
  await act(async () => {
    const prototype = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node), 'value')
    prototype?.set?.call(node, value)
    const eventName = node instanceof browser.HTMLSelectElement ? 'change' : 'input'
    node.dispatchEvent(new browser.Event(eventName, { bubbles: true }))
  })
  await flush()
}

async function chooseStatus(value: string) {
  const select = browser.document.querySelector('select[aria-label="وضعیت ماژول"]')
  assert.ok(select instanceof browser.HTMLSelectElement)
  await act(async () => {
    const prototype = Object.getOwnPropertyDescriptor(browser.HTMLSelectElement.prototype, 'value')
    prototype?.set?.call(select, value)
    select.dispatchEvent(new browser.Event('change', { bubbles: true }))
  })
  await flush()
}

async function mountPanel() {
  clearStoredPanelSession()
  saveSession()
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, {
      area: area(catalogModules),
      username: 'ada',
      user: { first_name: 'نرگس', last_name: null, display_name: 'نرگس' },
    }))
  })
  await click(menuButton('ماژول‌ها'))
  return {
    host,
    async close() {
      await act(async () => {
        root.unmount()
      })
      host.remove()
    },
  }
}

test('the modules list fetches the catalog and shows the columns', async () => {
  const calls = installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return jsonResponse(catalogPage([catalogItem('انبارداری')]))
  })
  const page = await mountPanel()
  try {
    const headers = [...page.host.querySelectorAll('th')].map((cell) => cell.textContent?.trim())
    assert.deepEqual(headers, ['ردیف', 'ماژول', 'کد', 'دسته', 'والد', 'وضعیت', 'تخصیص فعال', 'عملیات'])
    const row = page.host.querySelector('tbody tr')
    const cells = [...(row?.querySelectorAll('td') ?? [])].map((cell) => cell.textContent?.trim())
    assert.equal(cells[0], '۱')
    assert.equal(cells[1], 'انبارداری')
    assert.equal(cells[2], 'inventory')
    assert.equal(cells[3], 'اختصاصی')
    assert.equal(cells[4], 'کالا')
    assert.equal(cells[5], 'فعال')
    assert.equal(cells[6], '-')
    assert.match(cells[7] ?? '', /ویرایش/)
    assert.match(cells[7] ?? '', /غیرفعال/)
    assert.match(cells[7] ?? '', /حذف/)
    assert.match(cells[7] ?? '', /توضیحات/)
    assert.equal(cells.includes('انبار'), false)
    assert.equal(headers.includes('توضیح'), false)
    assert.equal(row?.querySelector('[dir="ltr"]')?.textContent, 'inventory')
    const search = page.host.querySelector('input[placeholder="جست‌وجوی نام ماژول..."]')
    assert.ok(search instanceof browser.HTMLInputElement)
    await act(async () => {
      const prototype = Object.getOwnPropertyDescriptor(browser.HTMLInputElement.prototype, 'value')
      prototype?.set?.call(search, 'حساب')
      search.dispatchEvent(new browser.Event('input', { bubbles: true }))
      search.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    await flush()
    assert.equal(search.value, 'حساب')
    assert.equal(page.host.querySelector('tbody tr b')?.textContent?.trim(), 'انبارداری')
    const modules = moduleCalls(calls)
    assert.equal(modules.length, 1)
    assert.equal(modules[0]?.body, '{}')
    assert.equal(browser.document.querySelectorAll('.platform-panel').length, 1)
  } finally {
    await page.close()
  }
})

test('the active filter aborts the previous request and sends only status active', async () => {
  const pending: Array<{ call: Call; release: (response: Response) => void }> = []
  const calls = installFetch((call) => new Promise<Response>((resolve, reject) => {
    const drop = () => {
      const index = pending.findIndex((item) => item.call === call)
      if (index >= 0) pending.splice(index, 1)
    }
    if (call.signal?.aborted) {
      reject(new DOMException('The operation was aborted.', 'AbortError'))
      return
    }
    call.signal?.addEventListener('abort', () => {
      drop()
      reject(new DOMException('The operation was aborted.', 'AbortError'))
    })
    pending.push({
      call,
      release: (response) => {
        drop()
        resolve(response)
      },
    })
  }))
  clearStoredPanelSession()
  saveSession()
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  try {
    await act(async () => {
      root.render(createElement(PlatformPanel, {
        area: area(catalogModules),
        username: 'ada',
        user: { first_name: 'نرگس', last_name: null, display_name: 'نرگس' },
      }))
    })
    await click(menuButton('ماژول‌ها'))
    assert.equal(pending.length, 1)
    assert.equal(moduleCalls(calls)[0]?.body, '{}')
    await chooseStatus('active')
    assert.equal(moduleCalls(calls)[0]?.signal?.aborted, true)
    assert.equal(pending.length, 1)
    assert.equal(pending[0]?.call.body, '{"status":"active"}')
    await act(async () => {
      pending[0]?.release(jsonResponse(catalogPage([catalogItem('انبارداری', '9', 'active')])))
    })
    await flush()
    assert.match(host.textContent ?? '', /انبارداری/)
    assert.equal(moduleCalls(calls).some((call) => call.body.includes('"status":"all"')), false)
  } finally {
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
})

test('the inactive filter sends only status inactive', async () => {
  const calls = installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    const parsed = JSON.parse(call.body || '{}') as { status?: string }
    if (parsed.status === 'inactive') return jsonResponse(catalogPage([catalogItem('حسابداری', '10', 'inactive')]))
    return jsonResponse(catalogPage([catalogItem('انبارداری')]))
  })
  const page = await mountPanel()
  try {
    await chooseStatus('inactive')
    assert.match(page.host.textContent ?? '', /حسابداری/)
    assert.match(page.host.textContent ?? '', /غیرفعال/)
    assert.match(page.host.textContent ?? '', /مشترک/)
    const modules = moduleCalls(calls)
    assert.equal(modules.at(-1)?.body, '{"status":"inactive"}')
    assert.equal(modules.some((call) => call.body.includes('after_id')), false)
  } finally {
    await page.close()
  }
})

test('all statuses omit status, and returning keeps after_id without a second fetch', async () => {
  const calls = installFetch((call) => {
    if (call.url.endsWith('/api/v1/platform/stores/get')) {
      return jsonResponse({ data: { items: [], total_count: '0', has_more: false, next_after_id: null } })
    }
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    const parsed = JSON.parse(call.body || '{}') as { status?: string; after_id?: string }
    if (parsed.after_id) return jsonResponse(catalogPage([catalogItem('حسابداری', '10', 'inactive')]))
    if (parsed.status === 'active') return jsonResponse(catalogPage([catalogItem('انبارداری')]))
    return jsonResponse(catalogPage([catalogItem('انبارداری')], { has_more: true, next_after_id: '9' }))
  })
  const page = await mountPanel()
  try {
    assert.deepEqual(moduleCalls(calls).map((call) => call.body), ['{}', '{"after_id":"9"}'])
    assert.match(page.host.textContent ?? '', /انبارداری/)
    assert.match(page.host.textContent ?? '', /حسابداری/)
    assert.equal([...page.host.querySelectorAll('nav[aria-label="صفحه‌های نمایش"] button')].some((item) => item.textContent?.trim() === '۲'), false)
    await chooseStatus('active')
    await chooseStatus('')
    assert.deepEqual(moduleCalls(calls).map((call) => call.body), ['{}', '{"after_id":"9"}', '{"status":"active"}'])
    assert.equal(moduleCalls(calls).some((call) => call.body.includes('"status":"all"')), false)
    assert.equal(moduleCalls(calls).some((call) => call.body.includes('limit')), false)
    await click(menuButton('فروشگاه‌ها'))
    await click(menuButton('ماژول‌ها'))
    assert.match(page.host.textContent ?? '', /انبارداری/)
    assert.match(page.host.textContent ?? '', /حسابداری/)
    assert.equal(moduleCalls(calls).filter((call) => call.body === '{"after_id":"9"}').length, 1)
    assert.equal(moduleCalls(calls).filter((call) => call.body === '{}').length, 1)
    const seen = moduleCalls(calls).length
    await wait(200)
    assert.equal(page.host.querySelector('.pp-modules .jw-skeleton'), null)
    assert.match(page.host.textContent ?? '', /انبارداری/)
    assert.equal(moduleCalls(calls).length, seen)
  } finally {
    await page.close()
  }
})

test('a fast modules response shows no skeleton', async () => {
  installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return jsonResponse(catalogPage([catalogItem('انبارداری')]))
  })
  const page = await mountPanel()
  try {
    assert.equal(page.host.querySelector('.pp-modules .jw-skeleton'), null)
    assert.match(page.host.textContent ?? '', /انبارداری/)
    await wait(200)
    assert.equal(page.host.querySelector('.pp-modules .jw-skeleton'), null)
  } finally {
    await page.close()
  }
})

test('a modules request longer than 150ms shows the table skeleton, then the data', async () => {
  let release: (response: Response) => void = () => undefined
  const calls = installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return new Promise<Response>((resolve) => {
      release = resolve
    })
  })
  const page = await mountPanel()
  try {
    assert.equal(moduleCalls(calls).length > 0, true)
    assert.equal(page.host.querySelector('.pp-modules .jw-skeleton'), null)
    await wait(200)
    const skeletons = page.host.querySelectorAll('.pp-modules .jw-skeleton')
    assert.equal(skeletons.length, 80)
    const headers = [...page.host.querySelectorAll('.pp-modules th')].map((cell) => cell.textContent?.trim())
    assert.deepEqual(headers, ['ردیف', 'ماژول', 'کد', 'دسته', 'والد', 'وضعیت', 'تخصیص فعال', 'عملیات'])
    assert.equal(page.host.querySelectorAll('.pp-modules tbody tr').length, 10)
    assert.match(page.host.textContent ?? '', /در حال دریافت/)
    assert.equal(page.host.textContent?.includes('انبارداری'), false)
    await act(async () => {
      release(jsonResponse(catalogPage([catalogItem('انبارداری')])))
    })
    await flush()
    assert.equal(page.host.querySelector('.pp-modules .jw-skeleton'), null)
    assert.equal(page.host.textContent?.includes('در حال دریافت'), false)
    assert.match(page.host.textContent ?? '', /انبارداری/)
  } finally {
    await page.close()
  }
})

test('a slow modules error or empty page removes the skeleton', async () => {
  let release: (response: Response) => void = () => undefined
  installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return new Promise<Response>((resolve) => {
      release = resolve
    })
  })
  const failed = await mountPanel()
  try {
    await wait(200)
    assert.ok(failed.host.querySelector('.pp-modules .jw-skeleton'))
    await act(async () => {
      release(jsonResponse({}, 500))
    })
    await flush()
    assert.match(failed.host.textContent ?? '', /دریافت ماژول‌ها انجام نشد/)
    assert.equal(failed.host.querySelector('.pp-modules .jw-skeleton'), null)
  } finally {
    await failed.close()
  }

  installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return new Promise<Response>((resolve) => {
      release = resolve
    })
  })
  const empty = await mountPanel()
  try {
    await wait(200)
    assert.ok(empty.host.querySelector('.pp-modules .jw-skeleton'))
    await act(async () => {
      release(jsonResponse(catalogPage([])))
    })
    await flush()
    assert.match(empty.host.textContent ?? '', /ماژولی نیست/)
    assert.equal(empty.host.querySelector('.pp-modules .jw-skeleton'), null)
    assert.equal(empty.host.querySelector('.pp-modules table'), null)
  } finally {
    await empty.close()
  }
})

test('reduced motion turns off the modules skeleton shimmer', () => {
  const css = readFileSync(new URL('../../src/platform-panel/platform-panel.css', import.meta.url), 'utf8')
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.platform-panel \.pp-modules \.jw-skeleton \{ animation: none; \}/)
  assert.match(css, /\.platform-panel \.pp-modules\.pp-module-modal \{\s*position: fixed;\s*inset: 0;\s*z-index: 80;/)
  assert.match(css, /@media \(min-width: 720px\) \{\s*\.platform-panel \.pp-modules \.pp-module-form \{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/)
  assert.match(css, /@media \(min-width: 960px\) \{\s*\.platform-panel \.pp-modules \.pp-module-choices \{\s*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/)
})

test('a catalog error can be retried and an empty page stays empty', async () => {
  let mode: 'error' | 'ready' | 'empty' = 'error'
  const calls = installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    if (mode === 'error') return jsonResponse({}, 500)
    if (mode === 'empty') return jsonResponse(catalogPage([]))
    return jsonResponse(catalogPage([catalogItem('انبارداری')]))
  })
  const page = await mountPanel()
  try {
    assert.match(page.host.textContent ?? '', /دریافت ماژول‌ها انجام نشد/)
    mode = 'ready'
    await click([...page.host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'تلاش دوباره'))
    assert.match(page.host.textContent ?? '', /انبارداری/)
    assert.equal(page.host.textContent?.includes('دریافت ماژول‌ها انجام نشد'), false)
    assert.equal(moduleCalls(calls).length, 2)
  } finally {
    await page.close()
  }

  mode = 'empty'
  const empty = await mountPanel()
  try {
    assert.match(empty.host.textContent ?? '', /ماژولی نیست/)
    assert.equal(empty.host.querySelector('table'), null)
    assert.equal([...empty.host.querySelectorAll('button')].some((item) => item.textContent?.trim() === 'ادامه'), false)
  } finally {
    await empty.close()
  }
})

test('add posts moduleAdd after a valid form and refreshes the list', async () => {
  const { parseModuleAdd } = await import('../../src/api/modulesApi.ts')
  assert.throws(() => parseModuleAdd({ data: { module: {}, areas: [], platform_product: [] } }))
  let releaseAdd: ((response: Response) => void) | undefined
  let created = false
  const calls = installFetch((call) => {
    if (call.url.endsWith('/api/v1/platform/modules/form-options/get')) {
      return jsonResponse({
        data: {
          areas: [{ id: '1', code: 'admin_panel', name: 'پنل مدیریت' }],
          platform_products: [{ id: '2', code: 'goods', name: 'کالا' }],
        },
      })
    }
    if (call.url.endsWith('/api/v1/modules/add')) {
      return new Promise<Response>((resolve) => {
        releaseAdd = resolve
      })
    }
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    if (created) return jsonResponse(catalogPage([catalogItem('انبارداری'), catalogItem('از فهرست', '10')]))
    return jsonResponse(catalogPage([catalogItem('انبارداری')]))
  })
  const page = await mountPanel()
  try {
    await click([...page.host.querySelectorAll('button')].find((item) => item.textContent?.trim() === '+ افزودن ماژول'))
    const dialog = browser.document.querySelector('[role="dialog"]')
    assert.equal(dialog?.querySelector('h2')?.textContent, 'افزودن ماژول')
    assert.equal(dialog?.closest('main'), null)
    assert.ok(dialog?.closest('.pp-module-modal'))
    assert.equal(dialog?.textContent?.includes('API Required'), false)
    assert.equal([...browser.document.querySelectorAll('button')].some((item) => item.textContent?.includes('ثبت در نمونه')), false)
    assert.equal(browser.document.body.textContent?.includes('در دادهٔ نمونهٔ این صفحه ماند'), false)
    const optionCall = calls.find((call) => call.url.endsWith('/api/v1/platform/modules/form-options/get'))
    assert.equal(optionCall?.body, '{}')
    assert.equal(calls.some((call) => call.url.includes('/api/v1/modules/add')), false)
    await click([...dialog!.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'ثبت'))
    assert.match(dialog?.textContent ?? '', /کد ماژول از ۱ تا ۶۴ نویسه است/)
    assert.equal(calls.some((call) => call.url.includes('/api/v1/modules/add')), false)
    await setControl(labeled('کد یکتای ماژول'), 'desk_note')
    await setControl(labeled('نام ماژول'), 'یادداشت میز')
    await setControl(labeled('دسته‌بندی'), 'common')
    await click(browser.document.querySelector('input[aria-label="admin_panel"]') ?? undefined)
    await setControl(labeled('نحوهٔ واگذاری نمایندگی'), 'manual')
    await setControl(labeled('نحوهٔ واگذاری فروشگاه'), 'manual')
    await click([...dialog!.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'ثبت'))
    await click([...dialog!.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'ثبت'))
    const addCalls = calls.filter((call) => call.url.endsWith('/api/v1/modules/add'))
    assert.equal(addCalls.length, 1, browser.document.querySelector('[role="dialog"]')?.textContent ?? '')
    assert.deepEqual(JSON.parse(addCalls[0]?.body ?? '{}'), {
      code: 'desk_note',
      name: 'یادداشت میز',
      category: 'common',
      area_codes: ['admin_panel'],
      platform_product_codes: [],
      parent_ref: null,
      is_title: false,
      reseller_grant_mode: 'manual',
      store_grant_mode: 'manual',
      auto_grant_with_parent: false,
    })
    assert.equal(browser.document.body.textContent?.includes('ماژول ثبت شد'), false)
    await act(async () => {
      releaseAdd?.(jsonResponse({ error: { code: 'duplicate', message: 'کد تکراری', message_fa: 'کد تکراری', message_en: 'duplicate', request_id: 'req-1' } }, 409))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    await flush()
    assert.match(browser.document.body.textContent ?? '', /ثبت ماژول انجام نشد/)
    assert.equal(browser.document.body.textContent?.includes('کد تکراری'), false)
    assert.equal(browser.document.body.textContent?.includes('ماژول ثبت شد'), false)
    assert.equal(page.host.querySelector('tbody tr b')?.textContent?.trim(), 'انبارداری')
    await click([...browser.document.querySelectorAll('[role="dialog"] button')].find((item) => item.textContent?.trim() === 'ثبت'))
    const createdBody = {
      data: {
        module: {
          module_id: 10,
          module_code: 'desk_note',
          module_name: 'پاسخ ساخت',
          category: 'common',
          parent_module_id: null,
          parent_module_code: null,
          is_title: false,
          reseller_grant_mode: 'manual',
          store_grant_mode: 'manual',
          auto_grant_with_parent: false,
          status: 'active',
        },
        areas: [{ area_id: 1, area_code: 'admin_panel', area_name: 'پنل مدیریت' }],
        platform_product: [],
      },
    }
    await act(async () => {
      created = true
      releaseAdd?.(jsonResponse(createdBody, 201))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    await flush()
    assert.match(browser.document.body.textContent ?? '', /ماژول ثبت شد/)
    assert.equal(browser.document.body.textContent?.includes('پاسخ ساخت'), false)
    assert.equal([...page.host.querySelectorAll('tbody tr b')].some((item) => item.textContent?.trim() === 'از فهرست'), true)
    assert.equal(browser.document.querySelector('[role="dialog"]'), null)
    const before = moduleCalls(calls).length
    const addsBefore = calls.filter((call) => call.url.endsWith('/api/v1/modules/add')).length
    await click([...page.host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'توضیحات'))
    const description = browser.document.querySelector('[role="dialog"]')
    assert.equal(description?.querySelector('h2')?.textContent, 'توضیحات')
    assert.match(description?.textContent ?? '', /انبار/)
    assert.equal(description?.textContent?.includes('API Required'), false)
    assert.equal(browser.document.querySelector('[role="alertdialog"]'), null)
    await click([...browser.document.querySelectorAll('button')].find((item) => item.getAttribute('aria-label') === 'بستن'))
    for (const [label, message] of [
      ['ویرایش', 'moduleEdit وصل نشد'],
      ['غیرفعال', 'وضعیت عوض نشد'],
      ['حذف', 'درخواستی فرستاده نشد'],
    ] as const) {
      await click([...page.host.querySelectorAll('button')].find((item) => item.textContent?.trim() === label))
      const actionDialog = browser.document.querySelector('[role="dialog"]')
      assert.equal(actionDialog?.querySelector('h2')?.textContent, 'API Required')
      assert.match(actionDialog?.textContent ?? '', new RegExp(message))
      assert.equal(browser.document.querySelector('[role="alertdialog"]'), null)
      assert.equal(browser.document.body.textContent?.includes('موفق'), false)
      await click([...browser.document.querySelectorAll('button')].find((item) => item.getAttribute('aria-label') === 'بستن'))
    }
    assert.equal([...page.host.querySelectorAll('tbody tr b')].some((item) => item.textContent?.trim() === 'از فهرست'), true)
    assert.equal(moduleCalls(calls).length, before)
    assert.equal(calls.filter((call) => call.url.endsWith('/api/v1/modules/add')).length, addsBefore)
    assert.equal(calls.some((call) => call.url.includes('/api/v1/modules/edit')), false)
  } finally {
    await page.close()
  }
})

test('display pages number loaded rows in tens and a status change restarts at 1', async () => {
  const calls = installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    const parsed = JSON.parse(call.body || '{}') as { status?: string }
    if (parsed.status === 'inactive') return jsonResponse(catalogPage([catalogItem('حسابداری', '30', 'inactive')]))
    const items = Array.from({ length: 12 }, (_, index) => {
      const number = index + 1
      const name = number === 1 ? 'نخست' : number === 2 ? 'بی‌توضیح' : number === 11 ? 'یازدهم' : number === 12 ? 'دوازدهم' : `مورد ${number}`
      return { ...catalogItem(name, String(number)), description: number === 2 ? null : 'متن ثابت' }
    })
    return jsonResponse(catalogPage(items))
  })
  const page = await mountPanel()
  try {
    const numbers = () => [...page.host.querySelectorAll('tbody tr')].map((row) => row.querySelector('td')?.textContent?.trim())
    assert.deepEqual(numbers(), ['۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹', '۱۰'])
    assert.equal(page.host.textContent?.includes('یازدهم'), false)
    assert.deepEqual(
      [...page.host.querySelectorAll('nav[aria-label="صفحه‌های نمایش"] button')].map((item) => item.textContent?.trim()),
      ['۱', '۲'],
    )
    const blank = [...page.host.querySelectorAll('tbody tr')].find((row) => row.textContent?.includes('بی‌توضیح'))
    await click([...blank!.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'توضیحات'))
    const description = browser.document.querySelector('[role="dialog"]')
    assert.equal(description?.querySelector('h2')?.textContent, 'توضیحات')
    assert.match(description?.textContent ?? '', /توضیحی نیست/)
    assert.equal(moduleCalls(calls).length, 1)
    await click([...browser.document.querySelectorAll('button')].find((item) => item.getAttribute('aria-label') === 'بستن'))
    await click([...page.host.querySelectorAll('button')].find((item) => item.textContent?.trim() === 'بعدی'))
    assert.deepEqual(numbers(), ['۱۱', '۱۲'])
    assert.match(page.host.textContent ?? '', /یازدهم/)
    assert.equal(page.host.textContent?.includes('نخست'), false)
    assert.equal([...page.host.querySelectorAll('nav[aria-label="صفحه‌های نمایش"] button')].some((item) => item.textContent?.trim() === '۳'), false)
    await chooseStatus('inactive')
    assert.deepEqual(numbers(), ['۱'])
    assert.match(page.host.textContent ?? '', /حسابداری/)
    assert.equal(page.host.textContent?.includes('یازدهم'), false)
    assert.equal(moduleCalls(calls).at(-1)?.body, '{"status":"inactive"}')
    assert.equal(moduleCalls(calls).some((call) => call.body.includes('limit')), false)
  } finally {
    await page.close()
  }
})

test('a larger total_count does not draw empty display pages', async () => {
  installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return jsonResponse({
      data: {
        modules: [catalogItem('انبارداری'), { ...catalogItem('دوم', '2'), description: 'کوتاه' }],
        total_count: '75',
        has_more: false,
        next_after_id: null,
      },
    })
  })
  const page = await mountPanel()
  try {
    assert.equal(page.host.querySelectorAll('tbody tr').length, 2)
    assert.deepEqual(
      [...page.host.querySelectorAll('nav[aria-label="صفحه‌های نمایش"] button')].map((item) => item.textContent?.trim()),
      ['۱'],
    )
    assert.equal(page.host.textContent?.includes('۷۵'), false)
    assert.match(page.host.textContent ?? '', /۲ ماژول/)
  } finally {
    await page.close()
  }
})

async function mountRoute(url: string) {
  browser.history.replaceState(null, '', url)
  browser.document.body.textContent = ''
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(BrowserRouter, null, createElement(PanelRoutes, { landing: createElement('div', null, 'public') })))
  })
  await flush()
  return async () => {
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
}

test('module routes stay in one shell and block a missing module', async () => {
  clearStoredPanelSession()
  installFetch(() => jsonResponse({}, 404))
  const unauthenticated = await mountRoute('https://panel.joorweb.com/dashboard/modules')
  try {
    assert.equal(browser.location.pathname, '/login')
    assert.equal(browser.document.querySelector('.platform-panel'), null)
  } finally {
    await unauthenticated()
  }

  saveSession([moduleRow('stores', 'فروشگاه‌ها')])
  const calls = installFetch(() => jsonResponse(catalogPage([catalogItem('انبارداری')])))
  const blocked = await mountRoute('https://panel.joorweb.com/dashboard/modules')
  try {
    const main = browser.document.querySelector('main.pp-view')
    assert.equal(main?.getAttribute('data-module-state'), 'denied')
    assert.match(main?.textContent ?? '', /این بخش برای این ناحیه مجاز نیست/)
    assert.equal(main?.textContent?.includes('انبارداری'), false)
    assert.equal(moduleCalls(calls).length, 0)
    assert.equal(browser.document.querySelectorAll('.platform-panel').length, 1)
  } finally {
    await blocked()
  }

  saveSession()
  const allowedCalls = installFetch((call) => {
    if (!call.url.endsWith('/api/v1/modules/get')) return jsonResponse({}, 404)
    return jsonResponse(catalogPage([catalogItem('انبارداری')]))
  })
  const allowed = await mountRoute('https://panel.joorweb.com/dashboard/modules')
  try {
    assert.equal(browser.location.pathname, '/dashboard/modules')
    assert.match(browser.document.body.textContent ?? '', /انبارداری/)
    assert.equal(moduleCalls(allowedCalls).length, 1)
    assert.equal(moduleCalls(allowedCalls)[0]?.body, '{}')
    assert.equal(browser.document.querySelectorAll('.platform-panel').length, 1)
  } finally {
    await allowed()
  }
})
