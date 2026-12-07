import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type ToastClassNames = {
  body?: string
  dismiss?: string
}

export interface ToastProps {
  children: ReactNode
  /** With onDismiss, shows the dismiss control. Omit both to leave dismissal to the page. */
  dismissLabel?: string
  onDismiss?: () => void
  className?: string
  classNames?: ToastClassNames
}

/** Proposed: reachable and dismissible. Duration and placement stay on the page. */
export function Toast({ children, dismissLabel, onDismiss, className, classNames }: ToastProps) {
  const dismiss = dismissLabel !== undefined && dismissLabel.length > 0 && onDismiss !== undefined
  return (
    <div className={cx("jw-toast", className)} role="status">
      <div className={classNames?.body}>{children}</div>
      {dismiss ? (
        <button className={classNames?.dismiss} type="button" onClick={onDismiss}>
          {dismissLabel}
        </button>
      ) : null}
    </div>
  )
}
