import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { register } from 'node:module'
import { beforeEach, test } from 'node:test'
import { Window } from 'happy-dom'
import type { LoginContextResult } from '../../src/login/resolveLoginContext.ts'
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
const { PanelPasswordForm } = await import('../../src/components/PanelPasswordForm/PanelPasswordForm.tsx')
const { panelCopy } = await import('../../src/panel-login/copy.ts')
const { readPanelSession } = await import('../../src/panel-login/session.ts')

const platform: LoginContextResult = {
  status: 'success',
  areaCode: 'platform_panel',
  hostname: 'panel.joorweb.com',
  pathname: '/',
  reason: 'matched',
  authDomain: 'panel.joorweb.com',
}

type Call = { url: string; init: RequestInit }
type Pending = {
  calls: Call[]
  release: (response: Response) => void
  fail: (error: Error) => void
}

let root: Root | null = null
let pending: Pending | null = null

function installFetch() {
  const calls: Call[] = []
  let settle: (response: Response) => void = () => {}
  let reject: (error: Error) => void = () => {}
  globalThis.fetch = (async (input, init) => {
    calls.push({ url: String(input), init: init ?? {} })
    return new Promise<Response>((resolve, rejectPromise) => {
      settle = resolve
      reject = rejectPromise
    })
  }) as typeof fetch
  pending = {
    calls,
    release: (response) => settle(response),
    fail: (error) => reject(error),
  }
}

async function mount() {
  installFetch()
  browser.document.body.textContent = ''
  const host = browser.document.createElement('div')
  browser.document.body.append(host)
  root = createRoot(host)
  await act(async () => {
    root?.render(createElement(PanelPasswordForm, { context: platform, allowSubmit: true }))
  })
}

function input(id: string): HTMLInputElement {
  const node = browser.document.getElementById(id)
  assert.ok(node instanceof browser.HTMLInputElement)
  return node as HTMLInputElement
}

function toggle(): HTMLButtonElement {
  const node = browser.document.querySelector('.panel-pass-toggle')
  assert.ok(node instanceof browser.HTMLButtonElement)
  return node as HTMLButtonElement
}

function submitButton(): HTMLButtonElement {
  const node = browser.document.querySelector('button.panel-submit')
  assert.ok(node instanceof browser.HTMLButtonElement)
  return node as HTMLButtonElement
}

function spinner(): Element | null {
  return submitButton().querySelector('.panel-submit-spinner')
}

async function typeInto(node: HTMLInputElement, value: string) {
  await act(async () => {
    const prototype = Object.getOwnPropertyDescriptor(browser.HTMLInputElement.prototype, 'value')
    prototype?.set?.call(node, value)
    node.dispatchEvent(new browser.Event('input', { bubbles: true }))
  })
}

async function settleView() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
}

beforeEach(async () => {
  browser.sessionStorage.clear()
  await mount()
})

test('password stays hidden until the existing toggle asks to show it', async () => {
  const secret = input('panel-pass')
  const reveal = toggle()
  assert.equal(secret.type, 'password')
  assert.equal(secret.getAttribute('data-visibility'), 'hidden')
  assert.equal(reveal.getAttribute('data-icon'), 'eye')
  assert.equal(reveal.getAttribute('aria-label'), panelCopy.showPassword)
  assert.equal(reveal.type, 'button')
  assert.equal(spinner(), null)

  const css = readFileSync(
    new URL('../../src/components/PanelPasswordForm/PanelPasswordForm.css', import.meta.url),
    'utf8',
  )
  assert.match(css, /\.panel-pass-toggle\[data-icon='eye'\][\s\S]*background-image:/)
  assert.match(css, /\.panel-pass-toggle\[data-icon='eye-off'\][\s\S]*background-image:/)
  assert.match(css, /\.panel-submit-spinner[\s\S]*width:\s*18px/)
  assert.match(css, /\.panel-submit-spinner[\s\S]*height:\s*18px/)
  assert.match(css, /\.panel-submit\[data-loading='true'\] \.panel-submit-label[\s\S]*visibility:\s*hidden/)
  assert.match(css, /min-height:\s*52px/)
})

test('showing and hiding keeps the password and does not submit', async () => {
  const secret = input('panel-pass')
  await typeInto(secret, 'secret')
  assert.equal(secret.value, 'secret')
  const reveal = toggle()
  await act(async () => {
    reveal.click()
  })
  assert.equal(secret.type, 'text')
  assert.equal(secret.value, 'secret')
  assert.equal(reveal.getAttribute('data-icon'), 'eye-off')
  assert.equal(reveal.getAttribute('aria-label'), panelCopy.hidePassword)
  assert.equal(pending?.calls.length, 0)

  await act(async () => {
    reveal.click()
  })
  assert.equal(secret.type, 'password')
  assert.equal(secret.value, 'secret')
  assert.equal(reveal.getAttribute('data-icon'), 'eye')
  assert.equal(reveal.getAttribute('aria-label'), panelCopy.showPassword)
  assert.equal(pending?.calls.length, 0)
})

