import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { beforeEach, test } from 'node:test'
import { developmentLoginSetting } from '../../src/login/developmentLoginSetting.ts'
import { productionLoginContexts } from '../../src/login/loginContextRegistry.ts'
import { resolveLoginContext } from '../../src/login/resolveLoginContext.ts'
import { platformPanelRoute } from '../../src/login/route.ts'
import { documentedBaseUrl } from '../../src/api/index.ts'
import { panelCopy } from '../../src/panel-login/copy.ts'
import { loginDomain } from '../../src/panel-login/loginDomain.ts'
import { submitPanelLogin } from '../../src/panel-login/login.ts'
import { fieldProblems, runLoginSubmit } from '../../src/panel-login/loginAttempt.ts'
import { readPanelSession } from '../../src/panel-login/session.ts'

const memory = new Map<string, string>()

Object.defineProperty(globalThis, 'sessionStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => {
      memory.set(key, value)
    },
    removeItem: (key: string) => {
      memory.delete(key)
    },
    clear: () => {
      memory.clear()
    },
  },
})

beforeEach(() => {
  memory.clear()
})

const storeRegistry = [
  ...productionLoginContexts,
  { hostname: 'shop.example', pathname: '/desk', areaCode: 'store_shop' },
]

function recordedFetch(response: Response | (() => Promise<Response> | Response)) {
  const calls: { url: string; init: RequestInit }[] = []
  const fetchImpl: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init: init ?? {} })
    return typeof response === 'function' ? response() : response
  }
  return { calls, fetchImpl }
}

function loginToken(seed = 'a'): string {
  return seed.repeat(64).slice(0, 64)
}

function loginPayload(token = loginToken()) {
  return {
    data: {
      token,
      token_type: 'Bearer',
      session: {
        session_id: 1000,
        user_id: 103,
        store_id: 2,
        entry_area_id: 1,
        users_stores_id: 103,
        user_customers_id: null,
        entry_area_code: 'admin_panel',
        menu_source: 'database',
        expires_at: '2026-10-20T09:00:00.000000Z',
      },
      areas: [
        {
          area_id: 1,
          area_code: 'admin_panel',
          area_name: 'پنل ادمین',
          modules: [],
          menu_nodes: [],
          addresses: [
            {
              hostname: 'admin.example.com',
              path_prefix: '/',
              is_canonical: true,
              url: 'https://admin.example.com/',
            },
          ],
        },
        {
          area_id: 8,
          area_code: 'platform_panel',
          area_name: 'پنل پلتفرم',
          modules: [],
          menu_nodes: [],
          addresses: [
            {
              hostname: 'panel.joorweb.com',
              path_prefix: '/',
              is_canonical: true,
              url: 'https://panel.joorweb.com/',
            },
          ],
        },
        {
          area_id: 9,
          area_code: 'store_shop',
          area_name: 'فروشگاه نمونه',
          modules: [],
          menu_nodes: [],
          addresses: [
            {
              hostname: 'shop.example',
              path_prefix: '/desk',
              is_canonical: true,
              url: 'https://shop.example/desk',
            },
          ],
        },
      ],
      user: {
        first_name: null,
        last_name: null,
        display_name: null,
      },
    },
  }
}

function okResponse(token = loginToken()) {
  return new Response(JSON.stringify(loginPayload(token)), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}

function bodyOf(init: RequestInit): { domain: string; username: string; password: string } {
  return JSON.parse(String(init.body)) as { domain: string; username: string; password: string }
}

test('platform admin sends panel.joorweb.com and ignores the empty store loginDomain', async () => {
  assert.equal(loginDomain, '')
  const context = resolveLoginContext('https://panel.joorweb.com/')
  assert.equal(context.authDomain, 'panel.joorweb.com')
  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin(' ada ', ' secret ', context, { fetchImpl })
  assert.equal(outcome.ok, true)
  if (outcome.ok) {
    assert.equal(outcome.session, 'not-established')
    assert.equal(outcome.area.area_code, 'platform_panel')
    assert.equal('token' in outcome, false)
  }
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, `${documentedBaseUrl}/api/v1/auth/login`)
  assert.equal(calls[0].init.method, 'POST')
  const headers = calls[0].init.headers as Record<string, string>
  assert.equal(headers.Authorization, undefined)
  assert.equal(headers['Content-Type'], 'application/json')
  const body = bodyOf(calls[0].init)
  assert.deepEqual(body, { domain: 'panel.joorweb.com', username: ' ada ', password: ' secret ' })
  assert.notEqual(body.domain, loginDomain)
  assert.equal(readPanelSession(), null)
})

