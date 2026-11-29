import "./Spinner.css"

export interface SpinnerProps {
  accessibleName: string
}

/** Shows that work is in progress. It does not announce success. */
export function Spinner({ accessibleName }: SpinnerProps) {
  return <span className="jw-spinner" role="status" aria-label={accessibleName} />
}
