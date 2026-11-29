export const shellPath = '/'

export const routes = [{ id: 'shell', path: shellPath }] as const

export type RouteId = (typeof routes)[number]['id']

export function readPath(pathname = window.location.pathname): string {
  const path = pathname.replace(/\/+$/, '')
  return path === '' ? shellPath : path
}

export function matchRoute(pathname: string): RouteId | null {
  const path = readPath(pathname)
  return routes.find((route) => route.path === path)?.id ?? null
}
