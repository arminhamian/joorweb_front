import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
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

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')

const css = readFileSync(new URL('../../src/platform-panel/platform-panel.css', import.meta.url), 'utf8')
const style = browser.document.createElement('style')
style.textContent = css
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

function area(): LoginArea {
  return {
    area_id: 8,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules: [
      moduleRow('attributes', 'اتریبیوت‌ها', null, true),
      moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
      moduleRow('stores', 'فروشگاه‌ها', null, false),
    ],
    menu_nodes: [
      node('attributes', 'اتریبیوت‌ها', null, true),
      node('attribute_add', 'افزودن ویژگی', 'attributes', false),
      node('stores', 'فروشگاه‌ها', null, false),
    ],
    addresses: [],
  }
}

function accessibleText(node: Node): string {
  if (node instanceof browser.Element && node.getAttribute('aria-hidden') === 'true') return ''
  if (node instanceof browser.Element && node.getAttribute('aria-label')) return node.getAttribute('aria-label') ?? ''
  let text = ''
  for (const child of node.childNodes) {
    if (child.nodeType === browser.Node.TEXT_NODE) text += child.textContent ?? ''
    else text += accessibleText(child)
  }
  return text
}

test('the panel menu keeps icons, real badges, titles, and non-links', async () => {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: area() }))
  })
  const panel = browser.document.querySelector('.platform-panel')
  const nav = panel?.querySelector('nav.pp-nav')
  assert.ok(panel)
  assert.ok(nav)
  assert.equal(nav.querySelectorAll('a[href]').length, 0)

  const dashboard = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'داشبورد')
  assert.ok(dashboard)
  assert.equal(dashboard.getAttribute('href'), null)
  assert.equal(dashboard.getAttribute('type'), 'button')
  assert.equal(accessibleText(dashboard).replace(/\s+/g, ''), 'داشبورد')
  assert.equal(dashboard.querySelector('[data-icon="dashboard"]')?.textContent, '◫')
  assert.equal(dashboard.querySelector('.pp-ico')?.getAttribute('aria-hidden'), 'true')
  assert.equal(dashboard.querySelector('.pp-count'), null)
  const tip = dashboard.parentElement?.querySelector('.pp-tip')
  assert.equal(tip?.getAttribute('role'), 'tooltip')
  assert.equal(tip?.textContent, 'داشبورد')
  assert.ok(dashboard.getAttribute('aria-describedby'))
  assert.equal(dashboard.getAttribute('aria-label'), null)

  assert.equal(nav.textContent?.includes('افزودن ویژگی'), false)

  const stores = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
  assert.ok(stores)
  const badge = stores.querySelector('.pp-count')
  assert.ok(badge)
  assert.match(badge.textContent ?? '', /[۰-۹]/)
  assert.equal(badge.getAttribute('aria-hidden'), 'true')
  assert.equal(accessibleText(stores).replace(/\s+/g, ''), 'فروشگاه‌ها')

  const group = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'اتریبیوت‌ها')
  assert.ok(group)
  assert.equal(group.getAttribute('type'), 'button')
  assert.equal(group.getAttribute('href'), null)
  const groupItem = group.closest('li')
  assert.equal(groupItem?.querySelector('ul'), null)
  assert.equal(group.parentElement?.querySelector('.pp-tip')?.textContent, 'اتریبیوت‌ها')

  assert.match(css, /\.platform-panel\.collapsed \.pp-menu-label \{[^}]*width: 1px/)
  assert.match(css, /\.platform-panel\.collapsed \.pp-grp/)
  assert.match(css, /\.platform-panel\.collapsed \.pp-count/)
  assert.match(css, /:hover > \.pp-tip/)
  assert.match(css, /:focus-within > \.pp-tip/)
  assert.equal(css.includes('.jw-navigation-menu {'), false)

  const collapse = panel.querySelector('.pp-collapse')
  assert.ok(collapse instanceof browser.HTMLElement)
  assert.equal(browser.getComputedStyle(collapse).display, 'flex')
  assert.match(css, /\.platform-panel \.pp-collapse \{[^}]*display: none/)
  assert.match(css, /@media \(min-width: 1024px\) \{[^]*\.platform-panel \.pp-collapse \{ display: flex/)
  await act(async () => {
    collapse.click()
  })
  assert.ok(panel.className.includes('collapsed'))
  assert.equal(dashboard.querySelector('.pp-menu-label')?.textContent, 'داشبورد')
  assert.ok(stores.querySelector('.pp-count'))
  assert.equal(browser.getComputedStyle(group).display, 'flex')
})

