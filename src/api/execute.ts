import { authorizationValue, currentApiAuthBoundary, headersWithoutAuthorization, notifyUnauthorized, type ApiAuthBoundary, type ApiAuthRequirement } from './auth.ts'
import { cleanTimeout, readApiConfig, type ReadApiConfigOptions } from './config.ts'
import { apiError, isApiStructureError, publicErrorMessage, sanitizedCause, type ApiError, type ApiResult } from './errors.ts'
import { buildApiUrl } from './url.ts'

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type ApiRequestBase<TInput> = {
  name: string
  path: string
  method: ApiMethod
  auth: ApiAuthRequirement
  successStatuses: readonly number[]
  input: TInput
  validate?: (input: TInput) => void
}

export type ApiJsonRequest<TInput, TOutput> = ApiRequestBase<TInput> & {
  expectJson: true
  parse: (body: unknown) => TOutput
  readApplicationSuccess?: (body: unknown) => boolean
}

export type ApiTextRequest<TInput> = ApiRequestBase<TInput> & {
  expectJson: false
  parse?: never
  readApplicationSuccess?: never
}

export type ApiRequest<TInput, TOutput> = ApiJsonRequest<TInput, TOutput> | ApiTextRequest<TInput>

export type ExecuteApiOptions = {
  config?: ReadApiConfigOptions
  fetchImpl?: typeof fetch
  signal?: AbortSignal
  timeoutMs?: number
  authBoundary?: ApiAuthBoundary
}

type StopKind = 'timeout' | 'abort'

function isFormDataBody(value: unknown): value is FormData {
  return typeof FormData !== 'undefined' && value instanceof FormData
}

function mediaType(contentType: string | null): string | undefined {
  if (!contentType) return undefined
  const media = contentType.split(';')[0]?.trim().toLowerCase()
  return media ? media : undefined
}

function acceptsJson(media: string | undefined): boolean {
  if (!media) return true
  return media === 'application/json' || media.endsWith('+json')
}

function timeoutReason(): DOMException {
  return new DOMException('The request timed out.', 'TimeoutError')
}

function failureFromKind(operationName: string, kind: StopKind | undefined): ApiError {
  if (kind === 'timeout') return apiError(operationName, 'timeout', 'The request timed out.')
  return apiError(operationName, 'abort', 'The request was cancelled.')
}

/**
 * One controller and one timer per call. The first of caller abort and timeout wins.
 * dispose() drops a late timer so it cannot abort a later call.
 */
function linkAbort(user: AbortSignal | undefined, timeoutMs: number | undefined) {
  const controller = new AbortController()
  let timer: ReturnType<typeof setTimeout> | undefined
  let disposed = false
  let winner: StopKind | undefined
  let onUserAbort: (() => void) | undefined

  const stop = (kind: StopKind, reason: unknown) => {
    if (disposed || winner !== undefined) return
    winner = kind
    if (!controller.signal.aborted) controller.abort(reason)
  }

  const dispose = () => {
    if (disposed) return
    disposed = true
    if (timer !== undefined) clearTimeout(timer)
    if (user && onUserAbort) user.removeEventListener('abort', onUserAbort)
  }

  if (user?.aborted) {
    stop('abort', user.reason)
    return { controller, already: true, kind: () => winner, dispose }
  }
  if (timeoutMs === 0) {
    stop('timeout', timeoutReason())
    return { controller, already: true, kind: () => winner, dispose }
  }

  if (user) {
    onUserAbort = () => stop('abort', user.reason)
    user.addEventListener('abort', onUserAbort)
  }
  if (timeoutMs != null) {
    timer = setTimeout(() => stop('timeout', timeoutReason()), timeoutMs)
  }

  return { controller, already: false, kind: () => winner, dispose }
}

function withoutContentType(headers: Record<string, string>): Record<string, string> {
  const next: Record<string, string> = {}
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === 'content-type') continue
    next[key] = value
  }
  return next
}

function prepareBody(
  method: ApiMethod,
  input: unknown,
):
  | { ok: true; body: BodyInit | undefined; json: boolean }
  | { ok: false; kind: 'validation' }
  | { ok: false; kind: 'serialization'; cause: unknown } {
  if (method === 'GET' && input !== undefined) return { ok: false, kind: 'validation' }
  if (input === undefined) return { ok: true, body: undefined, json: false }
  if (isFormDataBody(input)) return { ok: true, body: input, json: false }
  try {
    const text = JSON.stringify(input)
    if (typeof text !== 'string') {
      return { ok: false, kind: 'serialization', cause: new TypeError('The request body could not be serialized.') }
    }
    return { ok: true, body: text, json: true }
  } catch (cause) {
    return { ok: false, kind: 'serialization', cause }
  }
}

