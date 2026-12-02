export function cx(base: string, className?: string): string {
  if (className === undefined || className.length === 0) return base
  return `${base} ${className}`
}
