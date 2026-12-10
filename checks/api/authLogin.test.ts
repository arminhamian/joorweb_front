import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { authLogin, documentedBaseUrl, parseLoginResponse } from '../../src/api/index.ts'
import type { ApiAuthBoundary } from '../../src/api/index.ts'
import { panelCopy } from '../../src/panel-login/copy.ts'
import { submitPanelLogin } from '../../src/panel-login/login.ts'

const password = ' secret '
const username = ' Ada '

function token(): string {
  return 'ab'.repeat(32)
}

function payload() {
  return {
    data: {
      token: token(),
      token_type: 'Bearer',
      session: {
        session_id: 1001,
        user_id: 100,
        store_id: 3,
        entry_area_id: 1,
        users_stores_id: 100,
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
          modules: [
            {
              module_code: 'goods_add',
              module_name: 'افزودن کالا',
              parent_module_code: 'goods_admin',
              parent_module_name: 'مدیریت کالا',
              is_title: false,
            },
          ],
          menu_nodes: [
            {
              module_code: 'goods_admin',
              module_name: 'مدیریت کالا',
              parent_module_code: null,
              parent_module_name: null,
              is_title: false,
              display_only: true,
            },
          ],
          addresses: [
            {
              hostname: 'admin.example.com',
              path_prefix: '/',
              is_canonical: true,
              url: 'https://admin.example.com/',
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

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function capture(response: Response | (() => Promise<Response>)) {
  const calls: { url: string; init: RequestInit }[] = []
  const fetchImpl: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init: init ?? {} })
    return typeof response === 'function' ? response() : response
  }
  return { calls, fetchImpl }
}

function bodyOf(init: RequestInit): { domain: string; username: string; password: string } {
  return JSON.parse(String(init.body)) as { domain: string; username: string; password: string }
}

function headersOf(init: RequestInit): Record<string, string> {
  return init.headers as Record<string, string>
}

test('authLogin posts the documented path without bearer and keeps the username and password exact', async () => {
  const boundary: ApiAuthBoundary = {
    headers: () => ({ Authorization: `Bearer ${token()}` }),
  }
  const { calls, fetchImpl } = capture(json(200, payload()))
  const result = await authLogin(
    { domain: '  Example.TEST/Admin  ', username, password },
    { fetchImpl, authBoundary: boundary },
  )
  assert.equal(result.ok, true)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, `${documentedBaseUrl}/api/v1/auth/login`)
  assert.equal(calls[0].init.method, 'POST')
  const headers = headersOf(calls[0].init)
  assert.equal(headers.Authorization, undefined)
  assert.equal(headers['Content-Type'], 'application/json')
  assert.deepEqual(bodyOf(calls[0].init), {
    domain: 'example.test/admin',
    username,
    password,
  })
  if (result.ok) {
    assert.equal(result.body.data.token_type, 'Bearer')
    assert.equal(result.body.data.session.menu_source, 'database')
    assert.equal(result.body.data.session.user_customers_id, null)
    assert.equal(result.body.data.areas[0].modules[0].parent_module_code, 'goods_admin')
    assert.equal(result.body.data.areas[0].menu_nodes[0].display_only, true)
    assert.equal(result.body.data.areas[0].menu_nodes[0].parent_module_code, null)
    assert.equal(result.body.data.areas[0].addresses[0].url, 'https://admin.example.com/')
  }
})

test('an invalid login response is response-parsing and does not echo the token or password', async () => {
  const badToken = `not-${token()}`
  const { calls, fetchImpl } = capture(json(200, { data: { token: badToken, token_type: 'Bearer' } }))
  const result = await authLogin({ domain: 'panel.joorweb.com', username, password }, { fetchImpl })
  assert.equal(calls.length, 1)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'response-parsing')
    const rendered = JSON.stringify(result.error)
    assert.equal(rendered.includes(badToken), false)
    assert.equal(rendered.includes(password), false)
    assert.equal(rendered.toLowerCase().includes('bearer'), false)
  }
})

test('documented HTTP errors stay on the http category', async () => {
  for (const status of [400, 401, 405, 413, 415, 422, 500, 503]) {
    const { calls, fetchImpl } = capture(
      json(status, { error: { message_fa: password, code: 'hidden' } }),
    )
    const result = await authLogin({ domain: 'panel.joorweb.com', username, password }, { fetchImpl })
    assert.equal(calls.length, 1)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.equal(result.error.category, 'http')
      assert.equal(result.error.status, status)
      assert.equal(JSON.stringify(result.error).includes(password), false)
    }
  }
})

