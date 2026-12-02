import { useState } from "react"
import { cx } from "../class-names.ts"

export interface HumanHandoffProps {
  label: string
  submitLabel: string
  onRequest: (reason: string) => void
  className?: string
}

/** Proposed: a request interface. It does not run a transfer backend. Dismiss is not this request. */
export function HumanHandoff({ label, submitLabel, onRequest, className }: HumanHandoffProps) {
  const [reason, setReason] = useState("")
  return (
    <form
      className={cx("jw-human-handoff", className)}
      data-lifecycle="handoff"
      onSubmit={(event) => {
        event.preventDefault()
        onRequest(reason)
      }}
    >
      <label>
        {label}
        <textarea value={reason} onChange={(event) => setReason(event.target.value)} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  )
}
