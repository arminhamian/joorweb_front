/** Joins the stable class with a page class. Empty page classes are omitted. */
export function cx(base: string, className?: string): string {
  if (className === undefined || className.length === 0) return base
  return `${base} ${className}`
}
