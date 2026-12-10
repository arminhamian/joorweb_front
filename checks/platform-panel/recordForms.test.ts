import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { MenuPageId, PanelTarget } from '../../src/platform-panel/sourcePages.ts'
import type { DemoDb } from '../../src/platform-panel/demoDb.ts'

const browser = new Window({ url: 'http://localhost:5173/', width: 1280, height: 900 })
for (const [name, value] of Object.entries({
  window: browser,
  document: browser.document,
  HTMLElement: browser.HTMLElement,
  Element: browser.Element,
  Node: browser.Node,
  DocumentFragment: browser.DocumentFragment,
  MutationObserver: browser.MutationObserver,
  getComputedStyle: browser.getComputedStyle.bind(browser),
  requestAnimationFrame: browser.requestAnimationFrame.bind(browser),
  cancelAnimationFrame: browser.cancelAnimationFrame.bind(browser),
  sessionStorage: browser.sessionStorage,
  localStorage: browser.localStorage,
  IS_REACT_ACT_ENVIRONMENT: true,
})) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
}

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { act, createElement, useState } = await import('react')
const { createRoot } = await import('react-dom/client')
const { createDemoDb } = await import('../../src/platform-panel/demoDb.ts')
const { PanelModulePage } = await import('../../src/platform-panel/PanelViews.tsx')
const { clearStoredPanelSession, saveStoredPanelSession } = await import('../../src/panel-login/storedSession.ts')

const now = 1_700_000_000_000
const saved = 'در دادهٔ نمونهٔ این صفحه ماند و به سرور فرستاده نشد.'
let storageWrites = 0
let fetchCalls = 0
const storageSet = browser.localStorage.setItem.bind(browser.localStorage)
browser.localStorage.setItem = ((...args: Parameters<Storage['setItem']>) => {
  storageWrites += 1
  return storageSet(...args)
}) as Storage['setItem']
globalThis.fetch = (async () => {
  fetchCalls += 1
  throw new Error('create and edit must not call the network')
}) as typeof fetch

function button(scope: ParentNode, text: string): HTMLButtonElement | undefined {
  return [...scope.querySelectorAll('button')].find((item) => item.textContent?.trim() === text)
}

function labeled(text: string): HTMLElement | null {
  const label = [...browser.document.querySelectorAll('label')].reverse().find((item) => item.textContent?.trim() === text)
  const id = label?.getAttribute('for')
  return id ? browser.document.getElementById(id) : null
}

async function click(node: HTMLElement | undefined) {
  assert.ok(node)
  await act(async () => {
    node.click()
  })
}

async function setControl(node: HTMLElement | null, value: string) {
  assert.ok(node)
  await act(async () => {
    const prototype = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node), 'value')
    prototype?.set?.call(node, value)
    const eventName = node instanceof browser.HTMLSelectElement ? 'change' : 'input'
    node.dispatchEvent(new browser.Event(eventName, { bubbles: true }))
  })
}

async function mount(moduleCode: MenuPageId, view: PanelTarget) {
  const host = browser.document.createElement('div')
  host.className = 'platform-panel'
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  let current = createDemoDb(now)
  const toasts: string[] = []
  function Page() {
    const [db, setDb] = useState(current)
    return createElement(PanelModulePage, {
      moduleCode,
      db,
      now,
      view,
      onOpen() {},
      onChange(next: DemoDb) {
        current = next
        setDb(next)
      },
      onToast(message: string) {
        toasts.push(message)
      },
    })
  }
  await act(async () => {
    root.render(createElement(Page))
  })
  return {
    toasts,
    db: () => current,
    async close() {
      await act(async () => {
        root.unmount()
      })
      host.remove()
    },
  }
}

