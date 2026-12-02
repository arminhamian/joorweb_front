import assert from 'node:assert/strict'
import { test } from 'node:test'
import { documentedBaseUrl, defineApiMethod, executeApi, readApiConfig, buildApiUrl, unexpectedApiStructure } from '../../src/api/index.ts'
import type { ApiRequest, ExecuteApiOptions } from '../../src/api/index.ts'

const example = {
  name: 'infrastructureExample',
  path: '/infrastructure-example',
  auth: 'none',
  successStatuses: [200],
} as const

function jsonResponse(status: number, body: string, contentType = 'application/json'): Response {
  return new Response(body, { status, headers: { 'Content-Type': contentType } })
}

function hangingStream(): ReadableStream<Uint8Array> {
  let rejectPull: ((reason?: unknown) => void) | undefined
  return new ReadableStream({
    pull() {
      return new Promise((_resolve, reject) => {
        rejectPull = reject
      })
    },
    cancel(reason) {
      rejectPull?.(reason instanceof Error ? reason : new Error('cancelled'))
    },
  })
}

test('base URL defaults to the documented server and can be configured', () => {
  assert.equal(readApiConfig().baseUrl, documentedBaseUrl)
  assert.equal(readApiConfig().baseUrl, 'https://api.joorweb.ir')
  assert.equal(readApiConfig({ baseUrl: 'https://api.joorweb.ir/' }).baseUrl, 'https://api.joorweb.ir')
  assert.equal(
    readApiConfig({ env: { VITE_API_BASE_URL: 'https://api.joorweb.ir' } }).baseUrl,
    'https://api.joorweb.ir',
  )
  assert.equal(readApiConfig({ timeoutMs: 1500 }).timeoutMs, 1500)
  assert.equal(readApiConfig({ timeoutMs: 0 }).timeoutMs, 0)
  assert.equal(readApiConfig().timeoutMs, undefined)
})