function awaitWithSignal<T>(work: Promise<T>, signal: AbortSignal): Promise<T> {
  if (signal.aborted) return Promise.reject(signal.reason)
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      signal.removeEventListener('abort', onAbort)
      reject(signal.reason)
    }
    signal.addEventListener('abort', onAbort)
    work.then(
      (value) => {
        signal.removeEventListener('abort', onAbort)
        if (signal.aborted) reject(signal.reason)
        else resolve(value)
      },
      (error: unknown) => {
        signal.removeEventListener('abort', onAbort)
        if (signal.aborted) reject(signal.reason)
        else reject(error)
      },
    )
  })
}

async function readBodyText(response: Response, signal: AbortSignal): Promise<string> {
  if (signal.aborted) throw signal.reason
  const stream = response.body
  if (!stream) {
    return awaitWithSignal(response.text(), signal)
  }

  const reader = stream.getReader()
  const onAbort = () => {
    void reader.cancel(signal.reason).catch(() => undefined)
  }
  signal.addEventListener('abort', onAbort)
  const decoder = new TextDecoder()
  let text = ''
  try {
    while (true) {
      if (signal.aborted) throw signal.reason
      let next: ReadableStreamReadResult<Uint8Array>
      try {
        next = await reader.read()
      } catch (error) {
        if (signal.aborted) throw signal.reason
        throw error
      }
      if (signal.aborted) throw signal.reason
      if (next.done) break
      if (next.value) text += decoder.decode(next.value, { stream: true })
    }
    text += decoder.decode()
    return text
  } finally {
    signal.removeEventListener('abort', onAbort)
  }
}

function readParsed<TInput, TOutput>(
  request: ApiJsonRequest<TInput, TOutput> | ApiTextRequest<TInput>,
  status: number,
  contentType: string | null,
  text: string,
): ApiResult<TOutput | string> {
  const type = mediaType(contentType)
  if (!request.successStatuses.includes(status)) {
    return {
      ok: false,
      error: apiError(request.name, 'http', 'The server returned an HTTP error.', {
        status,
        contentType: type,
      }),
    }
  }
  if (!request.expectJson) {
    return { ok: true, status, body: text, applicationSuccess: undefined }
  }
  if (!acceptsJson(type)) {
    return {
      ok: false,
      error: apiError(request.name, 'response-parsing', 'The response Content-Type was not JSON.', {
        status,
        contentType: type,
      }),
    }
  }
  if (text.trim() === '') {
    return {
      ok: false,
      error: apiError(request.name, 'response-parsing', 'The response body was empty.', {
        status,
        contentType: type,
      }),
    }
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(text) as unknown
  } catch {
    return {
      ok: false,
      error: apiError(request.name, 'response-parsing', 'The response body was not valid JSON.', {
        status,
        contentType: type,
      }),
    }
  }
  let body: TOutput
  try {
    body = request.parse(parsed)
  } catch (error) {
    const message = isApiStructureError(error)
      ? publicErrorMessage('The response did not match the expected structure.', error)
      : 'The response did not match the expected structure.'
    return {
      ok: false,
      error: apiError(request.name, 'response-parsing', message, { status, contentType: type }),
    }
  }
  if (!request.readApplicationSuccess) {
    return { ok: true, status, body, applicationSuccess: undefined }
  }
  try {
    return {
      ok: true,
      status,
      body,
      applicationSuccess: request.readApplicationSuccess(parsed),
    }
  } catch (error) {
    return {
      ok: false,
      error: apiError(
        request.name,
        'application-interpretation',
        publicErrorMessage('The response could not be interpreted.', error),
        { status, contentType: type },
      ),
    }
  }
}

async function resolveAuth<TInput, TOutput>(
  request: ApiJsonRequest<TInput, TOutput> | ApiTextRequest<TInput>,
  boundary: ApiAuthBoundary,
): Promise<{ ok: true; headers: Record<string, string> } | { ok: false; error: ApiError }> {
  if (request.auth !== 'bearer') return { ok: true, headers: {} }
  const provided = await boundary.headers({ operationName: request.name, requirement: request.auth })
  const authorization = authorizationValue(provided)
  if (!authorization) {
    return {
      ok: false,
      error: apiError(request.name, 'unknown', 'No approved auth mechanism is configured for bearerAuth.'),
    }
  }
  return { ok: true, headers: { Authorization: authorization } }
}

