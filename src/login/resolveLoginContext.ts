import { panelAreaDomain } from '../platform-panel/selectLoginArea.ts'
import type { DevelopmentLoginSetting } from './developmentLoginSetting.ts'
import {
  productionLoginContexts,
  type LoginContextRow,
} from './loginContextRegistry.ts'

export type LoginContextStatus = 'success' | 'unknown' | 'invalid' | 'ambiguous'

export type LoginContextReason =
  | 'matched'
  | 'unknown-hostname'
  | 'invalid-path'
  | 'ambiguous-match'

export type LoginContextResult = {
  status: LoginContextStatus
  areaCode: string | null
  hostname: string
  pathname: string
  reason: LoginContextReason
  /** Value for the login body's `domain`. Null means the attempt must not fetch. */
  authDomain: string | null
}

export type LoginContextAddress = {
  hostname: string
  port?: string
  pathname: string
  search?: string
  hash?: string
}

export type ResolveLoginContextOptions = {
  registry?: readonly LoginContextRow[]
  development?: DevelopmentLoginSetting
}

type NormalizedAddress = {
  hostname: string
  port: string
  pathname: string
}

const developmentHosts = new Set(['localhost', '127.0.0.1'])
const platformHost = 'panel.joorweb.com'

function normalizeHostname(hostname: string): string {
  const trimmed = hostname.trim().toLowerCase()
  return trimmed.endsWith('.') ? trimmed.slice(0, -1) : trimmed
}

function normalizePathname(pathname: string): string {
  if (pathname === '' || pathname === '/') return '/'
  const withoutTrailingSlash = pathname.replace(/\/+$/, '')
  return withoutTrailingSlash === '' ? '/' : withoutTrailingSlash
}

function isDevelopmentHost(hostname: string): boolean {
  return developmentHosts.has(hostname)
}

function developmentHostMatches(addressHost: string, settingHost: string): boolean {
  const expected = normalizeHostname(settingHost)
  if (addressHost === expected) return true
  return (
    panelAreaDomain(addressHost) === platformHost &&
    panelAreaDomain(expected) === platformHost &&
    addressHost !== platformHost &&
    expected !== platformHost
  )
}

function readAddress(input: string | URL | LoginContextAddress): NormalizedAddress {
  if (typeof input === 'string') {
    const url = new URL(input)
    return {
      hostname: normalizeHostname(url.hostname),
      port: url.port,
      pathname: normalizePathname(url.pathname),
    }
  }
  if (input instanceof URL) {
    return {
      hostname: normalizeHostname(input.hostname),
      port: input.port,
      pathname: normalizePathname(input.pathname),
    }
  }
  return {
    hostname: normalizeHostname(input.hostname),
    port: input.port ?? '',
    pathname: normalizePathname(input.pathname),
  }
}

function sameHostAndPath(address: NormalizedAddress, row: LoginContextRow): boolean {
  return (
    address.hostname === normalizeHostname(row.hostname) &&
    address.pathname === normalizePathname(row.pathname)
  )
}

function platformRow(registry: readonly LoginContextRow[]): LoginContextRow | undefined {
  return registry.find(
    (row) => row.areaCode === 'platform_panel' && normalizeHostname(row.hostname) === platformHost,
  )
}

function authDomainFor(
  areaCode: string,
  hostname: string,
  pathname: string,
  registry: readonly LoginContextRow[],
  developmentMatched: boolean,
): string | null {
  if (areaCode === 'platform_panel') {
    if (!platformRow(registry)) return null
    if (hostname === platformHost) return platformHost
    if (developmentMatched && panelAreaDomain(hostname) === platformHost) return platformHost
    return null
  }
  if (developmentMatched || isDevelopmentHost(hostname) || hostname === platformHost || hostname === '') {
    return null
  }
  const row = registry.find((item) => {
    return (
      item.areaCode === areaCode &&
      item.areaCode !== 'platform_panel' &&
      normalizeHostname(item.hostname) === hostname &&
      normalizePathname(item.pathname) === normalizePathname(pathname)
    )
  })
  return row ? hostname : null
}

function finish(
  status: LoginContextStatus,
  address: NormalizedAddress,
  reason: LoginContextReason,
  areaCode: string | null,
  authDomain: string | null,
): LoginContextResult {
  return {
    status,
    areaCode,
    hostname: address.hostname,
    pathname: address.pathname,
    reason,
    authDomain,
  }
}

export function resolveLoginContext(
  input: string | URL | LoginContextAddress,
  options: ResolveLoginContextOptions = {},
): LoginContextResult {
  const address = readAddress(input)
  const registry = options.registry ?? productionLoginContexts
  const matches: string[] = []
  let developmentMatched = false

  if (
    options.development &&
    developmentHostMatches(address.hostname, options.development.hostname) &&
    address.port === options.development.port &&
    address.pathname === normalizePathname(options.development.pathname)
  ) {
    developmentMatched = true
    matches.push(options.development.areaCode)
  }

  if (!isDevelopmentHost(address.hostname)) {
    for (const row of registry) {
      const rowHost = normalizeHostname(row.hostname)
      if (isDevelopmentHost(rowHost)) continue
      if (sameHostAndPath(address, row)) matches.push(row.areaCode)
    }
  }

  if (matches.length > 1) return finish('ambiguous', address, 'ambiguous-match', null, null)
  if (matches.length === 1) {
    const areaCode = matches[0]
    return finish(
      'success',
      address,
      'matched',
      areaCode,
      authDomainFor(areaCode, address.hostname, address.pathname, registry, developmentMatched),
    )
  }

  const hostIsKnown =
    !isDevelopmentHost(address.hostname) &&
    registry.some((row) => {
      const rowHost = normalizeHostname(row.hostname)
      return !isDevelopmentHost(rowHost) && rowHost === address.hostname
    })

  if (hostIsKnown) return finish('invalid', address, 'invalid-path', null, null)
  return finish('unknown', address, 'unknown-hostname', null, null)
}

/** Domain placed in the login body. Null refuses the request. */
export function domainForLogin(
  context: LoginContextResult,
  registry: readonly LoginContextRow[] = productionLoginContexts,
): string | null {
  if (context.status !== 'success' || context.areaCode == null) return null
  const host = normalizeHostname(context.hostname)
  const developmentMatched =
    context.areaCode === 'platform_panel' && panelAreaDomain(host) === platformHost && host !== platformHost
  const domain = authDomainFor(
    context.areaCode,
    context.hostname,
    context.pathname,
    registry,
    developmentMatched,
  )
  if (domain == null || context.authDomain !== domain) return null
  return domain
}
