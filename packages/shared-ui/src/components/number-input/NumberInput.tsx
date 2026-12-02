import { cx } from "../class-names.ts"

export interface NumberInputProps {
  value: string
  onChange: (value: string) => void
  label: string
  format?: (value: string) => string
  parse?: (text: string) => string
  disabled?: boolean
  id?: string
  className?: string
}

/** A quantity as text so the caller can format it. Proposed: this is not Text Input type number. */
export function NumberInput({
  value,
  onChange,
  label,
  format = (next) => next,
  parse = (text) => text,
  disabled = false,
  id,
  className,
}: NumberInputProps) {
  return (
    <input
      className={cx("jw-number-input", className)}
      id={id}
      inputMode="decimal"
      value={format(value)}
      disabled={disabled}
      aria-label={label}
      data-disabled={disabled ? "true" : undefined}
      onChange={(event) => onChange(parse(event.target.value))}
    />
  )
}
