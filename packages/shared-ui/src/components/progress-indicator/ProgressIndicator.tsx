import "./ProgressIndicator.css"

export interface ProgressIndicatorProps {
  label: string
}

/** Shows progress the caller already knows. It has no percentage and it is not success. */
export function ProgressIndicator({ label }: ProgressIndicatorProps) {
  return (
    <p className="jw-progress-indicator" role="status">
      {label}
    </p>
  )
}
