import { useEffect, useState, type MouseEvent } from 'react'
import { usePreferences } from '../features/preferences/usePreferences.ts'
import { isDirection, isLanguage } from '../features/preferences/types.ts'
import { businessModules } from '../modules/index.ts'
import { matchRoute, readPath, routes, shellPath } from '../routes/routes.ts'
import { shellCopy } from '../shared/copy.ts'
import { temporaryShellStyle } from '../shared/temporary-style.ts'
import './AdminLayout.css'

export function AdminLayout() {
  const { language, direction, setLanguage, setDirection } = usePreferences()
  const copy = shellCopy[language]
  const [path, setPath] = useState(readPath)
  const [navOpen, setNavOpen] = useState(false)
  const routeId = matchRoute(path)

  useEffect(() => {
    const sync = () => setPath(readPath())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  function followRoute(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    setNavOpen(false)
    if (readPath() === href) return
    window.history.pushState(null, '', href)
    setPath(href)
  }

  return (
    <div className="admin-shell" data-style={temporaryShellStyle ? 'temporary' : 'tokens'}>
      <header className="admin-header">
        <button
          type="button"
          className="admin-menu"
          aria-expanded={navOpen}
          aria-controls="admin-navigation"
          onClick={() => setNavOpen((open) => !open)}
        >
          {copy.menu}
        </button>
        <p className="admin-product">{copy.product}</p>
        <div className="admin-controls">
          <label>
            {copy.language}
            <select
              value={language}
              onChange={(event) => {
                if (isLanguage(event.target.value)) setLanguage(event.target.value)
              }}
            >
              <option value="fa">{copy.persian}</option>
              <option value="en">{copy.english}</option>
            </select>
          </label>
          <label>
            {copy.direction}
            <select
              value={direction}
              onChange={(event) => {
                if (isDirection(event.target.value)) setDirection(event.target.value)
              }}
            >
              <option value="rtl">{copy.rtl}</option>
              <option value="ltr">{copy.ltr}</option>
            </select>
          </label>
        </div>
      </header>
      <div className="admin-body">
        <aside
          id="admin-navigation"
          className="admin-sidebar"
          data-open={navOpen ? 'true' : 'false'}
        >
          <nav aria-label={copy.navigation}>
            <ul>
              {routes.map((route) => (
                <li key={route.id}>
                  <a
                    href={route.path}
                    aria-current={routeId === route.id ? 'page' : undefined}
                    onClick={(event) => followRoute(event, route.path)}
                  >
                    {copy.shell}
                  </a>
                </li>
              ))}
              {businessModules.map((moduleName) => (
                <li key={moduleName}>{moduleName}</li>
              ))}
            </ul>
          </nav>
        </aside>
        <main className="admin-main">
          {routeId === 'shell' ? (
            <>
              <h1>{copy.shell}</h1>
              {businessModules.length === 0 ? <p>{copy.empty}</p> : null}
            </>
          ) : (
            <>
              <h1>{copy.notFound}</h1>
              <p>
                <a href={shellPath} onClick={(event) => followRoute(event, shellPath)}>
                  {copy.shell}
                </a>
              </p>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