test('the development page sends panel.joorweb.com and leaves the page URL', async () => {
  const page = new URL('http://localhost:5173/login?next=/admin#login')
  const context = resolveLoginContext(page, {
    development: developmentLoginSetting,
  })
  assert.equal(context.hostname, 'localhost')
  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin('ada', 'secret', context, { fetchImpl })
  assert.equal(outcome.ok, true)
  if (outcome.ok) assert.equal(outcome.area.area_code, 'platform_panel')
  assert.equal(bodyOf(calls[0].init).domain, 'panel.joorweb.com')
  assert.equal(page.href, 'http://localhost:5173/login?next=/admin#login')
})

test('store admin sends the registry hostname and never the platform or empty domain', async () => {
  const context = resolveLoginContext('https://shop.example/desk', { registry: storeRegistry })
  assert.equal(context.status, 'success')
  assert.equal(context.authDomain, 'shop.example')
  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin('ada', 'secret', context, { fetchImpl, registry: storeRegistry })
  assert.equal(outcome.ok, true)
  if (outcome.ok) assert.equal(outcome.area.area_code, 'store_shop')
  assert.equal(bodyOf(calls[0].init).domain, 'shop.example')
  assert.notEqual(bodyOf(calls[0].init).domain, 'panel.joorweb.com')
  assert.notEqual(bodyOf(calls[0].init).domain, '')

  const refused = recordedFetch(okResponse())
  const withoutRow = await submitPanelLogin('ada', 'secret', context, { fetchImpl: refused.fetchImpl })
  assert.equal(withoutRow.ok, false)
  assert.equal(refused.calls.length, 0)
})

test('a store path on the platform host does not fall back to panel.joorweb.com', async () => {
  const registry = [
    ...productionLoginContexts,
    { hostname: 'panel.joorweb.com', pathname: '/desk', areaCode: 'store_shop' },
  ]
  const context = resolveLoginContext('https://panel.joorweb.com/desk', { registry })
  assert.equal(context.areaCode, 'store_shop')
  assert.equal(context.authDomain, null)
  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin('ada', 'secret', context, { fetchImpl, registry })
  assert.equal(outcome.ok, false)
  assert.equal(calls.length, 0)
})

test('unknown, invalid, and ambiguous contexts do not fetch', async () => {
  const unknown = resolveLoginContext('https://shop.example/?next=https://evil.example#login')
  const invalid = resolveLoginContext('https://panel.joorweb.com/login?next=/admin#login')
  const ambiguous = resolveLoginContext('https://panel.joorweb.com/?next=/admin#login', {
    registry: [
      { hostname: 'panel.joorweb.com', pathname: '/', areaCode: 'platform_panel' },
      { hostname: 'Panel.Joorweb.com', pathname: '/', areaCode: 'other_panel' },
    ],
  })
  assert.equal(unknown.status, 'unknown')
  assert.equal(invalid.status, 'invalid')
  assert.equal(ambiguous.status, 'ambiguous')
  assert.equal(unknown.authDomain, null)
  assert.equal(invalid.authDomain, null)
  assert.equal(ambiguous.authDomain, null)
  for (const context of [unknown, invalid, ambiguous]) {
    const { calls, fetchImpl } = recordedFetch(okResponse())
    const outcome = await submitPanelLogin('ada', 'secret', context, { fetchImpl })
    assert.equal(outcome.ok, false)
    if (!outcome.ok) assert.equal(outcome.message, panelCopy.contextBlocked)
    assert.equal(calls.length, 0)
    assert.equal(readPanelSession(), null)
  }
})

