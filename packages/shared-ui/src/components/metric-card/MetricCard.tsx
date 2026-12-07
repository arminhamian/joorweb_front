import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type MetricCardClassNames = {
  icon?: string
  label?: string
  value?: string
}

export interface MetricCardProps {
  label: string
  value: string
  /** Hidden from the name. The label stays the heading. */
  icon?: ReactNode
  className?: string
  classNames?: MetricCardClassNames
}

/** A confirmed value. The caller supplies the number. Placeholder text is not a result. */
export function MetricCard({ label, value, icon, className, classNames }: MetricCardProps) {
  return (
    <section className={cx("jw-metric-card", className)}>
      {icon ? <span className={classNames?.icon} aria-hidden="true">{icon}</span> : null}
      <h2 className={classNames?.label}>{label}</h2>
      <p className={classNames?.value}>{value}</p>
    </section>
  )
}
