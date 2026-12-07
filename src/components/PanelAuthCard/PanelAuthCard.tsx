import './PanelAuthCard.css'
import type { LoginArea, LoginUser } from '../../api/authLogin'
import { panelCopy } from '../../panel-login/copy'
import { datePill } from '../../panel-login/datePill'
import { loginSurface } from '../../panel-login/surfaceCopy'
import type { LoginContextResult } from '../../login/resolveLoginContext'
import { PanelPasswordForm } from '../PanelPasswordForm/PanelPasswordForm'

type PanelAuthCardProps = {
  context: LoginContextResult
  allowSubmit: boolean
  onAccepted: (area: LoginArea, username: string, user: LoginUser) => void
}

export function PanelAuthCard({ context, allowSubmit, onAccepted }: PanelAuthCardProps) {
  const surface = loginSurface(context.hostname)
  return (
    <section className="panel-auth" aria-labelledby="panel-auth-title">
      <div className="panel-brand">
        <div className="panel-lockup">
          <span className="panel-mark" aria-hidden="true">{surface.mark}</span>
          <span className="panel-brand-text">
            <strong id="panel-auth-title">{surface.brand}</strong>
            <small>{surface.brandLead}</small>
          </span>
        </div>
        <span className="panel-date">{datePill()}</span>
      </div>
      <div className="panel-auth-body">
        <PanelPasswordForm
          context={context}
          allowSubmit={allowSubmit}
          userLead={surface.userLead}
          onAccepted={onAccepted}
        />
      </div>
      <div className="panel-foot">
        <span>
          {panelCopy.supportLabel}{' '}
          <a className="tabular-nums" dir="ltr" href={surface.supportTel}>{surface.supportPhone}</a>
        </span>
      </div>
    </section>
  )
}
