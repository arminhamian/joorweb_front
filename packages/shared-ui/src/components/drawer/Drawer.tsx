import { useId, type ReactNode } from "react"
import { cx } from "../class-names.ts"

export type DrawerClassNames = {
  title?: string
  body?: string
}

export interface DrawerProps {
  open: boolean
  title: ReactNode
  children: ReactNode
  onDismiss: () => void
  className?: string
  classNames?: DrawerClassNames
}

/** Proposed: a non-modal edge panel, separate from Dialog. Escape closes it. */
export function Drawer({ open, title, children, onDismiss, className, classNames }: DrawerProps) {
  const titleId = useId()
  if (!open) return null
  return (
    <div
      className={cx("jw-drawer", className)}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      data-open="true"
      data-edge="inline-start"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        onDismiss()
      }}
    >
      <h2 id={titleId} className={classNames?.title}>
        {title}
      </h2>
      <div className={classNames?.body}>{children}</div>
    </div>
  )
}
