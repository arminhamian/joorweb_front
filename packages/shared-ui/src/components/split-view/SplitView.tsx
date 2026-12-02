import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type SplitViewClassNames = {
  primary?: string
  secondary?: string
}

export interface SplitViewProps {
  primary: ReactNode
  secondary: ReactNode
  className?: string
  classNames?: SplitViewClassNames
}

/** Proposed: a shared two-slot region. It does not resize. */
export function SplitView({ primary, secondary, className, classNames }: SplitViewProps) {
  return (
    <div className={cx("jw-split-view", className)}>
      <div className={classNames?.primary}>{primary}</div>
      <div className={classNames?.secondary}>{secondary}</div>
    </div>
  )
}
