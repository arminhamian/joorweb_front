import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'

const browser = new Window({ url: 'http://localhost:5173/login' })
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

await register(new URL('./ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { PanelLogin } = await import('../../src/components/PanelLogin/PanelLogin.tsx')
const { readAppRoute } = await import('../../src/login/route.ts')

const platformIntro =
  'تمام بخش‌های پلتفرم جوروب را یکپارچه مدیریت کنید. فروشگاه‌ها، کاربران، ماژول‌ها و عملیات پلتفرم در یک پنل مدیریتی در دسترس شما هستند.'

const sampleStoreCopy = [
  'فروشگاه نمونه',
  'پنل مدیریت فروشگاه',
  'بفرمایید پشت میز فروشگاه.',
  'سفارش‌ها و کالاها این طرف منتظر شما هستند.',
  '© فروشگاه اینترنتی نمونه',
  'نام کاربری و رمز عبور فروشگاه را بنویسید.',
]

async function show(url: string) {
  browser.localStorage.clear()
  window.location.href = url
  document.body.textContent = ''
  const host = document.createElement('div')
  document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PanelLogin))
  })
  return root
}

function supportLink() {
  const link = document.querySelector('a[href="tel:09024521213"]')
  assert.ok(link)
  assert.equal(link.tagName, 'A')
  assert.equal(link.getAttribute('href'), 'tel:09024521213')
  assert.equal(link.textContent, '09024521213')
}

test('localhost shows the platform login and not the sample store', async () => {
  const root = await show('http://localhost:5173/login')
  const text = document.body.textContent ?? ''
  assert.match(text, /جوروب/)
  assert.match(text, /پنل مدیریت پلتفرم/)
  assert.equal(text.includes(platformIntro), true)
  for (const sample of sampleStoreCopy) assert.equal(text.includes(sample), false)
  assert.equal(document.title, 'ورود | پنل مدیریت پلتفرم')
  supportLink()
  assert.equal(window.location.hostname, 'localhost')
  await act(async () => root.unmount())
})

test('127.0.0.1 shows the platform login and not the sample store', async () => {
  const root = await show('http://127.0.0.1:5173/login')
  const text = document.body.textContent ?? ''
  assert.match(text, /جوروب/)
  assert.match(text, /پنل مدیریت پلتفرم/)
  assert.equal(text.includes(platformIntro), true)
  for (const sample of sampleStoreCopy) assert.equal(text.includes(sample), false)
  supportLink()
  assert.equal(window.location.hostname, '127.0.0.1')
  await act(async () => root.unmount())
})

test('panel.joorweb.com shows the platform login and not the sample store', async () => {
  const root = await show('https://panel.joorweb.com/')
  const text = document.body.textContent ?? ''
  assert.match(text, /جوروب/)
  assert.match(text, /پنل مدیریت پلتفرم/)
  assert.equal(text.includes(platformIntro), true)
  for (const sample of sampleStoreCopy) assert.equal(text.includes(sample), false)
  assert.equal(document.title, 'ورود | پنل مدیریت پلتفرم')
  supportLink()
  await act(async () => root.unmount())
})

test('a shop hostname keeps the current store copy', async () => {
  const root = await show('https://shop.example.com/admin')
  const text = document.body.textContent ?? ''
  assert.match(text, /فروشگاه نمونه/)
  assert.match(text, /پنل مدیریت فروشگاه/)
  assert.match(text, /بفرمایید پشت میز فروشگاه\./)
  assert.match(text, /سفارش‌ها و کالاها این طرف منتظر شما هستند\./)
  assert.equal(text.includes(platformIntro), false)
  assert.equal(text.includes('پنل مدیریت پلتفرم'), false)
  supportLink()
  assert.equal(readAppRoute('https://shop.example.com/admin', { development: undefined }).view, 'landing')
  await act(async () => root.unmount())
})