test('an invalid environment URL is rejected without echoing it', async () => {
  assert.throws(() => readApiConfig({ env: { VITE_API_BASE_URL: 'not a url' } }), /valid http/)
  let called = false
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: undefined },
    {
      config: { env: { VITE_API_BASE_URL: 'https://ada:s3cret@api.joorweb.ir' } },
      fetchImpl: async () => {
        called = true
        return new Response(null, { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'unknown')
    assert.equal(result.error.message.includes('ada'), false)
    assert.equal(result.error.message.includes('s3cret'), false)
  }
})

test('a base URL with credentials is rejected', () => {
  assert.throws(() => readApiConfig({ baseUrl: 'https://ada:s3cret@api.joorweb.ir/prefix' }), (error) => {
    assert.ok(error instanceof Error)
    assert.equal(error.message.includes('ada'), false)
    assert.equal(error.message.includes('s3cret'), false)
    assert.match(error.message, /credentials/)
    return true
  })
})

test('URL construction joins the configurable base URL and the path', () => {
  assert.equal(buildApiUrl('https://api.joorweb.ir', '/api/v1/example'), 'https://api.joorweb.ir/api/v1/example')
  assert.equal(buildApiUrl('https://api.joorweb.ir/', 'api/v1/example'), 'https://api.joorweb.ir/api/v1/example')
  assert.throws(() => buildApiUrl('https://api.joorweb.ir', 'https://other.example/secret'), /host/)
  assert.throws(() => buildApiUrl('https://api.joorweb.ir', '   '), /empty/)
  assert.throws(() => buildApiUrl('https://api.joorweb.ir', '/'), /empty/)
  assert.throws(() => buildApiUrl('https://api.joorweb.ir', ''), /empty/)
})

test('query and encoding are preserved', () => {
  const encoded = buildApiUrl('https://api.joorweb.ir', '/api/v1/example?q=a%20b&x=1')
  assert.equal(encoded, 'https://api.joorweb.ir/api/v1/example?q=a%20b&x=1')
  assert.equal(encoded.includes('%2520'), false)

  const spaced = buildApiUrl('https://api.joorweb.ir', '/api/v1/example?q=a b')
  assert.equal(new URL(spaced).searchParams.get('q'), 'a b')
  assert.match(spaced, /q=a(?:%20|\+)b/)

  const persian = buildApiUrl('https://api.joorweb.ir', '/api/v1/example?q=نمونه')
  assert.equal(new URL(persian).searchParams.get('q'), 'نمونه')
})

test('an empty path does not call the server', async () => {
  let called = false
  const result = await executeApi(
    { ...example, path: '   ', method: 'POST', expectJson: false, input: {} },
    {
      fetchImpl: async () => {
        called = true
        return new Response('x', { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.error.category, 'unknown')
})

test('POST is the default method and is not the only method', async () => {
  const seen: Array<{ method: string; url: string; body: string | undefined }> = []
  const fetchImpl: typeof fetch = async (input, init) => {
    seen.push({
      method: init?.method ?? '',
      url: String(input),
      body: typeof init?.body === 'string' ? init.body : undefined,
    })
    return jsonResponse(200, '{"ok":true}')
  }
  const call = defineApiMethod<{ id: number }, { ok: boolean }>({
    ...example,
    expectJson: true,
    parse: (body) => body as { ok: boolean },
  })
  const result = await call({ id: 7 }, { fetchImpl, config: { baseUrl: 'https://api.joorweb.ir' } })
  assert.equal(result.ok, true)
  assert.equal(seen[0]?.method, 'POST')
  assert.equal(seen[0]?.url, 'https://api.joorweb.ir/infrastructure-example')
  assert.equal(seen[0]?.body, '{"id":7}')

  seen.length = 0
  await executeApi(
    { ...example, method: 'GET', expectJson: false, input: undefined },
    { fetchImpl, config: { baseUrl: 'https://api.joorweb.ir' } },
  )
  assert.equal(seen[0]?.method, 'GET')
  assert.equal(seen[0]?.body, undefined)
})

test('headers set Content-Type for JSON and do not attach Authorization', async () => {
  let headers: Headers | undefined
  const callerHeaders = { 'X-Trace': '1', Authorization: 'Bearer secret' }
  const fetchImpl: typeof fetch = async (_input, init) => {
    headers = new Headers(init?.headers)
    return jsonResponse(200, '{}')
  }
  const request: ApiRequest<{ name: string }, { name: string }> = {
    ...example,
    method: 'POST',
    expectJson: true,
    input: { name: 'sample' },
    parse: (body) => body as { name: string },
  }
  const options: ExecuteApiOptions = {
    fetchImpl,
    config: { baseUrl: 'https://api.joorweb.ir', headers: callerHeaders },
  }
  await executeApi(request, options)
  assert.equal(headers?.get('Content-Type'), 'application/json')
  assert.equal(headers?.get('X-Trace'), '1')
  assert.equal(headers?.get('Authorization'), null)
  assert.deepEqual(callerHeaders, { 'X-Trace': '1', Authorization: 'Bearer secret' })
})

test('auth none does not consult the auth boundary', async () => {
  let boundaryCalled = false
  let authorization: string | null = 'unset'
  const result = await executeApi(
    { ...example, auth: 'none', method: 'POST', expectJson: false, input: undefined },
    {
      authBoundary: {
        headers() {
          boundaryCalled = true
          return { Authorization: 'Bearer abc' }
        },
      },
      fetchImpl: async (_input, init) => {
        authorization = new Headers(init?.headers).get('Authorization')
        return new Response('ready', { status: 200 })
      },
    },
  )
  assert.equal(boundaryCalled, false)
  assert.equal(authorization, null)
  assert.equal(result.ok, true)
  if (result.ok) assert.equal(result.body, 'ready')
})

test('JSON serialization happens once in the client', async () => {
  let body = ''
  const fetchImpl: typeof fetch = async (_input, init) => {
    body = String(init?.body)
    return jsonResponse(200, '{"n":1}')
  }
  const input = { nested: { count: 2 }, label: 'نمونه' }
  await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: true,
      input,
      parse: (value) => value as { n: number },
    },
    { fetchImpl },
  )
  assert.equal(body, JSON.stringify(input))
})

test('request bodies keep JSON, null, strings, and FormData distinct', async () => {
  const seen: Array<{ body: unknown; contentType: string | null }> = []
  const fetchImpl: typeof fetch = async (_input, init) => {
    seen.push({ body: init?.body, contentType: new Headers(init?.headers).get('Content-Type') })
    return new Response('ok', { status: 200 })
  }
  const base = { ...example, method: 'POST' as const, expectJson: false as const }

  await executeApi({ ...base, input: { id: 1 } }, { fetchImpl })
  await executeApi({ ...base, input: [1, 'دو'] }, { fetchImpl })
  await executeApi({ ...base, input: null }, { fetchImpl })
  await executeApi({ ...base, input: undefined }, { fetchImpl })
  await executeApi({ ...base, input: 'hello' }, { fetchImpl })

  assert.equal(seen[0]?.body, '{"id":1}')
  assert.equal(seen[0]?.contentType, 'application/json')
  assert.equal(seen[1]?.body, JSON.stringify([1, 'دو']))
  assert.equal(seen[1]?.contentType, 'application/json')
  assert.equal(seen[2]?.body, 'null')
  assert.equal(seen[2]?.contentType, 'application/json')
  assert.equal(seen[3]?.body, undefined)
  assert.equal(seen[3]?.contentType, null)
  assert.equal(seen[4]?.body, '"hello"')
  assert.equal(seen[4]?.contentType, 'application/json')

  const form = new FormData()
  form.append('name', 'sample')
  const callerHeaders = { 'Content-Type': 'application/json', 'X-Trace': '1' }
  await executeApi(
    { ...base, input: form },
    { fetchImpl, config: { headers: callerHeaders } },
  )
  assert.equal(seen[5]?.body, form)
  assert.equal(seen[5]?.contentType, null)
  assert.equal(callerHeaders['Content-Type'], 'application/json')
})

test('HTTP 200 is processed without becoming application success', async () => {
  const fetchImpl: typeof fetch = async () => jsonResponse(200, '{"value":4}')
  const result = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: true,
      input: {},
      parse: (body) => body as { value: number },
      readApplicationSuccess: () => false,
    },
    { fetchImpl },
  )
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal(result.status, 200)
    assert.deepEqual(result.body, { value: 4 })
    assert.equal(result.applicationSuccess, false)
  }
})

