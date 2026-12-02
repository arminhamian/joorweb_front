import { useState } from "react"
import { cx } from "../class-names.ts"
import { stepIndex } from "../keyboard.ts"

export interface DataGridProps {
  label: string
  columns: readonly string[]
  rows: readonly (readonly string[])[]
  className?: string
}

/** Proposed: a widget grid beside the table. Arrow keys move the active cell. */
export function DataGrid({ label, columns, rows, className }: DataGridProps) {
  const [active, setActive] = useState(0)
  const count = Math.max(rows.length * Math.max(columns.length, 1), 0)
  return (
    <div
      className={cx("jw-data-grid", className)}
      role="grid"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        const next = stepIndex(count, active, event.key)
        if (next === undefined) return
        event.preventDefault()
        setActive(next)
      }}
    >
      <div role="row">
        {columns.map((column) => (
          <span key={column} role="columnheader">
            {column}
          </span>
        ))}
      </div>
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} role="row">
          {row.map((cell, columnIndex) => {
            const index = rowIndex * columns.length + columnIndex
            return (
              <span key={`${rowIndex}-${columnIndex}`} role="gridcell" data-active={index === active ? "true" : undefined}>
                {cell}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}
