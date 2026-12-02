import { useEffect, useId, useRef, type ReactNode } from "react"
import { cx } from "../class-names.ts"

export type DialogClassNames = {
  title?: string
  body?: string
}

export interface DialogProps {
  open: boolean
  title: ReactNode
  children: ReactNode
  onDismiss: () => void
  className?: string
  classNames?: DialogClassNames
}

/** Proposed: Escape dismisses. Focus moves in and returns. Dismiss is not confirmation. */
export function Dialog({ open, title, children, onDismiss, className, classNames }: DialogProps) {
  const titleId = useId()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    ref.current?.focus()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])
  if (!open) return null
  return (
    <div
      ref={ref}
      className={cx("jw-dialog", className)}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      data-open="true"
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
