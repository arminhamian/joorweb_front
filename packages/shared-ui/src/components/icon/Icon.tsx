import "./Icon.css"
import type { ReactNode } from "react"

export interface IconProps {
  name: string
  children?: ReactNode
}

/** OD-1 wrapper. The caller supplies the graphic. Lucide is not imported here. The name is not an accessible name. */
export function Icon({ name, children }: IconProps) {
  return (
    <span className="jw-icon" data-icon={name} aria-hidden="true">
      {children}
    </span>
  )
}
