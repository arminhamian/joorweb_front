import { cx } from "../class-names.ts"

export interface AgentStatusProps {
  name: string
  status: string
  className?: string
}

/** Identity and one lifecycle status, both supplied by the caller. */
export function AgentStatus({ name, status, className }: AgentStatusProps) {
  return (
    <p className={cx("jw-agent-status", className)} role="status">
      <span>{name}</span>
      <span data-status={status}>{status}</span>
    </p>
  )
}