test('a group toggles, a page opens, and a missing page or permission does not', async () => {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  const loginArea = area()
  loginArea.modules = [
    ...loginArea.modules,
    moduleRow('settings', 'تنظیمات', null, false),
  ]
  loginArea.menu_nodes = [
    ...loginArea.menu_nodes,
    node('settings', 'تنظیمات', null, true),
    node('admin_secret', 'مدیریت ادمین', null, false),
  ]
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: loginArea }))
  })
  const panel = host.querySelector('.platform-panel')
  const nav = panel?.querySelector('nav.pp-nav')
  assert.ok(nav)
  const labelOf = (item: Element) => item.querySelector('.pp-menu-label')?.textContent
  const group = [...nav.querySelectorAll('button')].find((item) => labelOf(item) === 'اتریبیوت‌ها')
  const settings = [...nav.querySelectorAll('button')].find((item) => labelOf(item) === 'تنظیمات')
  assert.ok(group)
  assert.ok(settings)
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), false)
  assert.equal(nav.textContent?.includes('مدیریت ادمین'), false)
  assert.equal(panel?.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')

  group.focus()
  assert.equal(browser.document.activeElement, group)
  await act(async () => {
    group.click()
  })
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), true)
  const inert = [...nav.querySelectorAll('span.pp-link.is-static')].find((item) => labelOf(item) === 'افزودن ویژگی')
  assert.ok(inert)
  assert.equal(inert.closest('button, a'), null)
  await act(async () => {
    inert.dispatchEvent(new browser.MouseEvent('click', { bubbles: true }))
  })
  assert.equal(panel?.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')

  await act(async () => {
    group.click()
  })
  assert.equal(nav.textContent?.includes('افزودن ویژگی'), false)

  settings.focus()
  assert.equal(browser.document.activeElement, settings)
  await act(async () => {
    settings.click()
  })
  assert.equal(panel?.querySelector('main')?.getAttribute('data-module-code'), 'settings')
  await act(async () => {
    root.unmount()
  })
})

