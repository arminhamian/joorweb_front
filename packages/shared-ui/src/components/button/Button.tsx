import type { KeyboardEvent, MouseEvent, ReactNode } from "react"
import type { ButtonIntent, ButtonWeight } from "../action-weight.ts"

export interface ButtonProps {
  weight: ButtonWeight
  intent?: ButtonIntent
  children: ReactNode
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  loading?: boolean
  /** Runs on activation. It does not cancel submit or reset unless the button is loading. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

export function Button({
  weight,
  intent,
  children,
  type = "button",
  disabled = false,
  loading = false,
  onClick,
  className,
}: ButtonProps) {
  const classes = ["jw-button", className].filter((name) => name !== undefined && name.length > 0).join(" ")
  function busy(event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>): boolean {
    if (!disabled && !loading) return false
    event.preventDefault()
    return true
  }
  return (
    <button
      className={classes}
      type={type}
      data-weight={weight}
      data-intent={intent}
      data-loading={loading ? "true" : undefined}
      disabled={disabled}
      aria-busy={loading || undefined}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return
        busy(event)
      }}
      onClick={(event) => {
        if (busy(event)) return
        onClick?.(event)
      }}
    >
      {children}
    </button>
  )
}