test('201 is success only when it is listed', async () => {
  const fetchImpl: typeof fetch = async () => jsonResponse(201, '{"id":9}')
  const listed = await executeApi(
    {
      ...example,
      successStatuses: [201],
      method: 'POST',
      expectJson: true,
      input: {},
      parse: (body) => body as { id: number },
    },
    { fetchImpl },
  )
  assert.equal(listed.ok, true)
  if (listed.ok) {
    assert.equal(listed.status, 201)
    assert.deepEqual(listed.body, { id: 9 })
    assert.equal(listed.applicationSuccess, undefined)
  }

  const omitted = await executeApi(
    {
      ...example,
      successStatuses: [201],
      method: 'POST',
      expectJson: true,
      input: {},
      parse: (body) => body as { id: number },
    },
    { fetchImpl: async () => jsonResponse(200, '{"id":9}') },
  )
  assert.equal(omitted.ok, false)
  if (!omitted.ok) {
    assert.equal(omitted.error.category, 'http')
    assert.equal(omitted.error.status, 200)
    assert.equal(omitted.error.message.includes('id'), false)
  }
})

test('204 is an empty HTTP success only when it is listed', async () => {
  const empty = await executeApi(
    { ...example, successStatuses: [204], method: 'POST', expectJson: false, input: {} },
    { fetchImpl: async () => new Response(null, { status: 204 }) },
  )
  assert.equal(empty.ok, true)
  if (empty.ok) {
    assert.equal(empty.status, 204)
    assert.equal(empty.body, '')
    assert.equal(empty.applicationSuccess, undefined)
  }

  const unlisted = await executeApi(
    { ...example, successStatuses: [200], method: 'POST', expectJson: false, input: {} },
    { fetchImpl: async () => new Response(null, { status: 204 }) },
  )
  assert.equal(unlisted.ok, false)
  if (!unlisted.ok) {
    assert.equal(unlisted.error.category, 'http')
    assert.equal(unlisted.error.status, 204)
  }
})

