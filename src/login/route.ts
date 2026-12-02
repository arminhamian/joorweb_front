import { developmentLoginSetting } from './developmentLoginSetting.ts'
import {
  resolveLoginContext,
  type LoginContextAddress,
  type ResolveLoginContextOptions,
} from './resolveLoginContext.ts'

export type AppView = 'landing' | 'login' | 'unavailable'

export type AppRoute = {
  view: AppView
  /** True only when the resolver returned one valid context. */
  loginForm: boolean
  message: string | null
}

const unavailableMessage = {
  'invalid-path': 'این مسیر برای این نشانی ورود نیست.',
  'ambiguous-match': 'این نشانی با بیش از یک ورود هم‌خوان است.',
} as const

function appContextOptions(): ResolveLoginContextOptions {
  const env = import.meta.env
  return {
    development: env && env.DEV ? developmentLoginSetting : undefined,
  }
}

export function readAppRoute(
  location: string | URL | LoginContextAddress = window.location,
  options?: ResolveLoginContextOptions,
): AppRoute {
  const context = resolveLoginContext(location, options ?? appContextOptions())
  if (context.status === 'success') {
    return { view: 'login', loginForm: true, message: null }
  }
  if (context.status === 'unknown') {
    return { view: 'landing', loginForm: false, message: null }
  }
  return {
    view: 'unavailable',
    loginForm: false,
    message: unavailableMessage[context.reason === 'ambiguous-match' ? 'ambiguous-match' : 'invalid-path'],
  }
}

export function readAppView(
  location?: string | URL | LoginContextAddress,
  options?: ResolveLoginContextOptions,
): AppView {
  return readAppRoute(location, options).view
}

export function goToLogin(): void {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/login' && window.location.hash === '') return
  window.history.pushState({ view: 'login' }, '', '/login')
}

export function goToLanding(): void {
  if (window.location.pathname === '/' && window.location.hash === '') return
  window.history.pushState({ view: 'landing' }, '', '/')
}

/**
 * There is no Platform Admin page in this app. `apps/admin` is a separate Vite
 * app whose shell path is `/` on its own server. That path is not a route here.
 * A stored token must not open the marketing landing or a query-string redirect.
 */
export function platformPanelRoute(): null {
  return null
}
