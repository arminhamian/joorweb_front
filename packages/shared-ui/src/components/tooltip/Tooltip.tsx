import "./Tooltip.css"
import { cloneElement, useId, type ReactElement, type ReactNode } from "react"

export interface TooltipProps {
  text: string
  children: ReactElement<{
    "aria-describedby"?: string
    "aria-label"?: string
    children?: ReactNode
  }>
}

/** Supplementary text. It stays in the document and is not the control's accessible name. */
export function Tooltip({ text, children }: TooltipProps) {
  const tipId = useId()
  const describedBy = [children.props["aria-describedby"], tipId]
    .filter((id): id is string => id !== undefined)
    .join(" ")

  return (
    <span className="jw-tooltip">
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span id={tipId} role="tooltip">
        {text}
      </span>
    </span>
  )
}
