import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface ContentContainerProps {
  children: ReactNode
  className?: string
}

/** The primary content slot. Proposed: width and padding stay in page CSS. */
export function ContentContainer({ children, className }: ContentContainerProps) {
  return <div className={cx("jw-content-container", className)}>{children}</div>
}
