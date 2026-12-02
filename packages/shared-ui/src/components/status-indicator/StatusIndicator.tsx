import { cx } from "../class-names.ts"

export interface StatusIndicatorProps {
  label: string
  tone?: string
  className?: string
}

/** Text for a platform status. Proposed: tone is a page hook, not a color or a vocabulary. */
export function StatusIndicator({ label, tone, className }: StatusIndicatorProps) {
  return (
    <span className={cx("jw-status-indicator", className)} data-tone={tone}>
      {label}
    </span>
  )
}