test('an empty body stays empty when JSON is not declared', async () => {
  const fetchImpl: typeof fetch = async () => new Response('', { status: 200 })
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl },
  )
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal(result.status, 200)
    assert.equal(result.body, '')
    assert.equal(result.applicationSuccess, undefined)
  }
})

test('expectJson false keeps a non-empty non-JSON body', async () => {
  const fetchImpl: typeof fetch = async () =>
    new Response('plain-text', { status: 200, headers: { 'Content-Type': 'text/plain' } })
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl },
  )
  assert.equal(result.ok, true)
  if (result.ok) assert.equal(result.body, 'plain-text')
})

test('an empty JSON body is a response-parsing error', async () => {
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: true, input: {}, parse: (body) => body },
    { fetchImpl: async () => jsonResponse(200, '') },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'response-parsing')
    assert.equal(result.error.status, 200)
    assert.match(result.error.message, /empty/)
  }
})

test('invalid JSON is a typed response-parsing error', async () => {
  const fetchImpl: typeof fetch = async () => new Response('not-json', { status: 200 })
  const result = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: true,
      input: {},
      parse: (body) => body,
    },
    { fetchImpl },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'response-parsing')
    assert.equal(result.error.status, 200)
    assert.equal(result.error.message.includes('not-json'), false)
    assert.equal('message_fa' in result.error, false)
  }
})

test('an unexpected Content-Type is not parsed as JSON', async () => {
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: true, input: {}, parse: (body) => body },
    {
      fetchImpl: async () =>
        new Response('{"token":"Bearer abc"}', {
          status: 200,
          headers: { 'Content-Type': 'text/plain' },
        }),
    },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'response-parsing')
    assert.equal(result.error.contentType, 'text/plain')
    assert.equal(result.error.message.includes('Bearer'), false)
    assert.equal(result.error.message.includes('abc'), false)
  }
})

test('an HTTP error keeps status and does not invent backend fields', async () => {
  const fetchImpl: typeof fetch = async () => jsonResponse(500, '{"detail":"hidden"}')
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: true, input: {}, parse: (body) => body },
    { fetchImpl },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'http')
    assert.equal(result.error.status, 500)
    assert.equal(result.error.operationName, 'infrastructureExample')
    assert.equal(result.error.contentType, 'application/json')
    assert.equal('code' in result.error, false)
    assert.equal('message_fa' in result.error, false)
    assert.equal('body' in result.error, false)
    assert.equal(result.error.message.includes('hidden'), false)
  }
})

test('a network failure is a typed network error', async () => {
  const fetchImpl: typeof fetch = async () => {
    throw new TypeError('fetch failed')
  }
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl },
  )
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.error.category, 'network')
})

test('stringify failure is request serialization and does not fetch', async () => {
  const input: Record<string, unknown> = { password: 's3cret-value' }
  input.self = input
  let called = false
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input },
    {
      fetchImpl: async () => {
        called = true
        return new Response('no', { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'request-serialization')
    assert.ok(result.error.cause instanceof TypeError)
    assert.equal(result.error.message.includes('s3cret-value'), false)
    assert.equal(result.error.message.includes('password'), false)
  }
})

test('validation failure does not fetch', async () => {
  let called = false
  const rejected = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: false,
      input: { password: 's3cret-value' },
      validate: () => {
        throw new Error('rejected')
      },
    },
    {
      fetchImpl: async () => {
        called = true
        return new Response('no', { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(rejected.ok, false)
  if (!rejected.ok) {
    assert.equal(rejected.error.category, 'validation')
    assert.equal(rejected.error.message, 'rejected')
  }

  const leaked = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: false,
      input: { password: 's3cret-value' },
      validate: (input) => {
        throw new Error(`password=${input.password}`)
      },
    },
    { fetchImpl: async () => new Response('no', { status: 200 }) },
  )
  assert.equal(leaked.ok, false)
  if (!leaked.ok) {
    assert.equal(leaked.error.category, 'validation')
    assert.equal(leaked.error.message.includes('s3cret-value'), false)
    assert.equal(leaked.error.message.includes('password'), false)
  }
})

test('timeout aborts the request', async () => {
  const fetchImpl: typeof fetch = (_input, init) =>
    new Promise((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))
      })
    })
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl, timeoutMs: 20 },
  )
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.error.category, 'timeout')
})

