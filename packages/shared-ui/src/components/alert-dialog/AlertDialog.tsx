import { useEffect, useId, useRef, type ReactNode } from "react"
import { cx } from "../class-names.ts"

export type AlertDialogClassNames = {
  title?: string
  body?: string
  confirm?: string
  dismiss?: string
}

export interface AlertDialogProps {
  open: boolean
  title: ReactNode
  children: ReactNode
  confirmLabel: string
  dismissLabel: string
  onConfirm: () => void
  onDismiss: () => void
  className?: string
  classNames?: AlertDialogClassNames
}

/** Proposed: initial focus is dismiss. Escape dismisses and does not confirm. */
export function AlertDialog({
  open,
  title,
  children,
  confirmLabel,
  dismissLabel,
  onConfirm,
  onDismiss,
  className,
  classNames,
}: AlertDialogProps) {
  const titleId = useId()
  const dismissRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    dismissRef.current?.focus()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])
  if (!open) return null
  return (
    <div
      className={cx("jw-alert-dialog", className)}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={titleId}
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
      <button className={classNames?.confirm} type="button" onClick={onConfirm}>
        {confirmLabel}
      </button>
      <button ref={dismissRef} className={classNames?.dismiss} type="button" onClick={onDismiss}>
        {dismissLabel}
      </button>
    </div>
  )
}
