import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type BulkActionBarClassNames = {
  summary?: string
  actions?: string
  clear?: string
}

export interface BulkActionBarProps {
  count: number
  summary: ReactNode
  children?: ReactNode
  clearLabel: string
  onClear: () => void
  className?: string
  classNames?: BulkActionBarClassNames
}

/** Actions on a selection. The caller owns the actions and the count. */
export function BulkActionBar({ count, summary, children, clearLabel, onClear, className, classNames }: BulkActionBarProps) {
  return (
    <div className={cx("jw-bulk-action-bar", className)} role="toolbar" data-count={count}>
      <div className={classNames?.summary}>{summary}</div>
      <div className={classNames?.actions}>{children}</div>
      <button className={classNames?.clear} type="button" onClick={onClear}>
        {clearLabel}
      </button>
    </div>
  )
}
