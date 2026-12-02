import { cx } from "../class-names.ts"

export interface AgentActivityProps {
  text: string
  className?: string
}

/** Current activity. It does not claim success. */
export function AgentActivity({ text, className }: AgentActivityProps) {
  return (
    <p className={cx("jw-agent-activity", className)} role="status" data-lifecycle="activity">
      {text}
    </p>
  )
}