test('login payload domain follows panelAreaDomain and does not rewrite the page', async () => {
  const shopLogin = [
    ...productionLoginContexts,
    { hostname: 'shop.example.com', pathname: '/login', areaCode: 'store_shop' },
  ]
  const page = new URL('http://localhost:5173/login')
  const cases = [
    { label: 'localhost', page: page.href, domain: 'panel.joorweb.com', development: developmentLoginSetting, registry: productionLoginContexts },
    { label: '127.0.0.1', page: 'http://127.0.0.1:5173/login', domain: 'panel.joorweb.com', development: developmentLoginSetting, registry: productionLoginContexts },
    { label: 'panel.joorweb.com', page: 'https://panel.joorweb.com/', domain: 'panel.joorweb.com', registry: productionLoginContexts },
    { label: 'shop.example.com', page: 'https://shop.example.com/login', domain: 'shop.example.com', registry: shopLogin },
  ]
  for (const item of cases) {
    const context = resolveLoginContext(item.page, {
      registry: item.registry,
      development: item.development,
    })
    const { calls, fetchImpl } = recordedFetch(okResponse())
    const outcome = await submitPanelLogin('ada', 'secret', context, {
      fetchImpl,
      registry: item.registry,
    })
    assert.equal(outcome.ok, true, item.label)
    assert.equal(calls.length, 1, item.label)
    assert.equal(bodyOf(calls[0].init).domain, item.domain, item.label)
    assert.equal(calls[0].url, `${documentedBaseUrl}/api/v1/auth/login`)
  }
  assert.equal(page.href, 'http://localhost:5173/login')
})

test('the login domain is only the open page hostname', async () => {
  const shopLogin = [
    ...productionLoginContexts,
    { hostname: 'shop.example.com', pathname: '/login', areaCode: 'store_shop' },
  ]
  const cases = [
    {
      page: 'https://shop.example.com/login',
      registry: shopLogin,
      domain: 'shop.example.com',
    },
    {
      page: 'https://shop.example.com/login?next=https://evil.example',
      registry: shopLogin,
      domain: 'shop.example.com',
    },
    {
      page: 'https://SHOP.EXAMPLE.COM/login/?next=1#section',
      registry: shopLogin,
      domain: 'shop.example.com',
    },
    {
      page: 'https://shop.example/desk?q=1#orders',
      registry: storeRegistry,
      domain: 'shop.example',
    },
    {
      page: 'https://panel.joorweb.com/?next=/admin#login',
      registry: productionLoginContexts,
      domain: 'panel.joorweb.com',
    },
    {
      page: 'http://localhost:5173/login?next=1',
      registry: productionLoginContexts,
      domain: 'panel.joorweb.com',
      development: developmentLoginSetting,
    },
    {
      page: 'http://127.0.0.1:5173/login',
      registry: productionLoginContexts,
      domain: 'panel.joorweb.com',
      development: developmentLoginSetting,
    },
  ]
  for (const item of cases) {
    const context = resolveLoginContext(item.page, {
      registry: item.registry,
      development: item.development,
    })
    const { calls, fetchImpl } = recordedFetch(okResponse())
    const outcome = await submitPanelLogin('ada', 'secret', context, {
      fetchImpl,
      registry: item.registry,
    })
    assert.equal(outcome.ok, true, item.page)
    assert.equal(calls.length, 1, item.page)
    assert.equal(bodyOf(calls[0].init).domain, item.domain, item.page)
    assert.equal(bodyOf(calls[0].init).domain.includes('/'), false, item.page)
    assert.equal(bodyOf(calls[0].init).domain.includes('?'), false, item.page)
    assert.equal(calls[0].url, `${documentedBaseUrl}/api/v1/auth/login`)
  }
})

test('a resolved page with no hostname does not invent one', async () => {
  const context = resolveLoginContext('https://panel.joorweb.com/')
  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin('ada', 'secret', { ...context, hostname: '   ' }, { fetchImpl })
  assert.equal(outcome.ok, false)
  if (!outcome.ok) assert.equal(outcome.message, panelCopy.contextBlocked)
  assert.equal(calls.length, 0)
})

test('query and hash do not change the platform context or the payload', async () => {
  const plain = resolveLoginContext('https://panel.joorweb.com/')
  const decorated = resolveLoginContext('https://panel.joorweb.com/?next=https://evil.example#login')
  assert.deepEqual(decorated, plain)
  const { calls, fetchImpl } = recordedFetch(okResponse())
  await submitPanelLogin('ada', 'secret', decorated, { fetchImpl })
  const body = bodyOf(calls[0].init)
  assert.equal(body.domain, 'panel.joorweb.com')
  assert.equal('next' in body, false)
  assert.equal(calls[0].url.includes('evil.example'), false)
})

