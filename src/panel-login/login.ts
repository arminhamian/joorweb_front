import { authLogin } from '../api/authLogin.ts'
import type { ApiError } from '../api/errors.ts'
import { domainForLogin, type LoginContextResult } from '../login/resolveLoginContext.ts'
import { productionLoginContexts, type LoginContextRow } from '../login/loginContextRegistry.ts'
import { panelCopy } from './copy.ts'

export type LoginOutcome =
  | { ok: true; session: 'not-established' }
  | { ok: false; message: string }

export type LoginSubmitOptions = {
  fetchImpl?: typeof fetch
  registry?: readonly LoginContextRow[]
  timeoutMs?: number
  signal?: AbortSignal
}

function messageFor(error: ApiError): string {
  if (error.category === 'validation') return panelCopy.contractError
  if (error.category === 'network') return panelCopy.networkError
  if (error.category === 'timeout') return panelCopy.timeoutError
  if (error.category === 'abort') return panelCopy.aborted
  if (error.category === 'response-parsing') return panelCopy.invalidResponse
  if (error.category === 'http') {
    switch (error.status) {
      case 400:
        return panelCopy.http400
      case 401:
        return panelCopy.invalidCredentials
      case 405:
        return panelCopy.http405
      case 413:
        return panelCopy.http413
      case 415:
        return panelCopy.http415
      case 422:
        return panelCopy.contractError
      case 500:
        return panelCopy.http500
      case 503:
        return panelCopy.http503
      default:
        return panelCopy.loginFailed
    }
  }
  return panelCopy.loginFailed
}

export async function submitPanelLogin(
  username: string,
  password: string,
  context: LoginContextResult,
  options: LoginSubmitOptions = {},
): Promise<LoginOutcome> {
  if (username.trim() === '' || password.length === 0) {
    return { ok: false, message: panelCopy.passwordError }
  }
  const allowed = domainForLogin(context, options.registry ?? productionLoginContexts)
  if (!allowed) return { ok: false, message: panelCopy.contextBlocked }
  const domain = context.hostname.trim().toLowerCase()
  if (domain === '') return { ok: false, message: panelCopy.contextBlocked }
  const result = await authLogin(
    { domain, username, password },
    {
      fetchImpl: options.fetchImpl,
      timeoutMs: options.timeoutMs,
      signal: options.signal,
    },
  )
  if (!result.ok) return { ok: false, message: messageFor(result.error) }
  return { ok: true, session: 'not-established' }
}
