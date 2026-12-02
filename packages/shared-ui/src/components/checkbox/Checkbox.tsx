import { cx } from "../class-names.ts"

export interface CheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  loading?: boolean
  name?: string
  value?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** The boolean control. Label, helper, and validation belong to Form Field. */
export function Checkbox({
  checked,
  onCheckedChange,
  disabled = false,
  loading = false,
  name,
  value,
  id,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  "aria-label": accessibleName,
}: CheckboxProps) {
  return (
    <input
      className={cx("jw-checkbox", className)}
      id={id}
      name={name}
      value={value}
      type="checkbox"
      checked={checked}
      disabled={disabled}
      aria-label={accessibleName}
      aria-invalid={invalid}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      data-checked={checked ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      onChange={(event) => {
        if (loading) return
        onCheckedChange(event.target.checked)
      }}
    />
  )
}