test('store create validates and does not write sample memory or call the network', async () => {
  const page = await mount('stores', { page: 'stores' })
  try {
    const before = page.db().stores.length
    await click(button(browser.document, '+ فروشگاه جدید'))
    const dialog = browser.document.querySelector('[role="dialog"]')
    assert.equal(dialog?.querySelector('h2')?.textContent, 'فروشگاه جدید')
    assert.equal(dialog?.querySelector('[data-sample="memory"]'), null)
    const boxes = [...(dialog?.querySelectorAll('input[type="checkbox"]') ?? [])]
    assert.equal(boxes.length, 2)
    for (const box of boxes) {
      assert.equal(box.classList.contains('pp-input'), false)
      assert.equal(box.classList.contains('jw-checkbox'), true)
      assert.equal(box.closest('.pp-check') instanceof browser.Element, true)
    }
    await click(button(dialog ?? browser.document, 'ثبت'))
    assert.match(browser.document.body.textContent ?? '', /نام فروشگاه الزامی است/)
    assert.equal(browser.document.querySelector('[role="dialog"]'), dialog)
    assert.equal(page.db().stores.length, before)
    assert.equal(page.toasts.length, 0)

    await setControl(labeled('نام فروشگاه'), 'فروشگاه لغو')
    await click(button(dialog ?? browser.document, 'انصراف'))
    assert.equal(browser.document.querySelector('[role="dialog"]'), null)
    assert.equal(page.db().stores.some((item) => item.name === 'فروشگاه لغو'), false)

    await click(button(browser.document, '+ فروشگاه جدید'))
    await setControl(labeled('نام فروشگاه'), 'فروشگاه آزمایشی')
    const open = browser.document.querySelector('[role="dialog"]')
    assert.ok(open instanceof browser.HTMLElement)
    await act(async () => {
      open.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    })
    assert.equal(browser.document.querySelector('[role="dialog"]'), null)
    assert.equal(page.db().stores.some((item) => item.name === 'فروشگاه آزمایشی'), false)

    await click(button(browser.document, '+ فروشگاه جدید'))
    await setControl(labeled('نام فروشگاه'), 'فروشگاه آزمایشی')
    const backdrop = browser.document.querySelector('[aria-label="بستن"]')
    assert.ok(backdrop instanceof browser.HTMLElement)
    await click(backdrop)
    assert.equal(page.db().stores.some((item) => item.name === 'فروشگاه آزمایشی'), false)
    assert.equal(fetchCalls, 0)
    assert.equal(storageWrites, 0)
  } finally {
    await page.close()
  }
})

test('store create continues only after HTTP 201 and keeps the id a string', async () => {
  const calls: { pathname: string; body: string; status?: number }[] = []
  const previous = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const pathname = new URL(String(input)).pathname
    const body = String(init?.body ?? '')
    calls.push({ pathname, body })
    if (pathname === '/api/v1/platform/stores/get') {
      const parsed = JSON.parse(body || '{}') as { target_store_id?: string; store_type_code?: string }
      if (parsed.target_store_id) {
        return new Response(JSON.stringify({
          data: {
            store: {
              store_id: parsed.target_store_id,
              name: 'فروشگاه آزمایشی',
              status: 'open',
              store_type_code: parsed.store_type_code,
              parent_store_id: '2',
              parent_store_name: 'جوروب',
              parent_store_type_code: 'org',
              created_at: '2026-06-01T08:30:00.000Z',
            },
          },
        }), { status: 200, headers: { 'Content-Type': 'application/json' } })
      }
      return new Response(JSON.stringify({
        data: { items: [], total_count: '0', has_more: false, next_after_id: null },
      }), { status: 200, headers: { 'Content-Type': 'application/json' } })
    }
    if (pathname === '/api/v1/stores') {
      return new Response(JSON.stringify({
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
            store_path: '/',
            admin_host: 'admin.joorweb.test',
            admin_path: '/',
            customer_host: 'customer.joorweb.test',
            customer_path: '/',
            store_type_code: 'STORE_SHOP',
            host_status: 'active',
          },
        },
      }), { status: 201, headers: { 'Content-Type': 'application/json' } })
    }
    return new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } })
  }) as typeof fetch
  saveStoredPanelSession({
    token: 'ab'.repeat(32),
    token_type: 'Bearer',
    expires_at: '2099-01-01T00:00:00.000Z',
    username: 'ada',
    user: { first_name: 'نرگس', last_name: null, display_name: 'نرگس' },
    area: {
      area_id: 8,
      area_code: 'platform_panel',
      area_name: 'پنل',
      modules: [],
      menu_nodes: [],
      addresses: [],
    },
  })
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  let view: PanelTarget = { page: 'stores' }
  function Page() {
    const [db, setDb] = useState(createDemoDb(now))
    const [current, setCurrent] = useState(view)
    view = current
    return createElement(PanelModulePage, {
      moduleCode: 'stores',
      db,
      now,
      view: current,
      onOpen(next: PanelTarget) {
        view = next
        setCurrent(next)
      },
      onChange: setDb,
      onToast() {},
    })
  }
  try {
    await act(async () => {
      root.render(createElement(Page))
    })
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    await click(button(browser.document, '+ فروشگاه جدید'))
    await setControl(labeled('شناسهٔ فروشگاه والد'), '2')
    await setControl(labeled('شناسهٔ مشتری مالک'), '104')
    await setControl(labeled('نام فروشگاه'), 'فروشگاه آزمایشی')
    await setControl(labeled('نام یکتا'), 'fixture-shop')
    await setControl(labeled('نام کاربری مدیریت'), 'fixture_owner')
    await setControl(labeled('رمز مدیریت'), 'secret-value')
    await setControl(labeled('کد محصول پلتفرم'), 'goods_store')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت'))
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await new Promise((resolve) => setTimeout(resolve, 0))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const create = calls.find((call) => call.pathname === '/api/v1/stores')
    assert.ok(create)
    const sent = JSON.parse(create.body) as { store_id?: unknown; module_package_code: null; parent_store_id: number }
    assert.equal(sent.parent_store_id, 2)
    assert.equal(sent.module_package_code, null)
    assert.equal('store_id' in sent, false)
    assert.equal(browser.document.querySelector('[role="dialog"]'), null)
    assert.equal(view.page, 'store')
    if (view.page === 'store' && 'storeId' in view) {
      assert.equal(view.storeId, '55')
      assert.equal(view.storeTypeCode, 'STORE_SHOP')
    }
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const text = browser.document.body.textContent ?? ''
    assert.match(text, /فروشگاه آزمایشی/)
    assert.match(text, /open/)
    assert.match(text, /اطلاعات موجود نیست/)
    assert.equal(text.includes('مالک:'), false)
    assert.equal(text.includes('تهران'), false)
    assert.equal(text.includes('۰۲۱'), false)
    assert.equal(text.includes('سازمانی'), false)
    const detail = calls.find((call) => call.pathname === '/api/v1/platform/stores/get' && call.body.includes('target_store_id'))
    assert.equal(detail?.body, '{"target_store_id":"55","store_type_code":"STORE_SHOP"}')
  } finally {
    await act(async () => {
      root.unmount()
    })
    host.remove()
    globalThis.fetch = previous
    clearStoredPanelSession()
  }
})