test('keyboard, submenu state, collapsed sidebar, and the mobile menu stay on one shell', async () => {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  const loginArea = area()
  loginArea.modules = [
    moduleRow('attributes', 'اتریبیوت‌ها', null, true),
    moduleRow('attribute_add', 'افزودن اتریبیوت', 'attributes', false),
    moduleRow('attribute_list', 'فهرست اتریبیوت', 'attributes', false),
    moduleRow('categories', 'دسته‌بندی‌ها', null, true),
    moduleRow('store_attribute_add', 'افزودن ویژگی فروشگاه', 'categories', false),
    moduleRow('store_attribute_list', 'فهرست ویژگی فروشگاه', 'categories', false),
    moduleRow('store_category_add', 'افزودن دسته‌بندی', 'categories', false),
    moduleRow('stores', 'فروشگاه‌ها', null, false),
    moduleRow('goods_add', 'افزودن کالا', 'goods_admin', false),
  ]
  loginArea.menu_nodes = [
    node('attributes', 'اتریبیوت‌ها', null, true),
    node('attribute_add', 'افزودن اتریبیوت', 'attributes', true),
    node('attribute_list', 'فهرست اتریبیوت', 'attributes', false),
    node('categories', 'دسته‌بندی‌ها', null, true),
    node('store_attribute_add', 'افزودن ویژگی فروشگاه', 'categories', false),
    node('store_attribute_list', 'فهرست ویژگی فروشگاه', 'categories', false),
    node('store_category_add', 'افزودن دسته‌بندی', 'categories', false),
    node('stores', 'فروشگاه‌ها', null, false),
    node('goods_admin', 'مدیریت کالا', null, false),
    node('goods_add', 'افزودن کالا', 'goods_admin', false),
    node('admin_secret', 'مدیریت ادمین', null, false),
  ]
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: loginArea }))
  })
  const panel = host.querySelector('.platform-panel')
  const nav = panel?.querySelector('nav.pp-nav')
  const aside = panel?.querySelector('aside')
  assert.ok(panel)
  assert.ok(nav)
  assert.ok(aside)
  const labelOf = (item: Element) => item.querySelector('.pp-menu-label')?.textContent
  const buttonNamed = (name: string) => [...nav.querySelectorAll('button')].find((item) => labelOf(item) === name)
  const group = buttonNamed('اتریبیوت‌ها')
  const categories = buttonNamed('دسته‌بندی‌ها')
  const stores = buttonNamed('فروشگاه‌ها')
  assert.ok(group)
  assert.ok(categories)
  assert.ok(stores)
  assert.equal(nav.textContent?.includes('مدیریت کالا'), false)
  assert.equal(nav.textContent?.includes('مدیریت ادمین'), false)
  assert.equal(panel.className.includes('collapsed'), false)

  async function key(target: HTMLElement, key: string) {
    target.focus()
    await act(async () => {
      target.dispatchEvent(new browser.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
    })
  }

  await key(group, 'Enter')
  assert.equal(panel.querySelector('main')?.getAttribute('data-module-code'), 'dashboard')
  for (const name of ['افزودن اتریبیوت', 'فهرست اتریبیوت']) {
    const inert = [...nav.querySelectorAll('span.pp-link.is-static')].find((item) => labelOf(item) === name)
    assert.ok(inert, name)
    assert.equal(inert.closest('button, a'), null)
  }

  await key(stores, ' ')
  assert.equal(panel.querySelector('main')?.getAttribute('data-module-code'), 'stores')
  assert.equal(nav.textContent?.includes('افزودن اتریبیوت'), true)
  assert.equal(aside.className.includes('is-open'), false)

  await key(categories, 'Enter')
  for (const name of ['افزودن ویژگی فروشگاه', 'فهرست ویژگی فروشگاه', 'افزودن دسته‌بندی']) {
    const inert = [...nav.querySelectorAll('span.pp-link.is-static')].find((item) => labelOf(item) === name)
    assert.ok(inert, name)
  }
  assert.equal(panel.querySelector('main')?.getAttribute('data-module-code'), 'stores')

  const collapse = panel.querySelector('.pp-collapse')
  assert.ok(collapse instanceof browser.HTMLElement)
  await act(async () => {
    collapse.click()
  })
  assert.ok(panel.className.includes('collapsed'))
  assert.equal(nav.textContent?.includes('افزودن اتریبیوت'), true)
  assert.equal(stores.querySelector('.pp-menu-label')?.textContent, 'فروشگاه‌ها')
  const tip = stores.parentElement?.querySelector('.pp-tip')
  assert.equal(tip?.textContent, 'فروشگاه‌ها')

  await act(async () => {
    collapse.click()
  })
  assert.equal(panel.className.includes('collapsed'), false)
  assert.equal(nav.textContent?.includes('افزودن دسته‌بندی'), true)

  const menuButton = panel.querySelector('.pp-menu')
  assert.ok(menuButton instanceof browser.HTMLElement)
  await act(async () => {
    menuButton.click()
  })
  assert.ok(aside.className.includes('is-open'))
  await key(stores, 'Enter')
  assert.equal(aside.className.includes('is-open'), false)
  assert.equal(nav.textContent?.includes('افزودن اتریبیوت'), true)
  assert.equal(nav.textContent?.includes('افزودن دسته‌بندی'), true)
  assert.equal(panel.querySelectorAll('.platform-panel').length, 0)

  await act(async () => {
    root.unmount()
  })
})
