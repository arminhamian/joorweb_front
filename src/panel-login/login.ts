import { authLogin, type LoginArea, type LoginUser } from '../api/authLogin.ts'
import type { ApiError } from '../api/errors.ts'
import { domainForLogin, type LoginContextResult } from '../login/resolveLoginContext.ts'
import { productionLoginContexts, type LoginContextRow } from '../login/loginContextRegistry.ts'
import { panelAreaDomain, selectLoginArea } from '../platform-panel/selectLoginArea.ts'
import { panelCopy } from './copy.ts'
import { saveStoredPanelSession } from './storedSession.ts'

export type LoginOutcome =
  | { ok: true; session: 'not-established'; area: LoginArea; user: LoginUser }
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
  const domain = panelAreaDomain(context.hostname)
  if (domain.trim() === '') return { ok: false, message: panelCopy.contextBlocked }
  const result = await authLogin(
    { domain, username, password },
    {
      fetchImpl: options.fetchImpl,
      timeoutMs: options.timeoutMs,
      signal: options.signal,
    },
  )
  if (!result.ok) return { ok: false, message: messageFor(result.error) }
  const selected = selectLoginArea(context, result.body.data.areas)
  if (!selected.ok) return { ok: false, message: panelCopy.invalidArea }
  saveStoredPanelSession({
    token: result.body.data.token,
    token_type: result.body.data.token_type,
    expires_at: result.body.data.session.expires_at,
    username,
    user: result.body.data.user,
    area: selected.area,
  })
  return { ok: true, session: 'not-established', area: selected.area, user: result.body.data.user }
}
