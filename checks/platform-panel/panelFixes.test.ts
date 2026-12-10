import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { LoginArea, LoginMenuNode, LoginModule } from '../../src/api/authLogin.ts'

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

const { readFileSync } = await import('node:fs')
const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')
const { resolveModule } = await import('../../src/platform-panel/permissionResolution.ts')
const { menuPageLabels } = await import('../../src/platform-panel/sourcePages.ts')

const css = readFileSync(new URL('../../src/platform-panel/platform-panel.css', import.meta.url), 'utf8')
const style = browser.document.createElement('style')
style.textContent = `${css}
header{position:fixed;top:0;right:0;left:0;z-index:50;padding:12px 0}
nav{display:flex;gap:26px;flex:1}`
browser.document.head.append(style)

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

function area(modules: LoginModule[], menu: LoginMenuNode[]): LoginArea {
  return {
    area_id: 8,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules,
    menu_nodes: menu,
    addresses: [],
  }
}

function labelOf(item: Element): string | null | undefined {
  return item.querySelector('.pp-menu-label')?.textContent
}

function setViewport(width: number, height: number) {
  browser.happyDOM.setViewport({ width, height })
}

async function render(props: { area: LoginArea; username?: string }) {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, props))
  })
  const panel = host.querySelector('.platform-panel')
  assert.ok(panel)
  return {
    host,
    panel,
    root,
    unmount: async () => {
      await act(async () => {
        root.unmount()
      })
      host.remove()
    },
  }
}

test('the stores action stays inside the stores section at more than one viewport', async () => {
  const loginArea = area(
    [moduleRow('stores', 'فروشگاه‌ها', null, false)],
    [node('stores', 'فروشگاه‌ها', null, false)],
  )
  const view = await render({ area: loginArea, username: 'ada' })
  const stores = [...view.panel.querySelectorAll('nav.pp-nav button')].find((item) => labelOf(item) === 'فروشگاه‌ها')
  assert.ok(stores)
  await act(async () => {
    stores.click()
  })
  assert.equal(view.panel.querySelector('main')?.getAttribute('data-module-code'), 'stores')

  for (const width of [390, 768, 1280]) {
    setViewport(width, 800)
    const head = view.panel.querySelector('main .pp-head')
    const button = [...view.panel.querySelectorAll('main .pp-head button')].find((item) => item.textContent?.includes('فروشگاه جدید'))
    const card = view.panel.querySelector('main .pp-card')
    assert.ok(head, String(width))
    assert.ok(button, String(width))
    assert.ok(card, String(width))
    assert.equal(button.closest('.pp-header'), null, String(width))
    const headStyle = browser.getComputedStyle(head)
    const buttonStyle = browser.getComputedStyle(button)
    assert.equal(headStyle.position, 'static', String(width))
    assert.notEqual(buttonStyle.display, 'none', String(width))
    assert.equal(headStyle.overflow, 'visible', String(width))
    const buttonBox = button.getBoundingClientRect()
    const cardBox = card.getBoundingClientRect()
    const headBox = head.getBoundingClientRect()
    if (buttonBox.width > 0 && headBox.width > 0) {
      assert.ok(buttonBox.left >= -1, String(width))
      assert.ok(buttonBox.right <= width + 1, String(width))
      assert.ok(buttonBox.top >= -1, String(width))
      assert.ok(buttonBox.bottom <= cardBox.top + 1, String(width))
      const hit = browser.document.elementFromPoint(buttonBox.left + buttonBox.width / 2, buttonBox.top + buttonBox.height / 2)
      assert.equal(hit === button || button.contains(hit), true, String(width))
    }
  }
  assert.equal(browser.localStorage.length, 0)
  assert.equal(browser.sessionStorage.length, 0)
  await view.unmount()
})

