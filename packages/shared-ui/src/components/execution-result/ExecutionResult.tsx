import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface ExecutionResultProps {
  children: ReactNode
  className?: string
}

/** A confirmed outcome. The caller supplies it after the platform confirms success. */
export function ExecutionResult({ children, className }: ExecutionResultProps) {
  return (
    <section className={cx("jw-execution-result", className)} data-lifecycle="completed">
      {children}
    </section>
  )
}
