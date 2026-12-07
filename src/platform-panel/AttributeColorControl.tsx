import { FormField } from '@joorweb/shared-ui'
import { previewAttributeColors } from './attributeColor.ts'

type AttributeColorFieldProps = {
  id: string
  value: string
  onChange: (value: string) => void
}

/** Shared UI has no color input. Form Field labels the native control. */
export function AttributeColorField({ id, value, onChange }: AttributeColorFieldProps) {
  return (
    <FormField
      label="رنگ"
      className="pp-color-field"
      classNames={{ label: 'pp-label' }}
      control={(
        <input
          id={id}
          className="pp-color"
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    />
  )
}

export function AttributeColorSwatch({ color }: { color: string }) {
  return <span className="pp-sw" style={{ background: color }} />
}

export function AttributeColorCode({ color }: { color: string }) {
  return <span className="pp-color-code" dir="ltr">{color}</span>
}

export function AttributeColorDots({ values }: { values: readonly { color?: string }[] }) {
  const colors = previewAttributeColors(values)
  if (colors.length === 0) return null
  return (
    <span className="pp-color-dots">
      {colors.map((color, index) => (
        <span key={`${color}:${index}`} style={{ background: color }} />
      ))}
    </span>
  )
}
