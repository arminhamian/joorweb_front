import "./Button.css"
import type { MouseEvent, ReactNode } from "react"
import type { ButtonIntent, ButtonWeight } from "../action-weight.ts"

export interface ButtonProps {
  weight: ButtonWeight
  intent?: ButtonIntent
  children: ReactNode
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  loading?: boolean
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Description from Tooltip or another text. It is not a second name and not a link. */
  "aria-describedby"?: string
}

export function Button({
  weight,
  intent,
  children,
  type = "button",
  disabled = false,
  loading = false,
  onClick,
  "aria-describedby": describedBy,
}: ButtonProps) {
  function onActivate(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      className="jw-button"
      type={type}
      data-weight={weight}
      data-intent={intent}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      onClick={onActivate}
    >
      {children}
    </button>
  )
}
