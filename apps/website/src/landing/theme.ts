export const THEME_STORAGE_KEY = 'jw-theme'

export type SiteTheme = 'dark' | 'light'

/** Before paint. Sets the website root only. Does not start animation. */
export const themeBoot =
  "var d=document.documentElement,t=null;try{t=localStorage.getItem('jw-theme')}catch(e){}d.dataset.theme=t||'dark';"

export function applyTheme(theme: string): void {
  document.documentElement.dataset.theme = theme
}

export function currentTheme(): SiteTheme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function toggleTheme(): SiteTheme {
  const next: SiteTheme = currentTheme() === 'light' ? 'dark' : 'light'
  applyTheme(next)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next)
  } catch {
    /* keep the toggle working when storage is blocked */
  }
  return next
}
