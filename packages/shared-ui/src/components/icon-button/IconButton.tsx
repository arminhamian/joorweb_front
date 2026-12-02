import type { MouseEvent, ReactNode } from "react"
import type { ButtonIntent, ButtonWeight } from "../action-weight.ts"
import { cx } from "../class-names.ts"
import { Icon } from "../icon/Icon.tsx"
import { Spinner } from "../spinner/Spinner.tsx"

export type IconButtonClassNames = {
  icon?: string
  spinner?: string
}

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
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the icon or the spinner. It does not change behavior. */
  classNames?: IconButtonClassNames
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
  className,
  classNames,
}: IconButtonProps) {
  function onActivate(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
  }

  return (
    <button
      className={cx("jw-icon-button", className)}
      type={type}
      data-weight={weight}
      data-intent={intent}
      data-loading={loading ? "true" : undefined}
      data-icon={loading ? undefined : icon}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      aria-label={accessibleName}
      onClick={onActivate}
    >
      {loading ? (
        <Spinner accessibleName={accessibleName} className={classNames?.spinner} />
      ) : (
        <Icon name={icon} className={classNames?.icon}>
          {children}
        </Icon>
      )}
    </button>
  )
}
