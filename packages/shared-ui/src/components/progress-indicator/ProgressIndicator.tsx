import { cx } from "../class-names.ts"

export interface ProgressIndicatorProps {
  label: string
  /** When set, the indicator is determinate. When omitted, it is indeterminate. */
  value?: number
  min?: number
  max?: number
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** Shows progress the caller already knows. Determinate value is not success. */
export function ProgressIndicator({ label, value, min = 0, max = 1, className }: ProgressIndicatorProps) {
  if (value === undefined) {
    return (
      <p className={cx("jw-progress-indicator", className)} role="status" data-determinate="false">
        {label}
      </p>
    )
  }
  return (
    <div
      className={cx("jw-progress-indicator", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuetext={label}
      data-determinate="true"
    >
      {label}
    </div>
  )
}
