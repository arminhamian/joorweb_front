import "./Radio.css"
import { useId } from "react"

export interface RadioProps {
  label: string
  name: string
  value: string
  checked: boolean
  onCheckedChange: (value: string) => void
  disabled?: boolean
  loading?: boolean
}

/** One option. The caller composes the group by sharing `name`. */
export function Radio({
  label,
  name,
  value,
  checked,
  onCheckedChange,
  disabled = false,
  loading = false,
}: RadioProps) {
  const fieldId = useId()

  return (
    <div className="jw-radio">
      <input
        id={fieldId}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        aria-busy={loading || undefined}
        onChange={() => {
          if (loading) return
          onCheckedChange(value)
        }}
      />
      <label htmlFor={fieldId}>{label}</label>
    </div>
  )
}
