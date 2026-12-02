import { cx } from "../class-names.ts"

export interface ActivityItem {
  id: string
  text: string
  time?: string
}

export interface ActivityFeedProps {
  label: string
  items: readonly ActivityItem[]
  className?: string
}

/** Proposed: records the caller supplies. The component does not invent a feed. */
export function ActivityFeed({ label, items, className }: ActivityFeedProps) {
  return (
    <ul className={cx("jw-activity-feed", className)} aria-label={label}>
      {items.map((item) => (
        <li key={item.id}>
          {item.text}
          {item.time ? <time dateTime={item.time}>{item.time}</time> : null}
        </li>
      ))}
    </ul>
  )
}
