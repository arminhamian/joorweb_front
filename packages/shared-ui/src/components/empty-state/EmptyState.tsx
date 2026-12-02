import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type EmptyStateClassNames = {
  title?: string
  body?: string
  action?: string
}

export interface EmptyStateProps {
  title: ReactNode
  children?: ReactNode
  action?: ReactNode
  className?: string
  classNames?: EmptyStateClassNames
}

/** There is nothing to show. The caller supplies the next step when one exists. */
export function EmptyState({ title, children, action, className, classNames }: EmptyStateProps) {
  return (
    <div className={cx("jw-empty-state", className)}>
      <h2 className={classNames?.title}>{title}</h2>
      {children ? <div className={classNames?.body}>{children}</div> : null}
      {action ? <div className={classNames?.action}>{action}</div> : null}
    </div>
  )
}
