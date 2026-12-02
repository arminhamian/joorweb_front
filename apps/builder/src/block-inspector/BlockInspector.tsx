import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface BlockInspectorProps {
  label: string
  children: ReactNode
  className?: string
}

/** Builder-owned property editing. It does not own Page Schema. */
export function BlockInspector({ label, children, className }: BlockInspectorProps) {
  return (
    <section className={cx("jw-block-inspector", className)} aria-label={label}>
      {children}
    </section>
  )
}
