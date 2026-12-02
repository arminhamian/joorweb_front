import { cx } from "../class-names.ts"

export interface TextareaProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  readOnly?: boolean
  loading?: boolean
  name?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** Multiline text. Label, helper, and validation belong to Form Field. */
export function Textarea({
  value,
  onChange,
  disabled = false,
  readOnly = false,
  loading = false,
  name,
  id,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  "aria-label": accessibleName,
}: TextareaProps) {
  return (
    <textarea
      className={cx("jw-textarea", className)}
      id={id}
      name={name}
      value={value}
      dir="auto"
      disabled={disabled}
      readOnly={readOnly}
      aria-label={accessibleName}
      aria-readonly={readOnly || undefined}
      aria-invalid={invalid}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      data-disabled={disabled ? "true" : undefined}
      data-readonly={readOnly ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      onChange={(event) => {
        if (loading || readOnly) return
        onChange(event.target.value)
      }}
    />
  )
}
