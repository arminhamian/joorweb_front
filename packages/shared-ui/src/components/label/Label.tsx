import "./Label.css"

export interface LabelProps {
  htmlFor: string
  children: string
}

/** Names a control. It does not render that control. */
export function Label({ htmlFor, children }: LabelProps) {
  return (
    <label className="jw-label" htmlFor={htmlFor}>
      {children}
    </label>
  )
}
