import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type ResponsiveMode = "compact" | "regular"

export interface ResponsiveContainerProps {
  mode: ResponsiveMode
  children: ReactNode
  className?: string
}

/** Proposed: the page chooses the mode. This wrapper does not read viewport pixels. */
export function ResponsiveContainer({ mode, children, className }: ResponsiveContainerProps) {
  return (
    <div className={cx("jw-responsive-container", className)} data-mode={mode}>
      {children}
    </div>
  )
}
