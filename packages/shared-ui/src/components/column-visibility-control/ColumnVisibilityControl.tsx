import { cx } from "../class-names.ts"

export interface ColumnVisibilityItem {
  id: string
  label: string
  visible: boolean
}

export interface ColumnVisibilityControlProps {
  label: string
  columns: readonly ColumnVisibilityItem[]
  onChange: (columns: ColumnVisibilityItem[]) => void
  className?: string
}

/** Chooses which columns are shown. The caller owns column priority. */
export function ColumnVisibilityControl({ label, columns, onChange, className }: ColumnVisibilityControlProps) {
  return (
    <div className={cx("jw-column-visibility", className)} role="group" aria-label={label}>
      {columns.map((column) => (
        <label key={column.id} data-visible={column.visible ? "true" : "false"}>
          <input
            type="checkbox"
            checked={column.visible}
            onChange={(event) =>
              onChange(columns.map((item) => (item.id === column.id ? { ...item, visible: event.target.checked } : item)))
            }
          />
          {column.label}
        </label>
      ))}
    </div>
  )
}
