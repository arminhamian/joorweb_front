import "./Combobox.css"
import { useId } from "react"

export interface ComboboxOption {
  value: string
  label: string
}

export interface ComboboxProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly ComboboxOption[]
  help?: string
  validationMessage?: string
  operationMessage?: string
  disabled?: boolean
  loading?: boolean
  name?: string
}

/** Text plus the caller's list. The text input is the first interactive element. */
export function Combobox({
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
}: ComboboxProps) {
  const fieldId = useId()
  const listId = useId()
  const helpId = useId()
  const validationId = useId()
  const operationId = useId()
  const describedBy = [
    help ? helpId : undefined,
    validationMessage ? validationId : undefined,
    operationMessage ? operationId : undefined,
  ].filter((id): id is string => id !== undefined)
  const open = !disabled

  return (
    <div className="jw-combobox">
      <label htmlFor={fieldId}>{label}</label>
      <input
        id={fieldId}
        name={name}
        type="text"
        role="combobox"
        value={value}
        dir="auto"
        disabled={disabled}
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-invalid={validationMessage ? true : undefined}
        aria-busy={loading || undefined}
        aria-describedby={describedBy.length > 0 ? describedBy.join(" ") : undefined}
        onChange={(event) => {
          if (loading) return
          onChange(event.target.value)
        }}
      />
      <ul id={listId} role="listbox" hidden={!open}>
        {options.map((option) => {
          const selected = option.value === value
          return (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                aria-selected={selected}
                disabled={disabled || loading}
                onClick={() => {
                  if (loading || disabled) return
                  onChange(option.value)
                }}
              >
                {option.label}
              </button>
            </li>
          )
        })}
      </ul>
      {help ? <p id={helpId} data-message="help">{help}</p> : null}
      {validationMessage ? <p id={validationId} data-message="validation">{validationMessage}</p> : null}
      {operationMessage ? <p id={operationId} data-message="operation">{operationMessage}</p> : null}
    </div>
  )
}
