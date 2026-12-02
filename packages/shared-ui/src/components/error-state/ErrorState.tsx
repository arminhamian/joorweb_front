import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type ErrorKind = "validation" | "authentication" | "permission" | "network" | "server"

export type ErrorStateClassNames = {
  message?: string
  recovery?: string
}

export interface ErrorStateProps {
  kind: ErrorKind
  children: ReactNode
  recovery?: ReactNode
  className?: string
  classNames?: ErrorStateClassNames
}

/** Proposed: the five catalog failure classes. The platform names the class. */
export function ErrorState({ kind, children, recovery, className, classNames }: ErrorStateProps) {
  return (
    <div className={cx("jw-error-state", className)} role="alert" data-kind={kind}>
      <div className={classNames?.message}>{children}</div>
      {recovery ? <div className={classNames?.recovery}>{recovery}</div> : null}
    </div>
  )
}
