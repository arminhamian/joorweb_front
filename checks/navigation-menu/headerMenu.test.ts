import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'
import { navLinks } from '../../apps/website/src/content/landing-document.ts'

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
const { renderToStaticMarkup } = await import('react-dom/server')
const { Header } = await import('../../apps/website/src/components/Header/Header.tsx')
const { SidebarNavigation } = await import('../../packages/shared-ui/src/components/sidebar-navigation/SidebarNavigation.tsx')

test('the website header keeps string links and the ورود destination', async () => {
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  const root: Root = createRoot(host)
  await act(async () => {
    root.render(createElement(Header))
  })
  const nav = browser.document.querySelector('nav')
  assert.ok(nav)
  assert.equal(nav.getAttribute('aria-label'), 'اصلی')
  for (const [href, label] of navLinks) {
    const link = [...nav.querySelectorAll('a')].find((item) => item.textContent === label)
    assert.equal(link?.getAttribute('href'), href)
    assert.equal(link?.tagName, 'A')
  }
  assert.equal(nav.querySelectorAll('button').length, 0)
  const enter = [...browser.document.querySelectorAll('a')].find((item) => item.textContent === 'ورود')
  assert.equal(enter?.getAttribute('href'), 'https://panel.joorweb.com/')
  await act(async () => {
    root.unmount()
  })
})

test('Sidebar Navigation still renders string labels as links and titles as text', () => {
  const markup = renderToStaticMarkup(createElement(SidebarNavigation, {
    label: 'Side',
    items: [
      { href: '/orders', label: 'Orders' },
      { label: 'Catalog' },
    ],
  }))
  assert.match(markup, /<nav/)
  assert.match(markup, /href="\/orders"/)
  assert.match(markup, />Orders</)
  assert.match(markup, />Catalog</)
  assert.equal(markup.includes('href=""'), false)
  assert.equal(markup.includes('href="#"'), false)
  assert.equal(markup.includes('<button'), false)
})
