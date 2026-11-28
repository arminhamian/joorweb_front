import { useEffect, useState, type ReactNode } from 'react'
import { shellCopy } from '../../shared/copy.ts'
import { PreferencesContext } from './preferences-context.ts'
import {
  defaultDirection,
  defaultLanguage,
  type Direction,
  type Language,
} from './types.ts'

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(defaultLanguage)
  const [direction, setDirection] = useState<Direction>(defaultDirection)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = shellCopy[language].title
  }, [language])

  useEffect(() => {
    document.documentElement.dir = direction
  }, [direction])

  return (
    <PreferencesContext.Provider value={{ language, direction, setLanguage, setDirection }}>
      {children}
    </PreferencesContext.Provider>
  )
}
