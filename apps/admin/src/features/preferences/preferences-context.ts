import { createContext } from 'react'
import type { Direction, Language } from './types.ts'

export interface Preferences {
  language: Language
  direction: Direction
  setLanguage: (language: Language) => void
  setDirection: (direction: Direction) => void
}

export const PreferencesContext = createContext<Preferences | null>(null)
