import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type PageHeaderClassNames = {
  title?: string
  actions?: string
}

export interface PageHeaderProps {
  title: ReactNode
  /** Proposed: a page title is level 1 unless the caller passes another level. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  actions?: ReactNode
  className?: string
  classNames?: PageHeaderClassNames
}

const headings = { 1: "h1", 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const

/** The title of a page. Section Header is the title of a section. */
export function PageHeader({ title, level = 1, actions, className, classNames }: PageHeaderProps) {
  const Heading = headings[level]
  return (
    <header className={cx("jw-page-header", className)}>
      <Heading className={classNames?.title}>{title}</Heading>
      {actions ? <div className={classNames?.actions}>{actions}</div> : null}
    </header>
  )
}