test('empty fields stay on the page and do not fetch', async () => {
  const context = resolveLoginContext('https://panel.joorweb.com/')
  const both = fieldProblems(' ', '')
  assert.equal(both?.usernameInvalid, true)
  assert.equal(both?.passwordInvalid, true)
  assert.equal(both?.message, panelCopy.passwordError)
  const userOnly = fieldProblems('', 'secret')
  assert.equal(userOnly?.usernameInvalid, true)
  assert.equal(userOnly?.passwordInvalid, false)
  const passwordOnly = fieldProblems('ada', '')
  assert.equal(passwordOnly?.usernameInvalid, false)
  assert.equal(passwordOnly?.passwordInvalid, true)
  assert.equal(fieldProblems('ada', 'secret'), null)

  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin(' ', '', context, { fetchImpl })
  assert.equal(outcome.ok, false)
  if (!outcome.ok) assert.equal(outcome.message, panelCopy.passwordError)
  assert.equal(calls.length, 0)

  const gate = { current: false }
  const loading: boolean[] = []
  const attempt = await runLoginSubmit({
    gate,
    allowSubmit: true,
    username: 'ada',
    password: '',
    context,
    options: { fetchImpl },
    onLoading: (value) => loading.push(value),
  })
  assert.equal(attempt.kind, 'fields')
  if (attempt.kind === 'fields') {
    assert.equal(attempt.usernameInvalid, false)
    assert.equal(attempt.passwordInvalid, true)
  }
  assert.deepEqual(loading, [false])
  assert.equal(gate.current, false)
  assert.equal(calls.length, 0)
})

test('failure and network errors do not write a session and end loading', async () => {
  const context = resolveLoginContext('https://panel.joorweb.com/')
  const failed = recordedFetch(
    new Response(JSON.stringify({ message_fa: 'رمز نادرست است' }), { status: 401 }),
  )
  const loading: boolean[] = []
  const failure = await runLoginSubmit({
    gate: { current: false },
    allowSubmit: true,
    username: 'ada',
    password: 'secret',
    context,
    options: { fetchImpl: failed.fetchImpl },
    onLoading: (value) => loading.push(value),
  })
  assert.equal(failure.kind, 'done')
  if (failure.kind === 'done') {
    assert.equal(failure.outcome.ok, false)
    if (!failure.outcome.ok) assert.equal(failure.outcome.message, panelCopy.invalidCredentials)
  }
  assert.deepEqual(loading, [true, false])
  assert.equal(readPanelSession(), null)

  const network = recordedFetch(() => Promise.reject(new TypeError('offline')))
  const networkLoading: boolean[] = []
  const thrown = await runLoginSubmit({
    gate: { current: false },
    allowSubmit: true,
    username: 'ada',
    password: 'secret',
    context,
    options: { fetchImpl: network.fetchImpl },
    onLoading: (value) => networkLoading.push(value),
  })
  assert.equal(thrown.kind, 'done')
  if (thrown.kind === 'done' && !thrown.outcome.ok) {
    assert.equal(thrown.outcome.message, panelCopy.networkError)
  }
  assert.deepEqual(networkLoading, [true, false])
  assert.equal(readPanelSession(), null)
})

test('a second submit is blocked while the first is loading, then Enter can submit again', async () => {
  const context = resolveLoginContext('https://panel.joorweb.com/')
  let release: ((response: Response) => void) | undefined
  const { calls, fetchImpl } = recordedFetch(
    () =>
      new Promise((resolve) => {
        release = resolve
      }),
  )
  const gate = { current: false }
  const first = runLoginSubmit({
    gate,
    allowSubmit: true,
    username: 'ada',
    password: 'secret',
    context,
    options: { fetchImpl },
  })
  const second = await runLoginSubmit({
    gate,
    allowSubmit: true,
    username: 'ada',
    password: 'secret',
    context,
    options: { fetchImpl },
  })
  assert.equal(second.kind, 'blocked')
  assert.equal(calls.length, 1)
  assert.ok(release)
  release(okResponse(loginToken('b')))
  const finished = await first
  assert.equal(finished.kind, 'done')
  assert.equal(gate.current, false)

  const again = recordedFetch(okResponse(loginToken('c')))
  const entered = await runLoginSubmit({
    gate,
    allowSubmit: true,
    username: 'ada',
    password: 'secret',
    context,
    options: { fetchImpl: again.fetchImpl },
  })
  assert.equal(entered.kind, 'done')
  assert.equal(again.calls.length, 1)
  assert.equal(platformPanelRoute(), null)
})

