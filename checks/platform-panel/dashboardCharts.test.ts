import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { LoginArea, LoginModule } from '../../src/api/authLogin.ts'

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
  IS_REACT_ACT_ENVIRONMENT: true,
})) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
}

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { readFileSync } = await import('node:fs')
const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')

const style = browser.document.createElement('style')
style.textContent = readFileSync(new URL('../../src/platform-panel/platform-panel.css', import.meta.url), 'utf8')
browser.document.head.append(style)

function moduleRow(code: string, name: string): LoginModule {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: null,
    parent_module_name: null,
    is_title: false,
  }
}

function area(): LoginArea {
  return {
    area_id: 8,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules: [moduleRow('stores', 'فروشگاه‌ها')],
    menu_nodes: [{ ...moduleRow('stores', 'فروشگاه‌ها'), display_only: true }],
    addresses: [],
  }
}

test('dashboard charts replace the day and plan tables', async () => {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: area() }))
  })
  const main = host.querySelector('main')
  assert.ok(main)
  const figures = [...main.querySelectorAll('figure')]
  const revenue = figures.find((figure) => figure.querySelector('figcaption')?.textContent === 'روند درآمد ماژول و اشتراک')
  const plans = figures.find((figure) => figure.querySelector('figcaption')?.textContent === 'توزیع طرح فروشگاه‌ها')
  assert.ok(revenue)
  assert.ok(plans)
  assert.equal(revenue.querySelector('table'), null)
  assert.equal(plans.querySelector('table'), null)
  assert.equal([...main.querySelectorAll('th')].some((cell) => cell.textContent === 'روز'), false)
  assert.equal([...main.querySelectorAll('th')].some((cell) => cell.textContent === 'طرح'), false)
  assert.ok(revenue.querySelector('svg.pp-line'))
  assert.ok(plans.querySelector('svg.pp-columns'))
  assert.match(revenue.textContent ?? '', /مبلغ/)
  for (const label of ['پایه', 'حرفه‌ای', 'سازمانی', 'تعداد']) {
    assert.match(plans.textContent ?? '', new RegExp(label))
  }
  assert.ok(main.querySelector('table'))
  const lineStyle = browser.getComputedStyle(revenue.querySelector('svg.pp-line') as Element)
  browser.happyDOM.setViewport({ width: 390, height: 800 })
  assert.equal(lineStyle.width, '100%')
  await act(async () => {
    root.unmount()
  })
})
