import { cx } from "../class-names.ts"

export interface NavigatorItem {
  id: string
  label: string
  depth: number
}

export interface BlockNavigatorProps {
  label: string
  items: readonly NavigatorItem[]
  value: string
  onValueChange: (id: string) => void
  className?: string
}

/** Builder-owned selection list. Depth is data for the page, not a pixel indent. */
export function BlockNavigator({ label, items, value, onValueChange, className }: BlockNavigatorProps) {
  return (
    <ul className={cx("jw-block-navigator", className)} aria-label={label}>
      {items.map((item) => (
        <li key={item.id} data-depth={item.depth} data-selected={item.id === value ? "true" : "false"}>
          <button type="button" aria-current={item.id === value ? "true" : undefined} onClick={() => onValueChange(item.id)}>
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  )
}
