import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface SelectionOutlineProps {
  selected: boolean
  children: ReactNode
  className?: string
}

/** Builder-owned selection marker. Proposed: the page paints the outline. */
export function SelectionOutline({ selected, children, className }: SelectionOutlineProps) {
  return (
    <div className={cx("jw-selection-outline", className)} data-selected={selected ? "true" : "false"}>
      {children}
    </div>
  )
}
