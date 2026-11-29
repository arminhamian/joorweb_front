import "./IconButton.css"
import type { MouseEvent, ReactNode } from "react"
import type { ButtonIntent, ButtonWeight } from "../action-weight.ts"
import { Icon } from "../icon/Icon.tsx"
import { Spinner } from "../spinner/Spinner.tsx"

export interface IconButtonProps {
  weight: ButtonWeight
  intent?: ButtonIntent
  accessibleName: string
  icon: string
  children?: ReactNode
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  loading?: boolean
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Description from Tooltip or another text. It is not the accessible name. */
  "aria-describedby"?: string
}

export function IconButton({
  weight,
  intent,
  accessibleName,
  icon,
  children,
  type = "button",
  disabled = false,
  loading = false,
  onClick,
  "aria-describedby": describedBy,
}: IconButtonProps) {
  function onActivate(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      className="jw-icon-button"
      type={type}
      data-weight={weight}
      data-intent={intent}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      aria-label={accessibleName}
      onClick={onActivate}
    >
      {loading ? <Spinner accessibleName={accessibleName} /> : <Icon name={icon}>{children}</Icon>}
    </button>
  )
}
