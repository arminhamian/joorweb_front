import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type ExecutionErrorClassNames = {
  reason?: string
  recovery?: string
}

export interface ExecutionErrorProps {
  children: ReactNode
  reason?: ReactNode
  recovery?: ReactNode
  className?: string
  classNames?: ExecutionErrorClassNames
}

/** A failure. It is not a completed result. */
export function ExecutionError({ children, reason, recovery, className, classNames }: ExecutionErrorProps) {
  return (
    <section className={cx("jw-execution-error", className)} role="alert" data-lifecycle="failed">
      <div>{children}</div>
      {reason ? <div className={classNames?.reason}>{reason}</div> : null}
      {recovery ? <div className={classNames?.recovery}>{recovery}</div> : null}
    </section>
  )
}
