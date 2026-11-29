import "./SectionHeader.css"
import type { ReactNode } from "react"

export interface SectionHeaderProps {
  /** Heading content. The caller supplies any emphasis. This component adds no page class. */
  title: ReactNode
  level: 1 | 2 | 3 | 4 | 5 | 6
  actions?: ReactNode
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
export function SectionHeader({ title, level, actions }: SectionHeaderProps) {
  const Heading = headings[level]

  return (
    <div className="jw-section-header">
      <Heading>{title}</Heading>
      {actions ? <div>{actions}</div> : null}
    </div>
  )
}
