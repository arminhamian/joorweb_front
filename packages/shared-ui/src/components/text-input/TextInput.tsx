import "./TextInput.css"
import { useId } from "react"
import { Label } from "../label/Label.tsx"

export interface TextInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  /** Single-line text. `tel` is a telephone keypad, not a phone-number rule. */
  type?: "text" | "tel"
  /** Connects this field to `Label` when the caller already has an id. */
  id?: string
  help?: string
  validationMessage?: string
  operationMessage?: string
  disabled?: boolean
  readOnly?: boolean
  loading?: boolean
  name?: string
}

export function TextInput({
  label,
  value,
  onChange,
  type = "text",
  id,
  help,
  validationMessage,
  operationMessage,
  disabled = false,
  readOnly = false,
  loading = false,
  name,
}: TextInputProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const helpId = useId()
  const validationId = useId()
  const operationId = useId()
  const describedBy = [
    help ? helpId : undefined,
    validationMessage ? validationId : undefined,
    operationMessage ? operationId : undefined,
  ].filter((id): id is string => id !== undefined)

  return (
    <div className="jw-text-input">
      <Label htmlFor={fieldId}>{label}</Label>
      <input
        id={fieldId}
        name={name}
        type={type}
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
