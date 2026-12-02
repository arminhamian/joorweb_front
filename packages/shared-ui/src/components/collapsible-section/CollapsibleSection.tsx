import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type CollapsibleSectionClassNames = {
  trigger?: string
  body?: string
}

export interface CollapsibleSectionProps {
  title: ReactNode
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  className?: string
  classNames?: CollapsibleSectionClassNames
}

/** Proposed: a generic disclosure. Builder section management stays in Builder. */
export function CollapsibleSection({ title, open, onOpenChange, children, className, classNames }: CollapsibleSectionProps) {
  return (
    <section className={cx("jw-collapsible-section", className)} data-open={open ? "true" : "false"}>
      <button className={classNames?.trigger} type="button" aria-expanded={open} onClick={() => onOpenChange(!open)}>
        {title}
      </button>
      {open ? <div className={classNames?.body}>{children}</div> : null}
    </section>
  )
}