test('timeoutMs 0 is an immediate timeout in config and on the call', async () => {
  let called = false
  const fetchImpl: typeof fetch = async () => {
    called = true
    return new Response('late', { status: 200 })
  }
  const perCall = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl, timeoutMs: 0, config: { timeoutMs: 5000 } },
  )
  assert.equal(called, false)
  assert.equal(perCall.ok, false)
  if (!perCall.ok) assert.equal(perCall.error.category, 'timeout')

  const fromConfig = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl, config: { timeoutMs: 0 } },
  )
  assert.equal(called, false)
  assert.equal(fromConfig.ok, false)
  if (!fromConfig.ok) assert.equal(fromConfig.error.category, 'timeout')
})

test('timeout during body read is timeout', { timeout: 2000 }, async () => {
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      timeoutMs: 30,
      fetchImpl: async () => new Response(hangingStream(), { status: 200, headers: { 'Content-Type': 'text/plain' } }),
    },
  )
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.error.category, 'timeout')
})

test('caller abort during body read is abort', { timeout: 2000 }, async () => {
  const user = new AbortController()
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      signal: user.signal,
      timeoutMs: 500,
      fetchImpl: async () => {
        setTimeout(() => user.abort(new Error('Bearer leaked-token')), 15)
        return new Response(hangingStream(), { status: 200 })
      },
    },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'abort')
    assert.equal(result.error.message.includes('leaked-token'), false)
    assert.equal(result.error.message.includes('Bearer'), false)
  }
})

test('timeout and cancel stay distinct', { timeout: 2000 }, async () => {
  const early = new AbortController()
  early.abort(new Error('Bearer leaked-token'))
  let called = false
  const earlyResult = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      signal: early.signal,
      timeoutMs: 0,
      fetchImpl: async () => {
        called = true
        return new Response('no', { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(earlyResult.ok, false)
  if (!earlyResult.ok) {
    assert.equal(earlyResult.error.category, 'abort')
    assert.equal(earlyResult.error.message.includes('leaked-token'), false)
  }

  const user = new AbortController()
  const timed = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      signal: user.signal,
      timeoutMs: 20,
      fetchImpl: (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(init.signal?.reason ?? new Error('aborted'))
          })
        }),
    },
  )
  user.abort()
  assert.equal(timed.ok, false)
  if (!timed.ok) assert.equal(timed.error.category, 'timeout')

  const userFirst = new AbortController()
  const cancelled = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      signal: userFirst.signal,
      timeoutMs: 40,
      fetchImpl: (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(init.signal?.reason ?? new Error('aborted'))
          })
          userFirst.abort()
        }),
    },
  )
  await new Promise((resolve) => setTimeout(resolve, 60))
  assert.equal(cancelled.ok, false)
  if (!cancelled.ok) assert.equal(cancelled.error.category, 'abort')
})

test('a finished timeout cannot abort the next call', async () => {
  const first = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      timeoutMs: 15,
      fetchImpl: async () => new Response('ok', { status: 200 }),
    },
  )
  assert.equal(first.ok, true)
  await new Promise((resolve) => setTimeout(resolve, 40))
  let aborted = true
  const second = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      timeoutMs: 300,
      fetchImpl: async (_input, init) => {
        aborted = init?.signal?.aborted === true
        return new Response('next', { status: 200 })
      },
    },
  )
  assert.equal(aborted, false)
  assert.equal(second.ok, true)
  if (second.ok) assert.equal(second.body, 'next')
})

test('cancellation does not call the server', async () => {
  const controller = new AbortController()
  controller.abort(new Error('Bearer leaked-token'))
  let called = false
  const fetchImpl: typeof fetch = async () => {
    called = true
    return new Response(null, { status: 200 })
  }
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl, signal: controller.signal },
  )
  assert.equal(called, false)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'abort')
    assert.equal(result.error.message.includes('leaked-token'), false)
  }
})

