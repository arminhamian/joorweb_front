import { cx } from "../class-names.ts"

export interface DragHandleProps {
  label: string
  onDragStart: () => void
  className?: string
}

/** Builder-owned drag affordance. Proposed glyph name is `grip`, drawn by the page. */
export function DragHandle({ label, onDragStart, className }: DragHandleProps) {
  return (
    <button
      className={cx("jw-drag-handle", className)}
      type="button"
      aria-label={label}
      data-icon="grip"
      draggable
      onDragStart={() => onDragStart()}
    >
      {label}
    </button>
  )
}
