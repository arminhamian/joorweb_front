import { normalizeBaseUrl } from './url.ts'

/** The only base URL named by the OpenAPI servers array. */
export const documentedBaseUrl = 'https://api.joorweb.ir'

export type ApiConfig = {
  baseUrl: string
  timeoutMs?: number
  headers: Record<string, string>
}

export type ReadApiConfigOptions = {
  baseUrl?: string
  timeoutMs?: number
  headers?: Record<string, string>
  env?: { VITE_API_BASE_URL?: string }
}

function cleanUrl(value: string | undefined): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed === '' ? undefined : trimmed
}

/** `0` is a real timeout. A missing value means no timeout. Negative and non-finite values are rejected. */
export function cleanTimeout(value: number | undefined): number | undefined {
  if (value === undefined) return undefined
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new Error('timeoutMs must be a finite number greater than or equal to 0.')
  }
  return value
}

function viteBaseUrl(): string | undefined {
  const env = (import.meta as { env?: { VITE_API_BASE_URL?: string } }).env
  return cleanUrl(env?.VITE_API_BASE_URL)
}

export function readApiConfig(options: ReadApiConfigOptions = {}): ApiConfig {
  const baseUrl = normalizeBaseUrl(
    cleanUrl(options.baseUrl) ?? cleanUrl(options.env?.VITE_API_BASE_URL) ?? viteBaseUrl() ?? documentedBaseUrl,
  )
  return {
    baseUrl,
    timeoutMs: cleanTimeout(options.timeoutMs),
    headers: { ...options.headers },
  }
}
