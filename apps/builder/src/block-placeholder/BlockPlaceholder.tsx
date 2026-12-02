import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface BlockPlaceholderProps {
  label: string
  children?: ReactNode
  className?: string
}

/** Builder-owned empty spot for a block. The page owns its size. */
export function BlockPlaceholder({ label, children, className }: BlockPlaceholderProps) {
  return (
    <div className={cx("jw-block-placeholder", className)} role="status" data-empty="true">
      {children ?? label}
    </div>
  )
}
