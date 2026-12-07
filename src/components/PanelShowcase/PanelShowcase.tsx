import './PanelShowcase.css'
import robotUrl from '../../assets/login/desk-robot.gif'
import type { LoginSurface } from '../../panel-login/surfaceCopy'

type PanelShowcaseProps = {
  surface: LoginSurface
}

export function PanelShowcase({ surface }: PanelShowcaseProps) {
  return (
    <aside className="panel-showcase" aria-label={surface.showcaseTitle}>
      <div className="panel-showcase-copy">
        <p className="panel-pill">{surface.showcasePill}</p>
        <h2>{surface.showcaseTitle}</h2>
        <p className="panel-showcase-lead">{surface.showcaseLead}</p>
        <p className="panel-note">{surface.copyRight}</p>
      </div>
      <div className="panel-stage">
        <img
          className="panel-robot"
          src={robotUrl}
          alt={surface.robotAlt}
          width={640}
          height={360}
        />
      </div>
    </aside>
  )
}
