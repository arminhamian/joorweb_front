import { useContext } from 'react'
import { PreferencesContext, type Preferences } from './preferences-context.ts'

export function usePreferences(): Preferences {
  const preferences = useContext(PreferencesContext)
  if (preferences === null) {
    throw new Error('Preferences are only available inside PreferencesProvider')
  }
  return preferences
}
