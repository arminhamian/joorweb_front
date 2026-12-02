import { cx } from "../class-names.ts"

export interface BadgeProps {
  children: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** Short text. It is not a control and it does not take focus. */
export function Badge({ children, className }: BadgeProps) {
  return <span className={cx("jw-badge", className)}>{children}</span>
}
