import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type AlertClassNames = {
  body?: string
  action?: string
}

export interface AlertProps {
  children: ReactNode
  immediate?: boolean
  action?: ReactNode
  className?: string
  classNames?: AlertClassNames
}

/** Proposed: a page message. Immediate uses alert. Otherwise it is a status. */
export function Alert({ children, immediate = false, action, className, classNames }: AlertProps) {
  return (
    <div className={cx("jw-alert", className)} role={immediate ? "alert" : "status"} data-immediate={immediate ? "true" : "false"}>
      <div className={classNames?.body}>{children}</div>
      {action ? <div className={classNames?.action}>{action}</div> : null}
    </div>
  )
}
