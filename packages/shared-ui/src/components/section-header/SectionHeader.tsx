import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type SectionHeaderClassNames = {
  title?: string
  actions?: string
}

export interface SectionHeaderProps {
  /** Heading content. The caller supplies any emphasis. This component adds no page class. */
  title: ReactNode
  level: 1 | 2 | 3 | 4 | 5 | 6
  actions?: ReactNode
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the title and the actions. It does not change behavior. */
  classNames?: SectionHeaderClassNames
}

const headings = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const

/** Shows a section title and the actions the caller supplies. It does not implement those actions. */
export function SectionHeader({ title, level, actions, className, classNames }: SectionHeaderProps) {
  const Heading = headings[level]

  return (
    <div className={cx("jw-section-header", className)}>
      <Heading className={classNames?.title}>{title}</Heading>
      {actions ? <div className={classNames?.actions}>{actions}</div> : null}
    </div>
  )
}
