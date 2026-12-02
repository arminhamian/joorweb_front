import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface EditorToolbarProps {
  label: string
  children: ReactNode
  className?: string
}

/** Builder-owned editing actions. The caller supplies the buttons. */
export function EditorToolbar({ label, children, className }: EditorToolbarProps) {
  return (
    <div className={cx("jw-editor-toolbar", className)} role="toolbar" aria-label={label}>
      {children}
    </div>
  )
}
