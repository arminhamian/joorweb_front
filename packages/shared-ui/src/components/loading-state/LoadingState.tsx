import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type LoadingStateClassNames = {
  label?: string
  body?: string
}

export interface LoadingStateProps {
  label: ReactNode
  children?: ReactNode
  className?: string
  classNames?: LoadingStateClassNames
}

/** Work is in progress. Proposed: Spinner and Skeleton stay optional caller content. */
export function LoadingState({ label, children, className, classNames }: LoadingStateProps) {
  return (
    <div className={cx("jw-loading-state", className)} role="status">
      <div className={classNames?.label}>{label}</div>
      {children ? <div className={classNames?.body}>{children}</div> : null}
    </div>
  )
}