test('network, timeout, and abort do not send a stored credential', async () => {
  const network = capture(() => Promise.reject(new TypeError('offline')))
  const offline = await authLogin(
    { domain: 'panel.joorweb.com', username, password },
    { fetchImpl: network.fetchImpl },
  )
  assert.equal(offline.ok, false)
  if (!offline.ok) assert.equal(offline.error.category, 'network')

  const timed = capture(json(200, payload()))
  const timeout = await authLogin(
    { domain: 'panel.joorweb.com', username, password },
    { fetchImpl: timed.fetchImpl, timeoutMs: 0 },
  )
  assert.equal(timed.calls.length, 0)
  assert.equal(timeout.ok, false)
  if (!timeout.ok) assert.equal(timeout.error.category, 'timeout')

  const aborted = capture(json(200, payload()))
  const cancel = await authLogin(
    { domain: 'panel.joorweb.com', username, password },
    { fetchImpl: aborted.fetchImpl, signal: AbortSignal.abort() },
  )
  assert.equal(aborted.calls.length, 0)
  assert.equal(cancel.ok, false)
  if (!cancel.ok) {
    assert.equal(cancel.error.category, 'abort')
    assert.equal(JSON.stringify(cancel.error).includes(password), false)
  }
})

test('schema validation runs before fetch', async () => {
  const cases = [
    { domain: 'https://panel.joorweb.com', username, password },
    { domain: 'panel.joorweb.com', username: '   ', password },
    { domain: 'panel.joorweb.com', username, password: '' },
    { domain: 'panel.joorweb.com', username: 'u'.repeat(192), password },
    { domain: 'panel.joorweb.com', username, password: 'p'.repeat(1025) },
  ]
  for (const input of cases) {
    const { calls, fetchImpl } = capture(json(200, payload()))
    const result = await authLogin(input, { fetchImpl })
    assert.equal(calls.length, 0)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.equal(result.error.category, 'validation')
      const rendered = JSON.stringify(result.error)
      if (input.password !== '') assert.equal(rendered.includes(input.password), false)
      assert.equal(rendered.includes('https://panel.joorweb.com'), false)
    }
  }
})

function withExpiry(expiresAt: string) {
  const body = payload()
  body.data.session.expires_at = expiresAt
  return body
}

test('expires_at accepts RFC 3339 boundaries and rejects invalid date, time, and offset', async () => {
  const valid = [
    '2026-10-20T09:00:00Z',
    '2026-10-20t09:00:00z',
    '2026-10-20T09:00:00.000000Z',
    '2026-10-20T09:00:00.1z',
    '2024-02-29T00:00:00Z',
    '2016-12-31T23:59:60Z',
    '2026-10-20T09:00:00+00:00',
    '2026-10-20T09:00:00-03:30',
    '2026-10-20T23:59:59+14:00',
    '2026-10-20T00:00:00-00:00',
  ]
  for (const expiresAt of valid) {
    const { fetchImpl } = capture(json(200, withExpiry(expiresAt)))
    const result = await authLogin({ domain: 'panel.joorweb.com', username, password }, { fetchImpl })
    assert.equal(result.ok, true, expiresAt)
    if (result.ok) assert.equal(result.body.data.session.expires_at, expiresAt)
  }

  const invalid = [
    '2026-10-20 09:00:00Z',
    '2026-13-01T00:00:00Z',
    '2026-02-30T00:00:00Z',
    '2025-02-29T00:00:00Z',
    '2026-00-10T00:00:00Z',
    '2026-10-00T00:00:00Z',
    '2026-10-20T24:00:00Z',
    '2026-10-20T09:60:00Z',
    '2026-10-20T09:00:61Z',
    '2026-10-20T09:00:00',
    '2026-10-20T09:00:00+24:00',
    '2026-10-20T09:00:00+00:60',
    '2026-10-20T09:00:00+0000',
    '2026-10-20T09:00:00.Z',
    '2026-10-20',
  ]
  for (const expiresAt of invalid) {
    const { fetchImpl } = capture(json(200, withExpiry(expiresAt)))
    const result = await authLogin({ domain: 'panel.joorweb.com', username, password }, { fetchImpl })
    assert.equal(result.ok, false, expiresAt)
    if (!result.ok) {
      assert.equal(result.error.category, 'response-parsing', expiresAt)
      assert.equal(JSON.stringify(result.error).includes(password), false)
    }
  }
})

test('the login service does not keep a second fetch or a token store', () => {
  const source = readFileSync(new URL('../../src/panel-login/login.ts', import.meta.url), 'utf8')
  assert.equal(source.includes('fetch('), false)
  assert.equal(source.includes('apiv2.joorweb.com'), false)
  assert.equal(source.includes('localStorage'), false)
  assert.equal(source.includes('sessionStorage'), false)
  assert.equal(source.includes('writePanelSession'), false)
  assert.match(source, /authLogin/)

  const session = readFileSync(new URL('../../src/panel-login/session.ts', import.meta.url), 'utf8')
  assert.equal(session.includes('writePanelSession'), false)
  assert.equal(session.includes('setItem'), false)
  assert.equal(session.includes('localStorage'), false)
})

