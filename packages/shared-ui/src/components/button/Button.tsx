import type { ReactNode } from "react"
import type { ButtonIntent, ButtonWeight } from "../action-weight.ts"

export interface ButtonProps {
  weight: ButtonWeight
  intent?: ButtonIntent
  children: ReactNode
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  loading?: boolean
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
  className,
}: ButtonProps) {
  const classes = ["jw-button", className].filter((name) => name !== undefined && name.length > 0).join(" ")
  return (
    <button
      className={classes}
      type={type}
      data-weight={weight}
      data-intent={intent}
      data-loading={loading ? "true" : undefined}
      disabled={disabled}
      aria-busy={loading || undefined}
    >
      {children}
    </button>
  )
}