test('the visibility control is a native button and can take focus', async () => {
  const reveal = toggle()
  reveal.focus()
  assert.equal(browser.document.activeElement, reveal)
  assert.equal(reveal.tabIndex, 0)
  assert.equal(reveal.type, 'button')
  assert.equal(reveal.getAttribute('aria-label'), panelCopy.showPassword)
})

async function fillValid() {
  await typeInto(input('panel-user'), 'ada')
  await typeInto(input('panel-pass'), 'secret')
}

function assertLoading() {
  const button = submitButton()
  assert.equal(button.getAttribute('aria-busy'), 'true')
  assert.equal(button.disabled, false)
  assert.equal(button.getAttribute('data-loading'), 'true')
  const mark = spinner()
  assert.ok(mark)
  assert.equal(mark.parentElement, button)
  assert.equal(mark.getAttribute('role'), 'status')
  assert.equal(mark.getAttribute('aria-label'), panelCopy.signingIn)
  assert.equal(button.querySelector('.panel-submit-label')?.textContent, panelCopy.signIn)
}

function assertIdle(message?: string) {
  const button = submitButton()
  assert.equal(button.hasAttribute('aria-busy'), false)
  assert.equal(button.disabled, false)
  assert.equal(button.getAttribute('data-loading'), null)
  assert.equal(spinner(), null)
  assert.equal(button.querySelector('.panel-submit-label')?.textContent, panelCopy.signIn)
  if (message === undefined) {
    assert.equal(browser.document.querySelector('[role="alert"]'), null)
    return
  }
  assert.equal(browser.document.querySelector('[role="alert"]')?.textContent, message)
}

test('a valid submit shows the spinner immediately and blocks a second submit', async () => {
  await fillValid()
  const button = submitButton()
  await act(async () => {
    button.click()
    await Promise.resolve()
  })
  assertLoading()
  assert.equal(pending?.calls.length, 1)
  await act(async () => {
    button.click()
  })
  assert.equal(pending?.calls.length, 1)
  assertLoading()
})

test('loading lasts until the request ends, then an API error can be retried', async () => {
  await fillValid()
  await act(async () => {
    submitButton().click()
    await Promise.resolve()
  })
  assertLoading()
  const held = pending
  assert.ok(held)
  await act(async () => {
    held.release(
      new Response(JSON.stringify({ message_fa: 'رمز نادرست است.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    await Promise.resolve()
  })
  await settleView()
  assertIdle('رمز نادرست است.')
  assert.equal(readPanelSession(), null)

  await act(async () => {
    submitButton().click()
    await Promise.resolve()
  })
  assertLoading()
  assert.equal(pending?.calls.length, 2)
})

test('a network error removes the spinner and still allows retry', async () => {
  await fillValid()
  await act(async () => {
    submitButton().click()
    await Promise.resolve()
  })
  assertLoading()
  const held = pending
  assert.ok(held)
  await act(async () => {
    held.fail(new Error('offline'))
    await Promise.resolve()
  })
  await settleView()
  assertIdle(panelCopy.networkError)

  await act(async () => {
    submitButton().click()
    await Promise.resolve()
  })
  assert.equal(pending?.calls.length, 2)
  assertLoading()
})

test('a parse error and a successful token both end loading', async () => {
  await fillValid()
  await act(async () => {
    submitButton().click()
    await Promise.resolve()
  })
  const held = pending
  assert.ok(held)
  assertLoading()
  await act(async () => {
    held.release(new Response('not-json', { status: 500, headers: { 'Content-Type': 'application/json' } }))
    await Promise.resolve()
  })
  await settleView()
  assertIdle(panelCopy.loginFailed)

  await act(async () => {
    submitButton().click()
    await Promise.resolve()
  })
  const again = pending
  assert.ok(again)
  await act(async () => {
    again.release(
      new Response(JSON.stringify({ token: 'platform-token', token_type: 'Bearer' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    await Promise.resolve()
  })
  await settleView()
  assertIdle()
  assert.equal(readPanelSession()?.token, 'platform-token')
  assert.equal(readPanelSession()?.label, 'ada')
})

test('Enter submits from the username field', async () => {
  await fillValid()
  const user = input('panel-user')
  const button = submitButton()
  assert.equal(button.type, 'submit')
  assert.equal(button.disabled, false)
  user.focus()
  const form = user.form
  assert.ok(form)
  await act(async () => {
    user.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }))
    form.requestSubmit()
    await Promise.resolve()
  })
  assert.equal(pending?.calls.length, 1)
  assertLoading()
  const body = JSON.parse(String(pending?.calls[0].init.body))
  assert.equal(body.domain, 'panel.joorweb.com')
  assert.equal(body.username, 'ada')
  assert.equal(body.password, 'secret')
})
