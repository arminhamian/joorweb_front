import type { LoginArea } from '../api/authLogin.ts'
import type { LoginContextResult } from '../login/resolveLoginContext.ts'

export const platformPanelHost = 'panel.joorweb.com'
export const platformPanelCode = 'platform_panel'

export type AreaCandidate = {
  area_id?: unknown
  area_code?: unknown
  area_name?: unknown
  modules?: unknown
  menu_nodes?: unknown
  addresses?: unknown
}

export type AreaSelection =
  | { ok: true; area: LoginArea }
  | { ok: false; reason: 'missing' | 'incomplete' }

function normalizedHost(hostname: string): string {
  return hostname.trim().toLowerCase()
}

/**
 * Domain passed into the area resolver. localhost and 127.0.0.1 use the
 * platform host. Every other hostname is returned unchanged. This does not
 * read or rewrite the page URL.
 */
export function panelAreaDomain(hostname: string): string {
  const host = normalizedHost(hostname)
  if (host === 'localhost' || host === '127.0.0.1') return platformPanelHost
  return hostname
}

function complete(area: AreaCandidate): boolean {
  return (
    typeof area.area_id === 'number' &&
    Number.isInteger(area.area_id) &&
    typeof area.area_code === 'string' &&
    area.area_code.trim() !== '' &&
    typeof area.area_name === 'string' &&
    area.area_name.trim() !== '' &&
    Array.isArray(area.modules) &&
    Array.isArray(area.menu_nodes) &&
    Array.isArray(area.addresses)
  )
}

function oneMatch(areas: readonly AreaCandidate[], areaCode: string): AreaSelection {
  const matches = areas.filter((area) => area.area_code === areaCode)
  if (matches.length !== 1) return { ok: false, reason: 'missing' }
  const match = matches[0]
  if (!match || !complete(match)) return { ok: false, reason: 'incomplete' }
  return { ok: true, area: match as LoginArea }
}

/**
 * panel.joorweb.com, including a local browser host mapped by panelAreaDomain,
 * always uses the platform_panel row.
 * Any other host uses the area code already chosen by the login resolver.
 * The first row in the response is never a fallback.
 */
export function selectLoginArea(
  context: Pick<LoginContextResult, 'hostname' | 'status' | 'areaCode'>,
  areas: readonly AreaCandidate[],
): AreaSelection {
  const hostname = panelAreaDomain(context.hostname)
  if (normalizedHost(hostname) === platformPanelHost) {
    return oneMatch(areas, platformPanelCode)
  }
  if (context.status !== 'success' || context.areaCode == null || context.areaCode.trim() === '') {
    return { ok: false, reason: 'missing' }
  }
  return oneMatch(areas, context.areaCode)
}
