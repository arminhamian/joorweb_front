import { cx } from "../class-names.ts"

export interface LabelProps {
  htmlFor: string
  children: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** Names a control. It does not render that control. */
export function Label({ htmlFor, children, className }: LabelProps) {
  return (
    <label className={cx("jw-label", className)} htmlFor={htmlFor}>
      {children}
    </label>
  )
}
