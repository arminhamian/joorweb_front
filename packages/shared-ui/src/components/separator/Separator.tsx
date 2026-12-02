import { cx } from "../class-names.ts"

export interface SeparatorProps {
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** A static division. */
export function Separator({ className }: SeparatorProps) {
  return <hr className={cx("jw-separator", className)} />
}
