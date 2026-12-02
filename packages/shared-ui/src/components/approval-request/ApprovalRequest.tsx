import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type ApprovalRequestClassNames = {
  approve?: string
  dismiss?: string
}

export interface ApprovalRequestProps {
  summary: ReactNode
  approveLabel: string
  dismissLabel: string
  onApprove: () => void
  onDismiss: () => void
  className?: string
  classNames?: ApprovalRequestClassNames
}

/** Proposed: an inline request. The caller may place it in a Dialog. Dismiss is not approval. */
export function ApprovalRequest({
  summary,
  approveLabel,
  dismissLabel,
  onApprove,
  onDismiss,
  className,
  classNames,
}: ApprovalRequestProps) {
  return (
    <section className={cx("jw-approval-request", className)} data-lifecycle="pending">
      <div>{summary}</div>
      <button className={classNames?.approve} type="button" onClick={onApprove}>
        {approveLabel}
      </button>
      <button className={classNames?.dismiss} type="button" onClick={onDismiss}>
        {dismissLabel}
      </button>
    </section>
  )
}
