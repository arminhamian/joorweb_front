import { cx } from "../class-names.ts"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  value: string
  onChange: (value: string) => void
  options: readonly SelectOption[]
  disabled?: boolean
  loading?: boolean
  name?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** One option from a list the caller supplies. It has no text search and no label of its own. */
export function Select({
  value,
  onChange,
  options,
  disabled = false,
  loading = false,
  name,
  id,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  "aria-label": accessibleName,
}: SelectProps) {
  return (
    <select
      className={cx("jw-select", className)}
      id={id}
      name={name}
      value={value}
      disabled={disabled}
      aria-label={accessibleName}
      aria-invalid={invalid}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      data-disabled={disabled ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      onChange={(event) => {
        if (loading) return
        onChange(event.target.value)
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
