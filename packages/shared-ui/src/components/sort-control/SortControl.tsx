import { cx } from "../class-names.ts"

export type SortDirection = "asc" | "desc"

export interface SortControlProps {
  label: string
  field: string
  direction: SortDirection
  onChange: (direction: SortDirection) => void
  className?: string
}

/** Proposed: direction is data and text. There is no indicator glyph. */
export function SortControl({ label, field, direction, onChange, className }: SortControlProps) {
  const next = direction === "asc" ? "desc" : "asc"
  return (
    <button
      className={cx("jw-sort-control", className)}
      type="button"
      aria-label={label}
      data-field={field}
      data-direction={direction}
      onClick={() => onChange(next)}
    >
      {field} {direction}
    </button>
  )
}
