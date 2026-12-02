import { cx } from "../class-names.ts"

export type MetricCardClassNames = {
  label?: string
  value?: string
}

export interface MetricCardProps {
  label: string
  value: string
  className?: string
  classNames?: MetricCardClassNames
}

/** A confirmed value. The caller supplies the number. Placeholder text is not a result. */
export function MetricCard({ label, value, className, classNames }: MetricCardProps) {
  return (
    <section className={cx("jw-metric-card", className)}>
      <h2 className={classNames?.label}>{label}</h2>
      <p className={classNames?.value}>{value}</p>
    </section>
  )
}
