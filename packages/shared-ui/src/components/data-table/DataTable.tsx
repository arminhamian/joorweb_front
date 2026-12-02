import type { ReactNode } from "react"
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
  className?: string
}

/** Rows the caller owns. Proposed: no table library. */
export function DataTable<Row extends { id: string }>({ label, columns, rows, className }: DataTableProps<Row>) {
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
        {rows.map((row) => (
          <tr key={row.id}>
            {columns.map((column) => (
              <td key={column.id}>{column.cell(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
