import "./Badge.css"

export interface BadgeProps {
  children: string
}

/** Short text. It is not a control and it does not take focus. */
export function Badge({ children }: BadgeProps) {
  return <span className="jw-badge">{children}</span>
}
