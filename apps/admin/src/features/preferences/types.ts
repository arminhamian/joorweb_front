export const languages = ['fa', 'en'] as const
export const directions = ['rtl', 'ltr'] as const

export type Language = (typeof languages)[number]
export type Direction = (typeof directions)[number]

export const defaultLanguage: Language = 'fa'
export const defaultDirection: Direction = 'rtl'

export function isLanguage(value: string): value is Language {
  return value === 'fa' || value === 'en'
}

export function isDirection(value: string): value is Direction {
  return value === 'rtl' || value === 'ltr'
}
