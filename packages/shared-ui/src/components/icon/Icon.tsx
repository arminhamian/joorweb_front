import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface IconProps {
  name: string
  children?: ReactNode
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** OD-1 wrapper. The caller supplies the graphic. Lucide is not imported here. The name is not an accessible name. */
export function Icon({ name, children, className }: IconProps) {
  return (
    <span className={cx("jw-icon", className)} data-icon={name} aria-hidden="true">
      {children}
    </span>
  )
}
