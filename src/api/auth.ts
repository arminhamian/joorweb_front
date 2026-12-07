export type ApiAuthRequirement = 'bearer' | 'none' | 'unspecified'

export type ApiAuthContext = {
  operationName: string
  requirement: ApiAuthRequirement
}

/**
 * Extension point for a future approved mechanism.
 * The default reads no storage and supplies no Authorization header.
 */
export type ApiAuthBoundary = {
  headers(
    context: ApiAuthContext,
  ): Promise<Record<string, string> | undefined> | Record<string, string> | undefined
}

export const noAuthBoundary: ApiAuthBoundary = {
  headers() {
    return undefined
  },
}

let activeBoundary: ApiAuthBoundary = noAuthBoundary
let onUnauthorized: () => void = () => undefined

/** The panel session module installs this. Login stays on `auth: 'none'`. */
export function setApiAuthBoundary(boundary: ApiAuthBoundary): void {
  activeBoundary = boundary
}

export function currentApiAuthBoundary(): ApiAuthBoundary {
  return activeBoundary
}

export function setUnauthorizedHandler(handler: () => void): void {
  onUnauthorized = handler
}

export function notifyUnauthorized(): void {
  onUnauthorized()
}

export function authorizationValue(headers: Record<string, string> | undefined): string | undefined {
  if (!headers) return undefined
  const found = Object.entries(headers).find(([key]) => key.toLowerCase() === 'authorization')
  const value = found?.[1]?.trim()
  return value ? value : undefined
}

export function headersWithoutAuthorization(headers: Record<string, string> | undefined): Record<string, string> {
  const next: Record<string, string> = {}
  if (!headers) return next
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === 'authorization') continue
    next[key] = value
  }
  return next
}
