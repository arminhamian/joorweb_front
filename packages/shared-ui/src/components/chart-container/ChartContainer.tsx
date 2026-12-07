import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface ChartPoint {
  x: string
  y: string
}

export interface ChartSeries {
  id: string
  label: string
  points: readonly ChartPoint[]
}

export type ChartContainerClassNames = {
  table?: string
  plot?: string
}

export interface ChartContainerProps {
  label: string
  series: readonly ChartSeries[]
  children?: ReactNode
  /** Replaces the Series, X, and Y table. Omitted keeps that table. */
  table?: ReactNode
  className?: string
  classNames?: ChartContainerClassNames
}

/** Proposed: the series is the contract. A renderer is caller content. The table is the accessible form. */
export function ChartContainer({ label, series, children, table, className, classNames }: ChartContainerProps) {
  return (
    <figure className={cx("jw-chart-container", className)}>
      <figcaption>{label}</figcaption>
      {children ? <div className={classNames?.plot}>{children}</div> : null}
      {table ?? (
        <table className={classNames?.table}>
          <thead>
            <tr>
              <th scope="col">Series</th>
              <th scope="col">X</th>
              <th scope="col">Y</th>
            </tr>
          </thead>
          <tbody>
            {series.flatMap((item) =>
              item.points.map((point) => (
                <tr key={`${item.id}:${point.x}:${point.y}`}>
                  <td>{item.label}</td>
                  <td>{point.x}</td>
                  <td>{point.y}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      )}
    </figure>
  )
}
