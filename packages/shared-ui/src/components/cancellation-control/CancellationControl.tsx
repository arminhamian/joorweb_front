import { cx } from "../class-names.ts"

export interface CancellationControlProps {
  label: string
  enabled: boolean
  onCancel: () => void
  className?: string
}

/** Proposed: the caller decides that this operation can be stopped. A request is not a confirmed stop. */
export function CancellationControl({ label, enabled, onCancel, className }: CancellationControlProps) {
  return (
    <button
      className={cx("jw-cancellation-control", className)}
      type="button"
      disabled={!enabled}
      data-enabled={enabled ? "true" : "false"}
      onClick={() => {
        if (!enabled) return
        onCancel()
      }}
    >
      {label}
    </button>
  )
}