test('application interpretation failure stays off the network category', async () => {
  const result = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: true,
      input: {},
      parse: (body) => body as { value: number },
      readApplicationSuccess: () => {
        throw new Error('flag missing')
      },
    },
    { fetchImpl: async () => jsonResponse(200, '{"value":4}') },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'application-interpretation')
    assert.equal(result.error.status, 200)
    assert.equal(result.error.message, 'flag missing')
    assert.equal(result.error.category === 'network', false)
  }

  const sensitive = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: true,
      input: {},
      parse: (body) => body,
      readApplicationSuccess: () => {
        throw new Error('password=s3cret-value')
      },
    },
    { fetchImpl: async () => jsonResponse(200, '{"value":4}') },
  )
  assert.equal(sensitive.ok, false)
  if (!sensitive.ok) {
    assert.equal(sensitive.error.category, 'application-interpretation')
    assert.equal(sensitive.error.message.includes('s3cret-value'), false)
  }
})

test('typed errors cover unexpected structure and bearer without a mechanism', async () => {
  const structure = await executeApi(
    {
      ...example,
      method: 'POST',
      expectJson: true,
      input: {},
      parse: () => {
        throw unexpectedApiStructure('missing value')
      },
    },
    { fetchImpl: async () => jsonResponse(200, '{}') },
  )
  assert.equal(structure.ok, false)
  if (!structure.ok) {
    assert.equal(structure.error.category, 'response-parsing')
    assert.equal(structure.error.message, 'missing value')
  }

  let called = false
  const bearer = await executeApi(
    { ...example, auth: 'bearer', method: 'POST', expectJson: false, input: {} },
    {
      fetchImpl: async () => {
        called = true
        return new Response(null, { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(bearer.ok, false)
  if (!bearer.ok) assert.equal(bearer.error.category, 'unknown')
})

test('a TypeError while reading a received body is response-parsing', async () => {
  const stream = new ReadableStream<Uint8Array>({
    pull() {
      throw new TypeError('password=s3cret-value Bearer leaked-token')
    },
  })
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: true, input: {}, parse: (body) => body },
    {
      fetchImpl: async () =>
        new Response(stream, { status: 200, headers: { 'Content-Type': 'application/json' } }),
    },
  )
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'response-parsing')
    assert.equal(result.error.status, 200)
    assert.equal(result.error.message.includes('did not reach'), false)
    assert.equal(result.error.message.includes('s3cret-value'), false)
    assert.equal(result.error.message.includes('Bearer'), false)
    assert.equal(result.error.cause, undefined)
  }
})

test('a path cannot leave the base prefix or change the host', async () => {
  assert.throws(() => buildApiUrl('https://api.joorweb.ir/prefix', '../out'), /base URL/)
  assert.throws(() => buildApiUrl('https://api.joorweb.ir/prefix', '/../out'), /base URL/)
  assert.throws(() => buildApiUrl('https://api.joorweb.ir/prefix', '%2e%2e/out'), /base URL/)
  assert.equal(buildApiUrl('https://api.joorweb.ir/prefix', 'a/../b'), 'https://api.joorweb.ir/prefix/b')
  const kept = buildApiUrl('https://api.joorweb.ir/prefix', '/v1/items?q=a%20b')
  assert.equal(kept, 'https://api.joorweb.ir/prefix/v1/items?q=a%20b')
  assert.equal(new URL(kept).host, 'api.joorweb.ir')
  assert.throws(() => buildApiUrl('https://api.joorweb.ir/prefix', 'https://evil.example/a'), /host/)

  let called = false
  const blocked = await executeApi(
    { ...example, path: '../out', method: 'POST', expectJson: false, input: {} },
    {
      config: { baseUrl: 'https://api.joorweb.ir/prefix' },
      fetchImpl: async () => {
        called = true
        return new Response('no', { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(blocked.ok, false)
  if (!blocked.ok) {
    assert.equal(blocked.error.category, 'unknown')
    assert.equal(blocked.error.message.includes('out'), false)
  }
})

test('a serialization cause does not expose the original input', async () => {
  const leaked = new TypeError('Bearer leaked-token password=s3cret-value cookie=session')
  const input = {
    toJSON() {
      throw leaked
    },
  }
  let called = false
  const result = await executeApi(
    { ...example, method: 'POST', expectJson: false, input },
    {
      fetchImpl: async () => {
        called = true
        return new Response('no', { status: 200 })
      },
    },
  )
  assert.equal(called, false)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.error.category, 'request-serialization')
    assert.ok(result.error.cause instanceof TypeError)
    assert.notEqual(result.error.cause, leaked)
    const cause = result.error.cause as TypeError & { cause?: unknown }
    assert.equal(cause.message.includes('leaked-token'), false)
    assert.equal(cause.message.includes('s3cret-value'), false)
    assert.equal(cause.message.includes('password'), false)
    assert.equal(cause.message.includes('cookie'), false)
    assert.equal(cause.cause, undefined)
    assert.equal(result.error.message.includes('s3cret-value'), false)
  }
})

function responseWithNullBody(read: () => Promise<string>, status = 200): Response {
  return {
    status,
    headers: new Headers(),
    body: null,
    text: read,
  } as Response
}

test('a null response body is empty text and follows timeout or abort', { timeout: 2000 }, async () => {
  const settled = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl: async () => responseWithNullBody(async () => '') },
  )
  assert.equal(settled.ok, true)
  if (settled.ok) {
    assert.equal(typeof settled.body, 'string')
    assert.equal(settled.body, '')
  }

  const native = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl: async () => new Response(null, { status: 200 }) },
  )
  assert.equal(native.ok, true)
  if (native.ok) assert.equal(native.body, '')

  const asJson = await executeApi(
    { ...example, method: 'POST', expectJson: true, input: {}, parse: (body) => body },
    { fetchImpl: async () => responseWithNullBody(async () => '') },
  )
  assert.equal(asJson.ok, false)
  if (!asJson.ok) assert.equal(asJson.error.category, 'response-parsing')

  const timed = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      timeoutMs: 30,
      fetchImpl: async () => responseWithNullBody(() => new Promise(() => undefined)),
    },
  )
  assert.equal(timed.ok, false)
  if (!timed.ok) assert.equal(timed.error.category, 'timeout')

  const user = new AbortController()
  const aborted = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    {
      signal: user.signal,
      timeoutMs: 500,
      fetchImpl: async () => {
        setTimeout(() => user.abort(new Error('Bearer leaked-token')), 15)
        return responseWithNullBody(() => new Promise(() => undefined))
      },
    },
  )
  assert.equal(aborted.ok, false)
  if (!aborted.ok) {
    assert.equal(aborted.error.category, 'abort')
    assert.equal(aborted.error.message.includes('leaked-token'), false)
  }
})