function platformPanelResponse() {
  return {
    data: {
      token: 'cd'.repeat(32),
      token_type: 'Bearer',
      session: {
        session_id: 1002,
        user_id: 1,
        store_id: 1,
        entry_area_id: 8,
        users_stores_id: 1,
        user_customers_id: null,
        entry_area_code: 'platform_panel',
        menu_source: 'static_platform',
        expires_at: '2026-10-20T09:00:00.000000Z',
      },
      areas: [
        {
          area_id: 8,
          area_code: 'platform_panel',
          area_name: 'پنل پلتفرم',
          modules: [],
          menu_nodes: [],
          addresses: [
            {
              hostname: 'panel.example.com',
              path_prefix: '/',
              is_canonical: true,
              url: 'https://panel.example.com/',
            },
          ],
        },
      ],
      user: {
        first_name: null,
        last_name: null,
        display_name: 'مدیر پلتفرم',
      },
    },
  }
}

test('a platform panel login response is accepted and an incomplete body is rejected', async () => {
  const body = platformPanelResponse()
  const parsed = parseLoginResponse(body)
  assert.equal(parsed.data.token_type, 'Bearer')
  assert.equal(parsed.data.session.session_id, 1002)
  assert.equal(parsed.data.session.user_id, 1)
  assert.equal(parsed.data.session.store_id, 1)
  assert.equal(parsed.data.session.entry_area_id, 8)
  assert.equal(parsed.data.session.users_stores_id, 1)
  assert.equal(parsed.data.session.user_customers_id, null)
  assert.equal(parsed.data.session.entry_area_code, 'platform_panel')
  assert.equal(parsed.data.session.menu_source, 'static_platform')
  assert.equal(parsed.data.session.expires_at, '2026-10-20T09:00:00.000000Z')
  assert.equal(parsed.data.areas[0].area_code, 'platform_panel')
  assert.equal(parsed.data.user.first_name, null)
  assert.equal(parsed.data.user.last_name, null)
  assert.equal(parsed.data.user.display_name, 'مدیر پلتفرم')

  const { fetchImpl } = capture(json(200, body))
  const result = await submitPanelLogin('Ada', 'secret', {
    status: 'success',
    areaCode: 'platform_panel',
    hostname: 'localhost',
    pathname: '/login',
    reason: 'matched',
    authDomain: 'panel.joorweb.com',
  }, { fetchImpl })
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal(result.session, 'not-established')
    assert.equal(result.area.area_code, 'platform_panel')
    assert.equal(result.area.area_id, 8)
    assert.equal(JSON.stringify(result).includes(body.data.token), false)
  }

  const allNull = platformPanelResponse()
  allNull.data.user = { first_name: null, last_name: null, display_name: null }
  assert.equal(parseLoginResponse(allNull).data.user.display_name, null)

  const incomplete = platformPanelResponse()
  delete (incomplete.data as { user?: unknown }).user
  const missingUser = await authLogin(
    { domain: 'panel.joorweb.com', username, password },
    { fetchImpl: capture(json(200, incomplete)).fetchImpl },
  )
  assert.equal(missingUser.ok, false)
  if (!missingUser.ok) {
    assert.equal(missingUser.error.category, 'response-parsing')
    assert.equal(JSON.stringify(missingUser.error).includes(body.data.token), false)
  }
  const missingOutcome = await submitPanelLogin('Ada', 'secret', {
    status: 'success',
    areaCode: 'platform_panel',
    hostname: 'localhost',
    pathname: '/login',
    reason: 'matched',
    authDomain: 'panel.joorweb.com',
  }, { fetchImpl: capture(json(200, incomplete)).fetchImpl })
  assert.deepEqual(missingOutcome, { ok: false, message: panelCopy.invalidResponse })

  const extraUser = platformPanelResponse()
  ;(extraUser.data.user as { role?: string }).role = 'admin'
  const extra = await authLogin(
    { domain: 'panel.joorweb.com', username, password },
    { fetchImpl: capture(json(200, extraUser)).fetchImpl },
  )
  assert.equal(extra.ok, false)
  if (!extra.ok) assert.equal(extra.error.category, 'response-parsing')

  const stringId = platformPanelResponse()
  ;(stringId.data.session as { session_id: unknown }).session_id = '1002'
  const badId = await authLogin(
    { domain: 'panel.joorweb.com', username, password },
    { fetchImpl: capture(json(200, stringId)).fetchImpl },
  )
  assert.equal(badId.ok, false)
  if (!badId.ok) assert.equal(badId.error.category, 'response-parsing')

  const unauthorized = await submitPanelLogin('Ada', 'secret', {
    status: 'success',
    areaCode: 'platform_panel',
    hostname: 'localhost',
    pathname: '/login',
    reason: 'matched',
    authDomain: 'panel.joorweb.com',
  }, { fetchImpl: capture(json(401, { error: { message_fa: password } })).fetchImpl })
  assert.deepEqual(unauthorized, { ok: false, message: panelCopy.invalidCredentials })
  assert.notEqual(unauthorized.ok ? '' : unauthorized.message, panelCopy.invalidResponse)
})
