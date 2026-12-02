/** Locale-neutral month length. Month is 1 through 12. */
export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

export function isoDate(year: number, month: number, day: number): string {
  const monthText = String(month).padStart(2, "0")
  const dayText = String(day).padStart(2, "0")
  return `${year}-${monthText}-${dayText}`
}

export function defaultFormat(iso: string): string {
  return iso
}

export function defaultParse(text: string): string | null {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : null
}