test('GET with a supplied body does not fetch', async () => {
  let called = false
  const fetchImpl: typeof fetch = async () => {
    called = true
    return new Response('no', { status: 200 })
  }
  const withObject = await executeApi(
    { ...example, method: 'GET', expectJson: false, input: { id: 1 } },
    { fetchImpl },
  )
  const withNull = await executeApi(
    { ...example, method: 'GET', expectJson: false, input: null },
    { fetchImpl },
  )
  assert.equal(called, false)
  assert.equal(withObject.ok, false)
  assert.equal(withNull.ok, false)
  if (!withObject.ok && !withNull.ok) {
    assert.equal(withObject.error.category, 'validation')
    assert.equal(withNull.error.category, 'validation')
    assert.equal(withObject.error.message.includes('id'), false)
  }
})

test('a whitespace-only JSON body uses the empty-body contract', async () => {
  const json = await executeApi(
    { ...example, method: 'POST', expectJson: true, input: {}, parse: (body) => body },
    { fetchImpl: async () => jsonResponse(200, ' \n\t') },
  )
  assert.equal(json.ok, false)
  if (!json.ok) {
    assert.equal(json.error.category, 'response-parsing')
    assert.match(json.error.message, /empty/)
  }

  const text = await executeApi(
    { ...example, method: 'POST', expectJson: false, input: {} },
    { fetchImpl: async () => new Response(' \n\t', { status: 200 }) },
  )
  assert.equal(text.ok, true)
  if (text.ok) assert.equal(text.body, ' \n\t')
})
