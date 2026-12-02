import { cx } from "../class-names.ts"

export type StatisticClassNames = {
  label?: string
  value?: string
  delta?: string
}

export interface StatisticProps {
  label: string
  value: string
  delta?: string
  className?: string
  classNames?: StatisticClassNames
}

/** Proposed: distinct from Metric Card because it can show a caller-supplied change. */
export function Statistic({ label, value, delta, className, classNames }: StatisticProps) {
  return (
    <p className={cx("jw-statistic", className)}>
      <span className={classNames?.label}>{label}</span>
      <span className={classNames?.value}>{value}</span>
      {delta ? <span className={classNames?.delta}>{delta}</span> : null}
    </p>
  )
}
