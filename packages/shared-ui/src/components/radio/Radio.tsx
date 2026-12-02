import { cx } from "../class-names.ts"

export interface RadioProps {
  name: string
  value: string
  checked: boolean
  onCheckedChange: (value: string) => void
  disabled?: boolean
  loading?: boolean
  id?: string
  "aria-describedby"?: string
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** One option. The caller shares `name` for the group. The label belongs to Form Field. */
export function Radio({
  name,
  value,
  checked,
  onCheckedChange,
  disabled = false,
  loading = false,
  id,
  className,
  "aria-describedby": describedBy,
  "aria-label": accessibleName,
}: RadioProps) {
  return (
    <input
      className={cx("jw-radio", className)}
      id={id}
      type="radio"
      name={name}
      value={value}
      checked={checked}
      disabled={disabled}
      aria-label={accessibleName}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      data-checked={checked ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      onChange={() => {
        if (loading) return
        onCheckedChange(value)
      }}
    />
  )
}