test('a numeric store target does not show sample detail or call the network', async () => {
  const page = await mount('stores', { page: 'store', id: 201 })
  try {
    assert.equal(browser.document.body.textContent?.includes('دیجی‌استایل'), false)
    assert.equal(button(browser.document, 'ویرایش'), undefined)
    assert.equal(button(browser.document, 'تعلیق فروشگاه'), undefined)
    assert.equal(button(browser.document, 'فعال‌سازی'), undefined)
    assert.match(browser.document.body.textContent ?? '', /این فروشگاه وجود ندارد/)
    assert.equal(page.db().stores.find((item) => item.id === 201)?.name, 'دیجی‌استایل')
    assert.equal(fetchCalls, 0)
  } finally {
    await page.close()
  }
})

test('user create and edit validate and stay in sample memory', async () => {
  const page = await mount('users', { page: 'users' })
  try {
    await click(button(browser.document, '+ افزودن کاربر'))
    await setControl(labeled('نام و نام خانوادگی'), 'کاربر آزمایشی')
    await setControl(labeled('موبایل'), '123')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /موبایل معتبر نیست/)
    assert.equal(page.db().users.some((item) => item.name === 'کاربر آزمایشی'), false)
    await setControl(labeled('موبایل'), '۰۹۱۲۰۰۰۰۰۹۹')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    const created = page.db().users.find((item) => item.name === 'کاربر آزمایشی')
    assert.equal(created?.mobile, '09120000099')
    assert.equal(created?.status, 'active')
    assert.equal(page.db().wallets.find((item) => item.userId === created?.id)?.balance, 0)
    assert.match(browser.document.body.textContent ?? '', /کاربر آزمایشی/)
    assert.equal(page.toasts.at(-1), saved)
  } finally {
    await page.close()
  }

  const detail = await mount('users', { page: 'user', id: 102 })
  try {
    assert.ok(button(browser.document, '+ شارژ کیف پول'))
    assert.ok(button(browser.document, 'برداشت / بدهکار'))
    await click(button(browser.document, 'ویرایش'))
    await setControl(labeled('نام و نام خانوادگی'), 'نگار ویرایش')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.equal(browser.document.querySelector('h1')?.textContent, 'نگار ویرایش')
    assert.equal(detail.db().wallets.find((item) => item.userId === 102)?.balance, page.db().wallets.find((item) => item.userId === 102)?.balance)
  } finally {
    await detail.close()
  }
})

