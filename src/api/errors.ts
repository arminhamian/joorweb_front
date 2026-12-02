export type ApiErrorCategory =
  | 'http'
  | 'network'
  | 'timeout'
  | 'abort'
  | 'request-serialization'
  | 'response-parsing'
  | 'application-interpretation'
  | 'validation'
  | 'unknown'

export type ApiError = {
  category: ApiErrorCategory
  message: string
  operationName: string
  status?: number
  contentType?: string
  cause?: unknown
}

export type ApiSuccess<T> = {
  ok: true
  status: number
  body: T
  /** Set only when the method supplies a reader. Absent means HTTP success was not interpreted. */
  applicationSuccess: boolean | undefined
}

export type ApiResult<T> = ApiSuccess<T> | { ok: false; error: ApiError }

const secretInMessage = /bearer\s+\S+|password|passwd|secret|cookie|authorization\s*[:=]/i

export function apiError(
  operationName: string,
  category: ApiErrorCategory,
  message: string,
  extra: { status?: number; contentType?: string; cause?: unknown } = {},
): ApiError {
  const error: ApiError = { category, message, operationName }
  if (extra.status !== undefined) error.status = extra.status
  if (extra.contentType !== undefined) error.contentType = extra.contentType
  if (extra.cause !== undefined) error.cause = extra.cause
  return error
}

/** Use a thrown message only when it cannot carry a credential, token, cookie, or body. */
export function publicErrorMessage(fallback: string, error: unknown): string {
  if (!(error instanceof Error)) return fallback
  const message = error.message.replace(/\s+/g, ' ').trim()
  if (message === '' || message.length > 180) return fallback
  if (secretInMessage.test(message)) return fallback
  return message
}

const safeCauseMessage = 'The request body could not be serialized.'

/** A fresh error. The original message, stack, and nested cause are not copied. */
export function sanitizedCause(cause: unknown): Error | undefined {
  if (cause instanceof TypeError) return new TypeError(safeCauseMessage)
  if (cause instanceof Error) return new Error(safeCauseMessage)
  return undefined
}

export function unexpectedApiStructure(detail: string): Error {
  const error = new Error(detail)
  error.name = 'ApiStructureError'
  return error
}

export function isApiStructureError(error: unknown): error is Error {
  return error instanceof Error && error.name === 'ApiStructureError'
}
