import './PanelLogin.css'
import { useEffect } from 'react'
import { developmentLoginSetting } from '../../login/developmentLoginSetting'
import { resolveLoginContext } from '../../login/resolveLoginContext'
import { PanelAuthCard } from '../PanelAuthCard/PanelAuthCard'
import { PanelShowcase } from '../PanelShowcase/PanelShowcase'

export function PanelLogin() {
  const loginContext = resolveLoginContext(window.location, {
    development: import.meta.env.DEV ? developmentLoginSetting : undefined,
  })
  const loginAllowed = loginContext.status === 'success'

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'ورود | فروشگاه نمونه'
    document.body.classList.remove('loading')
    window.scrollTo(0, 0)
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main className="panel-login">
      <div className="panel-shell">
        <div className="panel-side">
          <PanelAuthCard context={loginContext} allowSubmit={loginAllowed} />
        </div>
        <div className="panel-show">
          <PanelShowcase />
        </div>
      </div>
    </main>
  )
}
