import { cx } from "../class-names.ts"

export interface KeyValuePair {
  label: string
  value: string
}

export interface KeyValueDisplayProps {
  label: string
  pairs: readonly KeyValuePair[]
  className?: string
}

/** Pairs the platform returned. The component does not compute them. */
export function KeyValueDisplay({ label, pairs, className }: KeyValueDisplayProps) {
  return (
    <dl className={cx("jw-key-value", className)} aria-label={label}>
      {pairs.map((pair) => (
        <div key={pair.label}>
          <dt>{pair.label}</dt>
          <dd>{pair.value}</dd>
        </div>
      ))}
    </dl>
  )
}