test('module add opens the contract form and does not write the sample', async () => {
  const page = await mount('modules', { page: 'modules' })
  try {
    const before = page.db().modules.length
    await click(button(browser.document, '+ افزودن ماژول'))
    const dialog = browser.document.querySelector('[role="dialog"]')
    assert.equal(dialog?.querySelector('h2')?.textContent, 'افزودن ماژول')
    assert.equal(dialog?.textContent?.includes('moduleAdd وصل نشد'), false)
    assert.equal(button(dialog ?? browser.document, 'ثبت در نمونه'), undefined)
    assert.equal(button(browser.document, 'ویرایش'), undefined)
    assert.equal(page.db().modules.length, before)
    assert.equal(page.toasts.length, 0)
    assert.equal(fetchCalls, 0)
  } finally {
    await page.close()
  }
})

test('assignment create rejects a duplicate and edit changes the visible status', async () => {
  const page = await mount('assignments', { page: 'assignments' })
  try {
    assert.ok(button(browser.document, 'لغو تخصیص'))
    await click(button(browser.document, '+ تخصیص ماژول'))
    const dialog = browser.document.querySelector('[role="dialog"]')
    assert.equal(dialog?.querySelector('h2')?.textContent, 'تخصیص ماژول')
    const moduleSelect = labeled('ماژول')
    assert.ok(moduleSelect instanceof browser.HTMLSelectElement)
    assert.equal([...moduleSelect.options].some((option) => option.textContent === 'نظرات و پرسش'), false)
    await click(button(dialog ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /این ماژول از قبل برای این فروشگاه فعال است/)
    assert.equal(page.toasts.length, 0)
    const seo = [...moduleSelect.options].find((option) => option.textContent === 'سئو و بازاریابی')
    assert.ok(seo)
    await setControl(moduleSelect, seo.value)
    const day = browser.document.querySelector('.pp-date-day')
    assert.ok(day instanceof browser.HTMLElement)
    await click(day)
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /سئو و بازاریابی/)
    assert.equal(page.toasts.at(-1), saved)

    const before = page.db().assignments.find((item) => item.userId === 102 && item.moduleId === 1 && item.status === 'active')
    assert.ok(before)
    await click(button(browser.document, 'ویرایش'))
    const status = labeled('وضعیت')
    assert.ok(status instanceof browser.HTMLSelectElement)
    await setControl(status, 'expired')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'انصراف'))
    assert.equal(page.db().assignments.find((item) => item.id === before.id)?.status, 'active')
    await click(button(browser.document, 'ویرایش'))
    const statusAgain = labeled('وضعیت')
    assert.ok(statusAgain instanceof browser.HTMLSelectElement)
    await setControl(statusAgain, 'expired')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.equal(page.db().assignments.find((item) => item.id === before.id)?.status, 'expired')
    assert.match(browser.document.body.textContent ?? '', /منقضی/)

    await click(button(browser.document, 'بر اساس ماژول'))
    assert.ok(button(browser.document, '+ تخصیص به کاربر'))
  } finally {
    await page.close()
  }
})

test('attribute create and edit keep existing values in sample memory', async () => {
  const page = await mount('attributes', { page: 'attributes' })
  try {
    assert.ok(button(browser.document, 'حذف'))
    await click(button(browser.document, '+ اتریبیوت جدید'))
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /نام اتریبیوت الزامی است/)
    await setControl(labeled('نام'), 'ویژگی آزمایشی')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'انصراف'))
    assert.equal(page.db().attributes.some((item) => item.name === 'ویژگی آزمایشی'), false)

    await click(button(browser.document, '+ اتریبیوت جدید'))
    await setControl(labeled('نام'), 'ویژگی آزمایشی')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    const created = page.db().attributes.find((item) => item.name === 'ویژگی آزمایشی')
    assert.deepEqual(created?.values, [])
    assert.match(browser.document.body.textContent ?? '', /ویژگی آزمایشی/)

    await click([...browser.document.querySelectorAll('button')].find((item) => item.textContent?.includes('رنگ برند')))
    const kept = page.db().attributes.find((item) => item.name === 'رنگ برند')?.values.map((item) => item.name)
    await click(button(browser.document, 'ویرایش'))
    await setControl(labeled('نام'), 'رنگ برند ویرایش')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.deepEqual(page.db().attributes.find((item) => item.name === 'رنگ برند ویرایش')?.values.map((item) => item.name), kept)
    assert.match(browser.document.body.textContent ?? '', /نیلی/)
    assert.equal(page.toasts.at(-1), saved)
    assert.equal(fetchCalls, 0)
    assert.equal(storageWrites, 0)
  } finally {
    await page.close()
  }
})
