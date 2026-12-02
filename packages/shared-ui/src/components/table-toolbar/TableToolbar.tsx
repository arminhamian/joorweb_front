import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type TableToolbarClassNames = {
  actions?: string
  filters?: string
}

export interface TableToolbarProps {
  label: string
  actions?: ReactNode
  filters?: ReactNode
  className?: string
  classNames?: TableToolbarClassNames
}

/** Table actions and filters. It does not own the query. */
export function TableToolbar({ label, actions, filters, className, classNames }: TableToolbarProps) {
  return (
    <div className={cx("jw-table-toolbar", className)} role="toolbar" aria-label={label}>
      {filters ? <div className={classNames?.filters}>{filters}</div> : null}
      {actions ? <div className={classNames?.actions}>{actions}</div> : null}
    </div>
  )
}
