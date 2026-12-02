import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface AgentProposalProps {
  summary: ReactNode
  className?: string
}

/** An operation that could run. Nothing has run. */
export function AgentProposal({ summary, className }: AgentProposalProps) {
  return (
    <section className={cx("jw-agent-proposal", className)} data-lifecycle="proposed">
      {summary}
    </section>
  )
}
