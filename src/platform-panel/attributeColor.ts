/** Value rules for an attribute color. Presentation stays in the panel view. */

export const attributeColorDefault = "#4f46e5"

/** The source rejects a blank name and does not check the color string. */
export function attributeValueName(raw: string): string | null {
  const name = raw.trim()
  return name.length === 0 ? null : name
}

/** Only a color attribute stores the selected color. Other types store none. */
export function storedAttributeColor(type: string, selected: string): string | undefined {
  if (type !== "color") return undefined
  return selected
}

export function nextAttributeValueId(ids: readonly number[]): number {
  return Math.max(0, ...ids) + 1
}

/** The source shows the first four value colors. A missing color is not given a substitute. */
export function previewAttributeColors(values: readonly { color?: string }[]): string[] {
  const colors: string[] = []
  for (const value of values.slice(0, 4)) {
    if (typeof value.color === "string" && value.color.length > 0) colors.push(value.color)
  }
  return colors
}
