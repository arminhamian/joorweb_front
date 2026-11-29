import "./Textarea.css"
import { useId } from "react"

export interface TextareaProps {
  label: string
  value: string
  onChange: (value: string) => void
  help?: string
  validationMessage?: string
  operationMessage?: string
  disabled?: boolean
  readOnly?: boolean
  loading?: boolean
  name?: string
}

export function Textarea({
  label,
  value,
  onChange,
  help,
  validationMessage,
  operationMessage,
  disabled = false,
  readOnly = false,
  loading = false,
  name,
}: TextareaProps) {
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
    <div className="jw-textarea">
      <label htmlFor={fieldId}>{label}</label>
      <textarea
        id={fieldId}
        name={name}
        value={value}
        dir="auto"
        disabled={disabled}
        readOnly={readOnly}
        aria-readonly={readOnly || undefined}
        aria-invalid={validationMessage ? true : undefined}
        aria-busy={loading || undefined}
        aria-describedby={describedBy.length > 0 ? describedBy.join(" ") : undefined}
        onChange={(event) => {
          if (loading || readOnly) return
          onChange(event.target.value)
        }}
      />
      {help ? <p id={helpId} data-message="help">{help}</p> : null}
      {validationMessage ? <p id={validationId} data-message="validation">{validationMessage}</p> : null}
      {operationMessage ? <p id={operationId} data-message="operation">{operationMessage}</p> : null}
    </div>
  )
}
