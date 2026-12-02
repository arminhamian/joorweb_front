import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type InputGroupClassNames = {
  legend?: string
  body?: string
}

export interface InputGroupProps {
  legend?: ReactNode
  children: ReactNode
  disabled?: boolean
  className?: string
  classNames?: InputGroupClassNames
}

/** Related controls as one entry. The caller supplies the controls. Proposed. */
export function InputGroup({ legend, children, disabled = false, className, classNames }: InputGroupProps) {
  return (
    <fieldset className={cx("jw-input-group", className)} disabled={disabled} data-disabled={disabled ? "true" : undefined}>
      {legend ? <legend className={classNames?.legend}>{legend}</legend> : null}
      <div className={classNames?.body}>{children}</div>
    </fieldset>
  )
}
