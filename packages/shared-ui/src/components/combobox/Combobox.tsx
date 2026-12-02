import { useId } from "react"
import { cx } from "../class-names.ts"

export interface ComboboxOption {
  value: string
  label: string
}

export type ComboboxClassNames = {
  control?: string
  list?: string
  option?: string
}

export interface ComboboxProps {
  value: string
  onChange: (value: string) => void
  options: readonly ComboboxOption[]
  disabled?: boolean
  loading?: boolean
  name?: string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  /** Attaches page CSS to the group. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the input, list, and options. It does not change behavior. */
  classNames?: ComboboxClassNames
}

/** Text plus the caller's list. Label, helper, and validation belong to Form Field. */
export function Combobox({
  value,
  onChange,
  options,
  disabled = false,
  loading = false,
  name,
  id,
  className,
  classNames,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  "aria-label": accessibleName,
}: ComboboxProps) {
  const fieldId = useId()
  const listId = useId()
  const controlId = id && id.length > 0 ? id : fieldId
  const open = !disabled

  return (
    <div
      className={cx("jw-combobox", className)}
      data-disabled={disabled ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      data-expanded={open ? "true" : "false"}
    >
      <input
        className={classNames?.control}
        id={controlId}
        name={name}
        type="text"
        role="combobox"
        value={value}
        dir="auto"
        disabled={disabled}
        aria-label={accessibleName}
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-invalid={invalid}
        aria-busy={loading || undefined}
        aria-describedby={describedBy}
        onChange={(event) => {
          if (loading) return
          onChange(event.target.value)
        }}
      />
      <ul id={listId} className={classNames?.list} role="listbox" hidden={!open}>
        {options.map((option) => {
          const selected = option.value === value
          return (
            <li key={option.value}>
              <button
                className={classNames?.option}
                type="button"
                role="option"
                aria-selected={selected}
                data-selected={selected ? "true" : "false"}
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
    </div>
  )
}
