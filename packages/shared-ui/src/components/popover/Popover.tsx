import { useId, useState, type ReactNode } from "react"
import { cx } from "../class-names.ts"

export type PopoverClassNames = {
  trigger?: string
  panel?: string
}

export interface PopoverProps {
  /** Trigger content. A string is also the panel name. */
  label: ReactNode
  /** Panel name when label is not a string. It does not replace a string label. */
  accessibleName?: string
  children: ReactNode
  className?: string
  classNames?: PopoverClassNames
}

/** Proposed: Escape and a pointer outside close it. It does not trap focus. */
export function Popover({ label, accessibleName, children, className, classNames }: PopoverProps) {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const panelName = typeof label === "string" ? label : accessibleName
  return (
    <div
      className={cx("jw-popover", className)}
      data-open={open ? "true" : "false"}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        setOpen(false)
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        setOpen(false)
      }}
    >
      <button
        className={classNames?.trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
      </button>
      {open ? (
        <div className={classNames?.panel} id={panelId} role="region" aria-label={panelName}>
          {children}
        </div>
      ) : null}
    </div>
  )
}
