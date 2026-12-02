import { panelCopy } from './copy.ts'
import { writePanelSession } from './session.ts'
import {
  domainForLogin,
  type LoginContextResult,
} from '../login/resolveLoginContext.ts'
import { productionLoginContexts, type LoginContextRow } from '../login/loginContextRegistry.ts'

export const panelLoginUrl = 'https://apiv2.joorweb.com/api/v1/auth/login'

type LoginPayload = {
  token?: string
  token_type?: string
  message_fa?: string
}

export type LoginOutcome = { ok: true } | { ok: false; message: string }

export type LoginSubmitOptions = {
  fetchImpl?: typeof fetch
  registry?: readonly LoginContextRow[]
}

export async function submitPanelLogin(
  username: string,
  password: string,
  context: LoginContextResult,
  options: LoginSubmitOptions = {},
): Promise<LoginOutcome> {
  const name = username.trim()
  if (!name || !password) return { ok: false, message: panelCopy.passwordError }
  const domain = domainForLogin(context, options.registry ?? productionLoginContexts)
  if (!domain) return { ok: false, message: panelCopy.contextBlocked }
  const fetchImpl = options.fetchImpl ?? fetch
  try {
    const response = await fetchImpl(panelLoginUrl, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain, username: name, password }),
    })
    const data = (await response.json().catch(() => ({}))) as LoginPayload
    if (!response.ok || !data.token) {
      return { ok: false, message: data.message_fa || panelCopy.loginFailed }
    }
    writePanelSession({
      token: data.token,
      tokenType: data.token_type || 'Bearer',
      label: name,
    })
    return { ok: true }
  } catch {
    return { ok: false, message: panelCopy.networkError }
  }
}
