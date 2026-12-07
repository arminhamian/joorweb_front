import { isRfc3339DateTime, type LoginArea, type LoginUser } from '../api/authLogin.ts'
import { setApiAuthBoundary, setUnauthorizedHandler, type ApiAuthBoundary } from '../api/auth.ts'

/** One versioned key. Holds the bearer session and the panel fields needed after refresh. */
export const panelSessionKey = 'joorweb.panel.session.v1'

const tokenPattern = /^[a-f0-9]{64}$/

export type StoredPanelSession = {
  token: string
  token_type: 'Bearer'
  expires_at: string
  username: string
  user: LoginUser
  area: LoginArea
}

type StoredRecord = StoredPanelSession & { v: 1 }

const listeners = new Set<() => void>()
let snapshot: StoredPanelSession | null = null

function browserStorage(): Storage | null {
  try {
    const store = globalThis.localStorage
    if (!store || typeof store.getItem !== 'function' || typeof store.setItem !== 'function') return null
    return store
  } catch {
    return null
  }
}

function notify(): void {
  for (const listener of listeners) listener()
}

function remember(session: StoredPanelSession | null): void {
  snapshot = session
  notify()
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function textOrNull(value: unknown): string | null | undefined {
  if (value === null) return null
  if (typeof value === 'string') return value
  return undefined
}

function userFrom(value: unknown): LoginUser | null {
  if (!isRecord(value)) return null
  const keys = Object.keys(value)
  if (keys.length !== 3 || !keys.includes('first_name') || !keys.includes('last_name') || !keys.includes('display_name')) {
    return null
  }
  const first = textOrNull(value.first_name)
  const last = textOrNull(value.last_name)
  const display = textOrNull(value.display_name)
  if (first === undefined || last === undefined || display === undefined) return null
  return { first_name: first, last_name: last, display_name: display }
}

function areaFrom(value: unknown): LoginArea | null {
  if (!isRecord(value)) return null
  if (typeof value.area_id !== 'number' || !Number.isInteger(value.area_id)) return null
  if (typeof value.area_code !== 'string' || value.area_code.trim() === '') return null
  if (typeof value.area_name !== 'string') return null
  if (!Array.isArray(value.modules) || !Array.isArray(value.menu_nodes) || !Array.isArray(value.addresses)) return null
  return value as LoginArea
}

function expiresInFuture(expiresAt: string, now: number): boolean {
  if (!isRfc3339DateTime(expiresAt)) return false
  const time = Date.parse(expiresAt)
  return !Number.isNaN(time) && time > now
}

function parseRecord(raw: string, now: number): { ok: true; session: StoredPanelSession } | { ok: false; drop: boolean } {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw) as unknown
  } catch {
    return { ok: false, drop: true }
  }
  if (!isRecord(parsed)) return { ok: false, drop: true }
  const keys = Object.keys(parsed)
  const allowed = ['v', 'token', 'token_type', 'expires_at', 'username', 'user', 'area']
  if (keys.length !== allowed.length || allowed.some((key) => !keys.includes(key))) return { ok: false, drop: true }
  if (parsed.v !== 1) return { ok: false, drop: true }
  if (typeof parsed.token !== 'string' || !tokenPattern.test(parsed.token)) return { ok: false, drop: true }
  if (parsed.token_type !== 'Bearer') return { ok: false, drop: true }
  if (typeof parsed.expires_at !== 'string' || !isRfc3339DateTime(parsed.expires_at)) return { ok: false, drop: true }
  if (typeof parsed.username !== 'string') return { ok: false, drop: true }
  const user = userFrom(parsed.user)
  const area = areaFrom(parsed.area)
  if (!user || !area) return { ok: false, drop: true }
  const session: StoredPanelSession = {
    token: parsed.token,
    token_type: 'Bearer',
    expires_at: parsed.expires_at,
    username: parsed.username,
    user,
    area,
  }
  if (!expiresInFuture(session.expires_at, now)) return { ok: false, drop: true }
  return { ok: true, session }
}

function removeKey(): void {
  const store = browserStorage()
  if (!store) return
  store.removeItem(panelSessionKey)
}

export function currentStoredPanelSession(): StoredPanelSession | null {
  return snapshot
}

export function subscribeStoredPanelSession(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Read the key. Missing, invalid, and expired sessions are cleared. */
export function enforceStoredPanelSession(now = Date.now()): StoredPanelSession | null {
  const store = browserStorage()
  if (!store) {
    remember(null)
    return null
  }
  const raw = store.getItem(panelSessionKey)
  if (raw === null) {
    remember(null)
    return null
  }
  const parsed = parseRecord(raw, now)
  if (!parsed.ok) {
    if (parsed.drop) removeKey()
    remember(null)
    return null
  }
  remember(parsed.session)
  return parsed.session
}

export function saveStoredPanelSession(session: StoredPanelSession): void {
  const store = browserStorage()
  if (!store) return
  if (!tokenPattern.test(session.token) || session.token_type !== 'Bearer') return
  if (!isRfc3339DateTime(session.expires_at)) return
  const record: StoredRecord = {
    v: 1,
    token: session.token,
    token_type: 'Bearer',
    expires_at: session.expires_at,
    username: session.username,
    user: {
      first_name: session.user.first_name,
      last_name: session.user.last_name,
      display_name: session.user.display_name,
    },
    area: session.area,
  }
  store.setItem(panelSessionKey, JSON.stringify(record))
  if (expiresInFuture(session.expires_at, Date.now())) remember(session)
  else remember(null)
}

export function clearStoredPanelSession(): void {
  removeKey()
  remember(null)
}

const sessionBoundary: ApiAuthBoundary = {
  headers() {
    const session = enforceStoredPanelSession()
    if (!session) return undefined
    return { Authorization: `Bearer ${session.token}` }
  },
}

setApiAuthBoundary(sessionBoundary)
setUnauthorizedHandler(() => {
  clearStoredPanelSession()
})
