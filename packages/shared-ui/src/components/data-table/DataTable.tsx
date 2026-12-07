import type { KeyboardEvent, MouseEvent, ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface DataColumn<Row> {
  id: string
  header: ReactNode
  cell: (row: Row) => ReactNode
}

export interface DataTableProps<Row extends { id: string }> {
  label: string
  columns: readonly DataColumn<Row>[]
  rows: readonly Row[]
  /** Activates a row. Omitted rows stay non-interactive. */
  onRowClick?: (row: Row) => void
  /** When false, that row stays out of the tab order. Defaults to interactive when onRowClick is set. */
  rowInteractive?: (row: Row) => boolean
  className?: string
}

function controlClick(event: MouseEvent<HTMLTableRowElement>): boolean {
  const target = event.target
  if (!(target instanceof Element)) return false
  const control = target.closest("a, button, input, select, textarea")
  return control !== null && control !== event.currentTarget
}

function interactiveRows(row: HTMLTableRowElement): HTMLTableRowElement[] {
  const siblings = row.parentElement?.children
  if (!siblings) return []
  return [...siblings].filter((node): node is HTMLTableRowElement => node.tagName === "TR" && node.getAttribute("data-interactive") === "true")
}

/** Rows the caller owns. Proposed: no table library. */
export function DataTable<Row extends { id: string }>({ label, columns, rows, onRowClick, rowInteractive, className }: DataTableProps<Row>) {
  return (
    <table className={cx("jw-data-table", className)}>
      <caption>{label}</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.id} scope="col">
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const interactive = onRowClick !== undefined && (rowInteractive?.(row) ?? true)
          function onKeyDown(event: KeyboardEvent<HTMLTableRowElement>) {
            if (!interactive || event.target !== event.currentTarget) return
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              onRowClick?.(row)
              return
            }
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
            const items = interactiveRows(event.currentTarget)
            const index = items.indexOf(event.currentTarget)
            const next = event.key === "ArrowDown" ? items[index + 1] : items[index - 1]
            if (!next) return
            event.preventDefault()
            next.focus()
          }
          return (
            <tr
              key={row.id}
              tabIndex={interactive ? 0 : undefined}
              data-interactive={onRowClick === undefined ? undefined : interactive ? "true" : "false"}
              onClick={interactive ? (event) => {
                if (controlClick(event)) return
                onRowClick?.(row)
              } : undefined}
              onKeyDown={interactive ? onKeyDown : undefined}
            >
              {columns.map((column) => (
                <td key={column.id}>{column.cell(row)}</td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
