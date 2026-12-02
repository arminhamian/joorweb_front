import { cx } from "../class-names.ts"

export interface ExecutionEvent {
  id: string
  label: string
}

export interface ExecutionTimelineProps {
  label: string
  events: readonly ExecutionEvent[]
  className?: string
}

/** Events the platform returned, in order. */
export function ExecutionTimeline({ label, events, className }: ExecutionTimelineProps) {
  return (
    <ol className={cx("jw-execution-timeline", className)} aria-label={label}>
      {events.map((event) => (
        <li key={event.id}>{event.label}</li>
      ))}
    </ol>
  )
}
