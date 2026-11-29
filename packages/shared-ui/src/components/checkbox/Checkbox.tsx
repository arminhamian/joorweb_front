import "./Checkbox.css"
import { useId } from "react"

export interface CheckboxProps {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  help?: string
  validationMessage?: string
  operationMessage?: string
  disabled?: boolean
  loading?: boolean
  name?: string
  value?: string
}

export function Checkbox({
  label,
  checked,
  onCheckedChange,
  help,
  validationMessage,
  operationMessage,
  disabled = false,
  loading = false,
  name,
  value,
}: CheckboxProps) {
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
    <div className="jw-checkbox">
      <input
        id={fieldId}
        name={name}
        value={value}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-invalid={validationMessage ? true : undefined}
        aria-busy={loading || undefined}
        aria-describedby={describedBy.length > 0 ? describedBy.join(" ") : undefined}
        onChange={(event) => {
          if (loading) return
          onCheckedChange(event.target.checked)
        }}
      />
      <label htmlFor={fieldId}>{label}</label>
      {help ? <p id={helpId} data-message="help">{help}</p> : null}
      {validationMessage ? <p id={validationId} data-message="validation">{validationMessage}</p> : null}
      {operationMessage ? <p id={operationId} data-message="operation">{operationMessage}</p> : null}
    </div>
  )
}
