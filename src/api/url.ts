export function normalizeBaseUrl(value: string): string {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error('API base URL is not a valid http(s) URL.')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('API base URL must be http or https.')
  }
  if (url.username !== '' || url.password !== '') {
    throw new Error('API base URL must not include credentials.')
  }
  url.hash = ''
  if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '')
  const serialized = url.toString()
  return url.pathname === '/' && url.search === '' ? serialized.replace(/\/$/, '') : serialized
}

function relativePath(path: string): string {
  if (typeof path !== 'string' || path.trim() === '') {
    throw new Error('API path must not be empty.')
  }
  const trimmed = path.trim()
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    throw new Error('API path must not include a host.')
  }
  const relative = trimmed.replace(/^\/+/, '')
  if (relative === '') throw new Error('API path must not be empty.')
  return relative
}

function staysWithinBase(basePath: string, resolvedPath: string): boolean {
  if (basePath === '/') return true
  const root = basePath.endsWith('/') ? basePath : `${basePath}/`
  const next = resolvedPath.endsWith('/') ? resolvedPath : `${resolvedPath}/`
  return next.startsWith(root)
}

export function buildApiUrl(baseUrl: string, path: string): string {
  const base = new URL(normalizeBaseUrl(baseUrl))
  const relative = relativePath(path)
  const prefix = base.pathname === '/' ? '/' : `${base.pathname.replace(/\/+$/, '')}/`
  const resolved = new URL(relative, `${base.origin}${prefix}`)
  if (resolved.origin !== base.origin) {
    throw new Error('API path must not include a host.')
  }
  if (!staysWithinBase(base.pathname, resolved.pathname)) {
    throw new Error('API path must stay within the base URL.')
  }
  if (base.search && !relative.includes('?')) resolved.search = base.search
  return resolved.toString()
}
