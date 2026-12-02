import { cx } from "../class-names.ts"
import "./Spinner.css"

export interface SpinnerProps {
  accessibleName: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** Shows that work is in progress. It does not announce success. The page paints the mark. */
export function Spinner({ accessibleName, className }: SpinnerProps) {
  return <span className={cx("jw-spinner", className)} role="status" aria-label={accessibleName} />
}
