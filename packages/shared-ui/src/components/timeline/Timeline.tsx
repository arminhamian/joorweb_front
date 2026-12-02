import { cx } from "../class-names.ts"

export interface TimelineItem {
  id: string
  title: string
  time?: string
}

export interface TimelineProps {
  label: string
  items: readonly TimelineItem[]
  className?: string
}

/** Proposed: a generic ordered list. Agent history stays on Execution Timeline. */
export function Timeline({ label, items, className }: TimelineProps) {
  return (
    <ol className={cx("jw-timeline", className)} aria-label={label}>
      {items.map((item) => (
        <li key={item.id}>
          {item.title}
          {item.time ? <time dateTime={item.time}>{item.time}</time> : null}
        </li>
      ))}
    </ol>
  )
}
