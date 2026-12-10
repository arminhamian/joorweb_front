import './PanelLogin.css'
import { useEffect, useState } from 'react'
import { useInRouterContext } from 'react-router-dom'
import type { LoginArea, LoginUser } from '../../api/authLogin'
import { developmentLoginSetting } from '../../login/developmentLoginSetting'
import { resolveLoginContext } from '../../login/resolveLoginContext'
import { PlatformPanel } from '../../platform-panel/PlatformPanel'
import {
  clearStoredPanelSession,
  currentStoredPanelSession,
  enforceStoredPanelSession,
  subscribeStoredPanelSession,
} from '../../panel-login/storedSession'
import { loginSurface } from '../../panel-login/surfaceCopy'
import { PanelAuthCard } from '../PanelAuthCard/PanelAuthCard'
import { PanelShowcase } from '../PanelShowcase/PanelShowcase'

type PanelEntry = { area: LoginArea; username: string; user: LoginUser }

function entryFromSession(): PanelEntry | null {
  const session = currentStoredPanelSession()
  if (!session) return null
  return { area: session.area, username: session.username, user: session.user }
}

export function PanelLogin() {
  const loginContext = resolveLoginContext(window.location, {
    development: import.meta.env?.DEV ? developmentLoginSetting : undefined,
  })
  const loginAllowed = loginContext.status === 'success'
  const surface = loginSurface(loginContext.hostname)
  const routed = useInRouterContext()
  const [entry, setEntry] = useState<PanelEntry | null>(() => {
    enforceStoredPanelSession()
    return entryFromSession()
  })

  useEffect(() => subscribeStoredPanelSession(() => setEntry(entryFromSession())), [])

  useEffect(() => {
    const previousTitle = document.title
    document.title = entry ? 'پنل مدیر پلتفرم جوروب' : surface.documentTitle
    document.body.classList.remove('loading')
    window.scrollTo(0, 0)
    return () => {
      document.title = previousTitle
    }
  }, [entry, surface.documentTitle])

  if (entry && !routed) {
    return (
      <PlatformPanel
        area={entry.area}
        username={entry.username}
        user={entry.user}
        onLogout={() => {
          clearStoredPanelSession()
          setEntry(null)
        }}
      />
    )
  }

  if (entry) return null

  return (
    <main className="panel-login">
      <div className="panel-shell">
        <div className="panel-side">
          <PanelAuthCard
            context={loginContext}
            allowSubmit={loginAllowed}
            onAccepted={(area, username, user) => {
              const session = enforceStoredPanelSession()
              if (!session) return
              setEntry({ area, username, user })
            }}
          />
        </div>
        <div className="panel-show">
          <PanelShowcase surface={surface} />
        </div>
      </div>
    </main>
  )
}
