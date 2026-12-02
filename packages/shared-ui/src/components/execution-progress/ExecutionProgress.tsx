import { cx } from "../class-names.ts"
import { ProgressIndicator } from "../progress-indicator/ProgressIndicator.tsx"

export interface ExecutionProgressProps {
  label: string
  value?: number
  min?: number
  max?: number
  className?: string
}

/** Proposed: one execution's progress composes Progress Indicator. */
export function ExecutionProgress({ label, value, min, max, className }: ExecutionProgressProps) {
  return (
    <div className={cx("jw-execution-progress", className)} data-lifecycle="executing">
      <ProgressIndicator label={label} value={value} min={min} max={max} />
    </div>
  )
}
