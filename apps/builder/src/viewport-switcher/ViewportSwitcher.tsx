import { cx } from "../class-names.ts"

export interface ViewportChoice {
  id: string
  label: string
}

export interface ViewportSwitcherProps {
  label: string
  choices: readonly ViewportChoice[]
  value: string
  onValueChange: (id: string) => void
  className?: string
}

/** Builder-owned preview choice. Proposed: the caller names the viewports. Widths stay out of this control. */
export function ViewportSwitcher({ label, choices, value, onValueChange, className }: ViewportSwitcherProps) {
  return (
    <div className={cx("jw-viewport-switcher", className)} role="radiogroup" aria-label={label}>
      {choices.map((choice) => (
        <button
          key={choice.id}
          type="button"
          role="radio"
          aria-checked={choice.id === value}
          data-selected={choice.id === value ? "true" : "false"}
          onClick={() => onValueChange(choice.id)}
        >
          {choice.label}
        </button>
      ))}
    </div>
  )
}
