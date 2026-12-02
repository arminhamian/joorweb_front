import { cloneElement, useId, type ReactElement, type ReactNode } from "react"
import { cx } from "../class-names.ts"

export type TooltipClassNames = {
  tip?: string
}

export interface TooltipProps {
  text: string
  children: ReactElement<{
    "aria-describedby"?: string
    "aria-label"?: string
    children?: ReactNode
  }>
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the tip. It does not change behavior. */
  classNames?: TooltipClassNames
}

/** Supplementary text. It stays in the document and is not the control's accessible name. */
export function Tooltip({ text, children, className, classNames }: TooltipProps) {
  const tipId = useId()
  const describedBy = [children.props["aria-describedby"], tipId]
    .filter((id): id is string => id !== undefined)
    .join(" ")

  return (
    <span className={cx("jw-tooltip", className)}>
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span id={tipId} className={classNames?.tip} role="tooltip">
        {text}
      </span>
    </span>
  )
}
