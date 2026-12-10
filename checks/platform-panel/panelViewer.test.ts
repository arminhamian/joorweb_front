import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import type { LoginArea, LoginModule, LoginUser } from '../../src/api/authLogin.ts'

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

const { act, createElement } = await import('react')
const { createRoot } = await import('react-dom/client')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')
const { panelViewerName } = await import('../../src/platform-panel/panelViewer.ts')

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

function user(fields: Partial<LoginUser>): LoginUser {
  return {
    first_name: fields.first_name ?? null,
    last_name: fields.last_name ?? null,
    display_name: fields.display_name ?? null,
  }
}

async function shown(viewerUser: LoginUser, username: string) {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(PlatformPanel, { area: area(), username, user: viewerUser }))
  })
  const header = host.querySelector('.pp-who b')?.textContent ?? ''
  const greeting = host.querySelector('main h1')?.textContent ?? ''
  await act(async () => {
    root.unmount()
  })
  host.remove()
  return { header, greeting }
}

test('a non-blank display_name is the signed-in name', async () => {
  const viewerUser = user({ display_name: '  نرگس رضایی  ', first_name: 'علی', last_name: 'محمدی' })
  assert.equal(panelViewerName({ username: 'ada', user: viewerUser }), 'نرگس رضایی')
  const view = await shown(viewerUser, 'ada')
  assert.equal(view.header, 'نرگس رضایی')
  assert.match(view.greeting, /سلام نرگس رضایی، روز خوبی داشته باشید/)
})

test('a null last name leaves the first name with no extra space', async () => {
  const viewerUser = user({ display_name: null, first_name: '  لیلا  ', last_name: null })
  assert.equal(panelViewerName({ username: 'ada', user: viewerUser }), 'لیلا')
  const view = await shown(viewerUser, 'ada')
  assert.equal(view.header, 'لیلا')
  assert.equal(view.greeting, 'سلام لیلا، روز خوبی داشته باشید 👋')
})

test('first and last name join with one space when display_name is missing', async () => {
  const viewerUser = user({ display_name: null, first_name: '  سارا   ', last_name: '  احمدی  ' })
  assert.equal(panelViewerName({ username: 'ada', user: viewerUser }), 'سارا احمدی')
  const view = await shown(viewerUser, 'ada')
  assert.equal(view.header, 'سارا احمدی')
  assert.match(view.greeting, /سلام سارا احمدی، روز خوبی داشته باشید/)
})

test('the login username is used when every name is missing', async () => {
  const viewerUser = user({ display_name: null, first_name: null, last_name: '   ' })
  assert.equal(panelViewerName({ username: '  ada  ', user: viewerUser }), 'ada')
  const view = await shown(viewerUser, '  ada  ')
  assert.equal(view.header, 'ada')
  assert.match(view.greeting, /سلام ada، روز خوبی داشته باشید/)
})

test('panel surfaces no longer hardcode the signed-in person', () => {
  const files = readdirSync(new URL('../../src/platform-panel/', import.meta.url))
  const surfaces = files.filter((name) => name.endsWith('.tsx'))
  for (const name of surfaces) {
    const text = readFileSync(new URL(`../../src/platform-panel/${name}`, import.meta.url), 'utf8')
    assert.equal(text.includes('آرمین حامیان'), false, name)
    assert.equal(text.includes('سلام آرمین'), false, name)
  }
  const catalog = readFileSync(new URL('../../src/platform-panel/demoDb.ts', import.meta.url), 'utf8')
  assert.equal(catalog.includes("name: 'آرمین حامیان'"), true)
})