test('Enter submits through an enabled submit button', () => {
  const form = readFileSync(
    new URL('../../src/components/PanelPasswordForm/PanelPasswordForm.tsx', import.meta.url),
    'utf8',
  )
  assert.match(form, /type="submit"/)
  assert.match(form, /loading=\{busy\}/)
  assert.equal(form.includes('disabled'), false)
  assert.match(form, /runLoginSubmit/)
  assert.match(form, /<h1>/)
  assert.equal(form.includes('<h2'), false)
  assert.match(form, /role="alert"/)
  assert.match(form, /autoCapitalize="none"/)
  assert.match(form, /visibilityToggle/)
  assert.match(form, /showName=\{panelCopy\.showPassword\}/)
  assert.match(form, /hideName=\{panelCopy\.hidePassword\}/)
  assert.equal(form.includes('visibilityToggle={false}'), false)
  assert.match(form, /<Spinner/)
  assert.match(form, /className="panel-submit-spinner"/)
  assert.match(form, /aria-invalid=\{usernameInvalid \? true : undefined\}/)
  assert.match(form, /aria-invalid=\{passwordInvalid \? true : undefined\}/)
  assert.match(form, /aria-describedby=\{usernameInvalid \? loginErrorId : undefined\}/)
  assert.match(form, /aria-describedby=\{passwordInvalid \? loginErrorId : undefined\}/)

  const login = readFileSync(
    new URL('../../src/components/PanelLogin/PanelLogin.tsx', import.meta.url),
    'utf8',
  )
  assert.equal(login.includes('goToLanding'), false)
  assert.equal(login.includes('readPanelSession'), false)
  assert.equal(login.includes('onEnter'), false)

  const app = readFileSync(new URL('../../src/App.tsx', import.meta.url), 'utf8')
  assert.equal(app.includes('goToLanding'), false)
  assert.equal(app.includes('openLanding'), false)

  const unavailable = readFileSync(
    new URL('../../src/login/LoginUnavailable.tsx', import.meta.url),
    'utf8',
  )
  assert.equal(unavailable.includes('<form'), false)
  assert.match(unavailable, /<h1>/)
  assert.match(unavailable, /login-unavailable/)
  assert.match(unavailable, /ورود \| نشانی نامعتبر/)
})

test('a too-long password is rejected before fetch and is not stored or echoed', async () => {
  const context = resolveLoginContext('https://panel.joorweb.com/')
  const password = `phrase-${'x'.repeat(1100)}`
  const { calls, fetchImpl } = recordedFetch(okResponse())
  const outcome = await submitPanelLogin('Ada', password, context, { fetchImpl })
  assert.equal(outcome.ok, false)
  if (!outcome.ok) {
    assert.equal(outcome.message, panelCopy.contractError)
    assert.equal(outcome.message.includes(password), false)
    assert.equal(outcome.message.toLowerCase().includes('phrase'), false)
  }
  assert.equal(calls.length, 0)
  assert.equal(readPanelSession(), null)
})

test('timeout and abort stay on the login page without a session', async () => {
  const context = resolveLoginContext('https://panel.joorweb.com/')
  const timed = recordedFetch(okResponse())
  const timeout = await submitPanelLogin('Ada', ' secret ', context, { fetchImpl: timed.fetchImpl, timeoutMs: 0 })
  assert.equal(timeout.ok, false)
  if (!timeout.ok) assert.equal(timeout.message, panelCopy.timeoutError)
  assert.equal(timed.calls.length, 0)

  const aborted = recordedFetch(okResponse())
  const signal = AbortSignal.abort()
  const cancel = await submitPanelLogin('Ada', ' secret ', context, { fetchImpl: aborted.fetchImpl, signal })
  assert.equal(cancel.ok, false)
  if (!cancel.ok) assert.equal(cancel.message, panelCopy.aborted)
  assert.equal(aborted.calls.length, 0)
  assert.equal(readPanelSession(), null)
  assert.equal(platformPanelRoute(), null)
})
