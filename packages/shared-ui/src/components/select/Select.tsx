import "./Select.css"
import { useId } from "react"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly SelectOption[]
  help?: string
  validationMessage?: string
  operationMessage?: string
  disabled?: boolean
  loading?: boolean
  name?: string
}

/** One option from a list the caller supplies. It has no text search. */
export function Select({
  label,
  value,
  onChange,
  options,
  help,
  validationMessage,
  operationMessage,
  disabled = false,
  loading = false,
  name,
}: SelectProps) {
  const fieldId = useId()
  const helpId = useId()
  const validationId = useId()
  const operationId = useId()
  const describedBy = [
    help ? helpId : undefined,
    validationMessage ? validationId : undefined,
    operationMessage ? operationId : undefined,
  ].filter((id): id is string => id !== undefined)

  return (
    <div className="jw-select">
      <label htmlFor={fieldId}>{label}</label>
      <select
        id={fieldId}
        name={name}
        value={value}
        disabled={disabled}
        aria-invalid={validationMessage ? true : undefined}
        aria-busy={loading || undefined}
        aria-describedby={describedBy.length > 0 ? describedBy.join(" ") : undefined}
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
      {help ? <p id={helpId} data-message="help">{help}</p> : null}
      {validationMessage ? <p id={validationId} data-message="validation">{validationMessage}</p> : null}
      {operationMessage ? <p id={operationId} data-message="operation">{operationMessage}</p> : null}
    </div>
  )
}
