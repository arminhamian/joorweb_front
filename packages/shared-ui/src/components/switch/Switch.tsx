import { cx } from "../class-names.ts"

export interface SwitchProps {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  loading?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

export function Switch({
  label,
  checked,
  onCheckedChange,
  disabled = false,
  loading = false,
  className,
}: SwitchProps) {
  function onActivate() {
    if (disabled || loading) return
    onCheckedChange(!checked)
  }

  return (
    <button
      className={cx("jw-switch", className)}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      aria-busy={loading || undefined}
      data-checked={checked ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      onClick={onActivate}
    >
      {label}
    </button>
  )
}
