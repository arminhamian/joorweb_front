import type { MouseEvent, ReactNode } from "react"
import type { ButtonIntent, ButtonWeight } from "../action-weight.ts"
import { cx } from "../class-names.ts"
import { Icon } from "../icon/Icon.tsx"
import { Spinner } from "../spinner/Spinner.tsx"
import { Tooltip } from "../tooltip/Tooltip.tsx"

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
  /** Native hover text. It is not the accessible name. */
  title?: string
  /** Supplementary text. Tooltip describes the button and does not replace accessibleName. */
  tooltip?: string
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
  title,
  tooltip,
  "aria-describedby": describedBy,
  className,
  classNames,
}: IconButtonProps) {
  function onActivate(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
  }

  const control = (
    <button
      className={cx("jw-icon-button", className)}
      type={type}
      title={title}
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
  if (tooltip === undefined || tooltip.length === 0) return control
  return <Tooltip text={tooltip}>{control}</Tooltip>
}