test('sidebar pages are buttons, groups only toggle, and the open page is selected', async () => {
  const loginArea = area(
    [
      moduleRow('attributes', 'اتریبیوت‌ها', null, true),
      moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
      moduleRow('stores', 'فروشگاه‌ها', null, false),
      moduleRow('settings', 'تنظیمات', null, false),
    ],
    [
      node('attributes', 'اتریبیوت‌ها', null, true),
      node('attribute_add', 'افزودن ویژگی', 'attributes', false),
      node('stores', 'فروشگاه‌ها', null, false),
      node('settings', 'تنظیمات', null, false),
    ],
  )
  const view = await render({ area: loginArea, username: 'ada' })
  const nav = view.panel.querySelector('nav.pp-nav')
  assert.ok(nav)
  assert.equal(browser.getComputedStyle(nav).display, 'block')
  const buttonNamed = (name: string) => [...nav.querySelectorAll('button')].find((item) => labelOf(item) === name)
  const group = buttonNamed('اتریبیوت‌ها')
  const stores = buttonNamed('فروشگاه‌ها')
  const settings = buttonNamed('تنظیمات')
  assert.ok(group)
  assert.ok(stores)
  assert.ok(settings)
  assert.equal(group.tagName, 'BUTTON')
  assert.equal(group.className.includes('pp-group'), true)
  assert.equal(group.className.includes('pp-link'), false)
  assert.equal(stores.tagName, 'BUTTON')
  assert.equal(stores.className.includes('pp-link'), true)
  assert.equal(stores.getAttribute('type'), 'button')
  assert.equal(nav.querySelectorAll('a[href]').length, 0)
  assert.equal(view.panel.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')

  group.focus()
  assert.equal(browser.document.activeElement, group)
  await act(async () => {
    group.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }))
  })
  assert.equal(view.panel.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')
  const child = [...nav.querySelectorAll('span.pp-link.is-static')].find((item) => labelOf(item) === 'افزودن ویژگی')
  assert.ok(child)
  assert.equal(child.closest('button, a'), null)

  stores.focus()
  await act(async () => {
    stores.dispatchEvent(new browser.KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }))
  })
  assert.equal(view.panel.querySelector('main')?.getAttribute('data-module-code'), 'stores')
  assert.equal(stores.className.includes('active'), true)
  assert.equal(stores.getAttribute('aria-current'), 'page')
  assert.equal(group.className.includes('active'), false)
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), true)

  await act(async () => {
    settings.click()
  })
  assert.equal(view.panel.querySelector('main')?.getAttribute('data-module-code'), 'settings')
  assert.equal(settings.className.includes('active'), true)
  assert.equal(stores.className.includes('active'), false)
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), true)

  const menuButton = view.panel.querySelector('.pp-menu')
  assert.ok(menuButton instanceof browser.HTMLElement)
  await act(async () => {
    menuButton.click()
  })
  assert.equal(view.panel.querySelector('aside')?.className.includes('is-open'), true)
  await view.unmount()
})

test('super_admin sees every registered page and a normal user stays on the API module list', async () => {
  const empty = area([], [])
  const superView = await render({ area: empty, username: 'super_admin' })
  const superNav = superView.panel.querySelector('nav.pp-nav')
  assert.ok(superNav)
  for (const label of Object.values(menuPageLabels)) {
    const control = [...superNav.querySelectorAll('button')].find((item) => labelOf(item) === label)
    assert.ok(control, label)
    assert.equal(control.tagName, 'BUTTON', label)
  }
  const accounting = [...superNav.querySelectorAll('button')].find((item) => labelOf(item) === 'حسابداری')
  assert.ok(accounting)
  await act(async () => {
    accounting.click()
  })
  assert.equal(superView.panel.querySelector('main')?.getAttribute('data-module-code'), 'accounting')
  assert.equal(resolveModule(empty, 'accounting').allowed, false)
  assert.equal(superView.panel.querySelector('main')?.getAttribute('data-module-state'), 'ready')
  await superView.unmount()

  for (const username of ['ada', 'Super_Admin', 'super_admin ', 'مدیر پلتفرم']) {
    const normal = await render({ area: empty, username })
    const labels = [...normal.panel.querySelectorAll('nav.pp-nav button')].map((item) => labelOf(item))
    assert.deepEqual(labels, ['داشبورد'], username)
    assert.equal(normal.panel.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')
    await normal.unmount()
  }

  const limited = area(
    [moduleRow('stores', 'فروشگاه‌ها', null, false)],
    [
      node('stores', 'فروشگاه‌ها', null, false),
      node('accounting', 'حسابداری', null, false),
    ],
  )
  const limitedView = await render({ area: limited, username: 'ada' })
  const limitedLabels = [...limitedView.panel.querySelectorAll('nav.pp-nav button')].map((item) => labelOf(item))
  assert.deepEqual(limitedLabels, ['داشبورد', 'فروشگاه‌ها'])
  assert.equal(resolveModule(limited, 'accounting').reason, 'absent-module')
  await limitedView.unmount()
  assert.equal(browser.localStorage.length, 0)
  assert.equal(browser.sessionStorage.length, 0)
})
