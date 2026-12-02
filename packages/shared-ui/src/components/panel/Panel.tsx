import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface PanelProps {
  label: string
  children: ReactNode
  className?: string
}

/** A named region. It is not an application shell. */
export function Panel({ label, children, className }: PanelProps) {
  return (
    <section className={cx("jw-panel", className)} aria-label={label}>
      {children}
    </section>
  )
}
