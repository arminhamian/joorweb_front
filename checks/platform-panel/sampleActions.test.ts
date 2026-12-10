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
const { samplePanelArea, samplePanelRequested } = await import('../../src/platform-panel/samplePanel.tsx')
const { SamplePanelScreen } = await import('../../src/platform-panel/samplePanel.tsx')

const now = 1_700_000_000_000
const saved = 'در دادهٔ نمونهٔ این صفحه ماند و به سرور فرستاده نشد.'
let fetchCalls = 0
globalThis.fetch = (async () => {
  fetchCalls += 1
  throw new Error('sample actions must not call the network')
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

test('the local sample panel is not a login and is off outside development', async () => {
  assert.equal(samplePanelRequested('http://localhost:5173/login?sample-panel=1', false), false)
  assert.equal(samplePanelRequested('http://localhost:5173/login', true), false)
  assert.equal(samplePanelRequested('http://localhost:5173/login?sample-panel=1', true), true)
  const area = samplePanelArea()
  assert.equal(area.area_name, 'نمونهٔ آزمایشی — بدون ورود')
  assert.equal('token' in area, false)
  assert.equal(area.addresses.length, 0)

  const calls: string[] = []
  const previous = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    calls.push(String(input))
    return new Response('{}', { status: 500 })
  }) as typeof fetch
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  try {
    await act(async () => {
      root.render(createElement(SamplePanelScreen))
    })
    assert.equal(calls.some((url) => url.includes('/api/v1/auth/login')), false)
    assert.equal(calls.length, 0)
  } finally {
    globalThis.fetch = previous
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
})

test('the modules list does not render sample rows or call the catalog without a session', async () => {
  const page = await mount('modules', { page: 'modules' })
  try {
    assert.equal(page.db().modules.some((item) => item.name === 'فروشگاه‌ساز'), true)
    assert.equal(page.db().modules.some((item) => item.name === 'نظرات و پرسش'), true)
    assert.equal(browser.document.body.textContent?.includes('فروشگاه‌ساز'), false)
    assert.equal(browser.document.body.textContent?.includes('نظرات و پرسش'), false)
    assert.equal(fetchCalls, 0)
  } finally {
    await page.close()
  }
})

test('attribute delete and assignment cancel stay in sample memory', async () => {
  const attributes = await mount('attributes', { page: 'attributes' })
  try {
    await click(button(browser.document, 'حذف'))
    await click(button(browser.document.querySelector('[role="alertdialog"]') ?? browser.document, 'انصراف'))
    assert.equal(attributes.db().attributes.some((item) => item.name === 'صنعت فروشگاه'), true)
    await click(button(browser.document, 'حذف'))
    await click(button(browser.document.querySelector('[role="alertdialog"]') ?? browser.document, 'حذف از نمونه'))
    assert.equal(attributes.db().attributes.some((item) => item.name === 'صنعت فروشگاه'), false)
    assert.equal(attributes.db().attributes[0]?.name, 'رنگ برند')
    assert.equal(attributes.toasts.at(-1), saved)
  } finally {
    await attributes.close()
  }

  const assignments = await mount('assignments', { page: 'assignments' })
  try {
    const target = assignments.db().assignments.find((item) => item.userId === 102 && item.status === 'active')
    assert.ok(target)
    await click(button(browser.document, 'لغو تخصیص'))
    await click(button(browser.document.querySelector('[role="alertdialog"]') ?? browser.document, 'انصراف'))
    assert.equal(assignments.db().assignments.find((item) => item.id === target.id)?.status, 'active')
    await click(button(browser.document, 'لغو تخصیص'))
    await click(button(browser.document.querySelector('[role="alertdialog"]') ?? browser.document, 'لغو در نمونه'))
    assert.equal(assignments.db().assignments.find((item) => item.id === target.id)?.status, 'cancelled')
    assert.match(browser.document.body.textContent ?? '', /لغو شده/)
    assert.equal(assignments.toasts.at(-1), saved)
  } finally {
    await assignments.close()
  }
})

test('wallet and debit validate, cancel, and change only the sample balance', async () => {
  const page = await mount('users', { page: 'user', id: 102 })
  try {
    const start = page.db().wallets.find((item) => item.userId === 102)?.balance ?? 0
    await click(button(browser.document, '+ شارژ کیف پول'))
    assert.equal(browser.document.querySelector('[role="dialog"] h2')?.textContent, 'شارژ کیف پول — نگار سلطانی')
    assert.match(browser.document.body.textContent ?? '', /به سرور فرستاده نمی‌شود/)
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /مبلغ معتبر نیست/)
    await setControl(labeled('مبلغ (تومان)'), '1,000')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /مبلغ معتبر نیست/)
    await setControl(labeled('مبلغ (تومان)'), '۲۰۰۰')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'انصراف'))
    assert.equal(page.db().wallets.find((item) => item.userId === 102)?.balance, start)
    assert.equal(browser.document.querySelector('[role="dialog"]'), null)

    await click(button(browser.document, '+ شارژ کیف پول'))
    await setControl(labeled('مبلغ (تومان)'), '۲۰۰۰')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    const charged = page.db().wallets.find((item) => item.userId === 102)?.balance
    assert.equal(charged, start + 2000)
    const charge = page.db().transactions[0]
    assert.equal(charge?.type, 'charge')
    assert.equal(charge?.amount, 2000)
    assert.equal(charge?.desc, 'شارژ دستی کیف پول')
    assert.equal(charge?.method, 'زرین‌پال')
    assert.match(charge?.ref ?? '', /^CH-/)
    assert.match(browser.document.body.textContent ?? '', /شارژ دستی کیف پول/)
    assert.equal(page.toasts.at(-1), saved)

    await click(button(browser.document, 'برداشت / بدهکار'))
    assert.match(browser.document.querySelector('[role="dialog"] h2')?.textContent ?? '', /برداشت \/ بدهکار/)
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /مبلغ معتبر نیست/)
    await setControl(labeled('مبلغ (تومان)'), String((charged ?? 0) + 1))
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.match(browser.document.body.textContent ?? '', /موجودی کافی نیست/)
    assert.equal(page.db().wallets.find((item) => item.userId === 102)?.balance, charged)
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'انصراف'))
    assert.equal(page.db().wallets.find((item) => item.userId === 102)?.balance, charged)

    await click(button(browser.document, 'برداشت / بدهکار'))
    await setControl(labeled('مبلغ (تومان)'), '500')
    await click(button(browser.document.querySelector('[role="dialog"]') ?? browser.document, 'ثبت در نمونه'))
    assert.equal(page.db().wallets.find((item) => item.userId === 102)?.balance, (charged ?? 0) - 500)
    const debit = page.db().transactions[0]
    assert.equal(debit?.type, 'debit')
    assert.equal(debit?.amount, 500)
    assert.equal(debit?.desc, 'برداشت دستی')
    assert.equal(debit?.method, 'تعدیل دستی')
    assert.match(debit?.ref ?? '', /^DB-/)
    assert.equal(page.toasts.at(-1), saved)
    assert.equal(fetchCalls, 0)
  } finally {
    await page.close()
  }
})

test('the experimental screen shows the sample banner and no sign-in', async () => {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root = createRoot(host)
  await act(async () => {
    root.render(createElement(SamplePanelScreen))
  })
  try {
    assert.match(browser.document.body.textContent ?? '', /این ورود نیست/)
    assert.match(browser.document.body.textContent ?? '', /توکنی وجود ندارد/)
    assert.equal(browser.document.querySelector('input[type="password"]'), null)
    assert.equal(browser.document.querySelector('[data-sample-session="local"]')?.getAttribute('data-area'), 'platform_panel')
    assert.match(browser.document.body.textContent ?? '', /بدون ورود/)
  } finally {
    await act(async () => {
      root.unmount()
    })
    host.remove()
  }
})