export function executeApi<TInput, TOutput>(
  request: ApiJsonRequest<TInput, TOutput>,
  options?: ExecuteApiOptions,
): Promise<ApiResult<TOutput>>
export function executeApi<TInput>(
  request: ApiTextRequest<TInput>,
  options?: ExecuteApiOptions,
): Promise<ApiResult<string>>
export async function executeApi<TInput, TOutput>(
  request: ApiJsonRequest<TInput, TOutput> | ApiTextRequest<TInput>,
  options: ExecuteApiOptions = {},
): Promise<ApiResult<TOutput | string>> {
  let baseUrl: string
  let timeoutFromConfig: number | undefined
  let commonHeaders: Record<string, string>
  try {
    const config = readApiConfig(options.config)
    baseUrl = config.baseUrl
    timeoutFromConfig = config.timeoutMs
    commonHeaders = config.headers
  } catch (error) {
    const detail = error instanceof Error ? publicErrorMessage('Invalid API config.', error) : 'Invalid API config.'
    return { ok: false, error: apiError(request.name, 'unknown', detail) }
  }

  let url: string
  try {
    url = buildApiUrl(baseUrl, request.path)
  } catch (error) {
    const detail = error instanceof Error ? publicErrorMessage('Invalid API URL.', error) : 'Invalid API URL.'
    return { ok: false, error: apiError(request.name, 'unknown', detail) }
  }

  if (request.validate) {
    try {
      request.validate(request.input)
    } catch (error) {
      return {
        ok: false,
        error: apiError(
          request.name,
          'validation',
          publicErrorMessage('The request input was rejected.', error),
        ),
      }
    }
  }

  const prepared = prepareBody(request.method, request.input)
  if (!prepared.ok) {
    if (prepared.kind === 'validation') {
      return {
        ok: false,
        error: apiError(request.name, 'validation', 'This method cannot include a request body.'),
      }
    }
    return {
      ok: false,
      error: apiError(request.name, 'request-serialization', 'The request body could not be serialized.', {
        cause: sanitizedCause(prepared.cause),
      }),
    }
  }

  const auth = await resolveAuth(request, options.authBoundary ?? currentApiAuthBoundary())
  if (!auth.ok) return { ok: false, error: auth.error }

  let timeoutMs: number | undefined
  try {
    timeoutMs = options.timeoutMs !== undefined ? cleanTimeout(options.timeoutMs) : timeoutFromConfig
  } catch (error) {
    const detail = error instanceof Error ? publicErrorMessage('Invalid API config.', error) : 'Invalid API config.'
    return { ok: false, error: apiError(request.name, 'unknown', detail) }
  }

  let headers = headersWithoutAuthorization(commonHeaders)
  if (prepared.json) headers['Content-Type'] = 'application/json'
  if (!prepared.json && prepared.body !== undefined) headers = withoutContentType(headers)
  if (auth.headers.Authorization) headers.Authorization = auth.headers.Authorization

  const link = linkAbort(options.signal, timeoutMs)
  const fetchImpl = options.fetchImpl ?? globalThis.fetch
  let responseReceived = false
  let responseStatus: number | undefined
  let responseType: string | null = null
  try {
    if (link.already || link.controller.signal.aborted) {
      return { ok: false, error: failureFromKind(request.name, link.kind()) }
    }
    const response = await fetchImpl(url, {
      method: request.method,
      headers,
      body: prepared.body,
      signal: link.controller.signal,
    })
    responseReceived = true
    responseStatus = response.status
    responseType = response.headers.get('Content-Type')
    const text = await readBodyText(response, link.controller.signal)
    if (link.controller.signal.aborted || link.kind() !== undefined) {
      return { ok: false, error: failureFromKind(request.name, link.kind()) }
    }
    const parsed = readParsed(request, response.status, responseType, text)
    if (!parsed.ok && parsed.error.status === 401 && request.auth === 'bearer') notifyUnauthorized()
    return parsed
  } catch (error) {
    if (link.controller.signal.aborted || link.kind() !== undefined) {
      return { ok: false, error: failureFromKind(request.name, link.kind()) }
    }
    if (responseReceived && error instanceof TypeError) {
      return {
        ok: false,
        error: apiError(request.name, 'response-parsing', 'The response body could not be read.', {
          status: responseStatus,
          contentType: mediaType(responseType),
        }),
      }
    }
    if (error instanceof TypeError) {
      return { ok: false, error: apiError(request.name, 'network', 'The request did not reach the server.') }
    }
    return {
      ok: false,
      error: apiError(
        request.name,
        'unknown',
        publicErrorMessage('The request failed before a response.', error),
      ),
    }
  } finally {
    link.dispose()
  }
}
