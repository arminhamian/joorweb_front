import "./Switch.css"

export interface SwitchProps {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  loading?: boolean
}

export function Switch({
  label,
  checked,
  onCheckedChange,
  disabled = false,
  loading = false,
}: SwitchProps) {
  function onActivate() {
    if (disabled || loading) return
    onCheckedChange(!checked)
  }

  return (
    <button
      className="jw-switch"
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      aria-busy={loading || undefined}
      onClick={onActivate}
    >
      {label}
    </button>
  )
}
