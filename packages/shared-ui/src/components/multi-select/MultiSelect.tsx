import { cx } from "../class-names.ts"
import { stepIndex } from "../keyboard.ts"
import { Checkbox } from "../checkbox/Checkbox.tsx"

export interface MultiSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type MultiSelectClassNames = {
  option?: string
  label?: string
}

export interface MultiSelectProps {
  label: string
  options: readonly MultiSelectOption[]
  value: readonly string[]
  onChange: (value: string[]) => void
  className?: string
  classNames?: MultiSelectClassNames
}

/** Proposed: a checkbox list, not a combobox. */
export function MultiSelect({ label, options, value, onChange, className, classNames }: MultiSelectProps) {
  function toggle(option: string) {
    const next = value.includes(option) ? value.filter((item) => item !== option) : [...value, option]
    onChange(next)
  }
  return (
    <div className={cx("jw-multi-select", className)} role="group" aria-label={label}>
      {options.map((option, index) => {
        const selected = value.includes(option.value)
        return (
          <label
            key={option.value}
            className={classNames?.option}
            data-selected={selected ? "true" : "false"}
            onKeyDown={(event) => {
              const next = stepIndex(options.length, index, event.key)
              if (next === undefined) return
              event.preventDefault()
              const target = event.currentTarget.parentElement?.querySelectorAll("label")[next]
              target?.querySelector("input")?.focus()
            }}
          >
            <Checkbox
              checked={selected}
              disabled={option.disabled}
              aria-label={option.label}
              onCheckedChange={() => toggle(option.value)}
            />
            <span className={classNames?.label}>{option.label}</span>
          </label>
        )
      })}
    </div>
  )
}
