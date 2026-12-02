import { useId, useState, type KeyboardEvent } from "react"
import { cx } from "../class-names.ts"
import { stepIndex } from "../keyboard.ts"

export interface MenuAction {
  id: string
  label: string
  disabled?: boolean
  onSelect: () => void
}

export type DropdownMenuClassNames = {
  trigger?: string
  menu?: string
  item?: string
}

export interface DropdownMenuProps {
  label: string
  items: readonly MenuAction[]
  className?: string
  classNames?: DropdownMenuClassNames
}

/** Proposed: Escape closes and arrow keys move. The caller owns each action. */
export function DropdownMenu({ label, items, className, classNames }: DropdownMenuProps) {
  const menuId = useId()
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault()
      setOpen(false)
      return
    }
    const next = stepIndex(items.length, index, event.key)
    if (next === undefined) return
    event.preventDefault()
    setIndex(next)
  }

  return (
    <div className={cx("jw-dropdown-menu", className)} data-open={open ? "true" : "false"}>
      <button
        className={classNames?.trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
      </button>
      {open ? (
        <div className={classNames?.menu} id={menuId} role="menu" aria-label={label} onKeyDown={onMenuKey}>
          {items.map((item, itemIndex) => (
            <button
              key={item.id}
              className={classNames?.item}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              data-active={itemIndex === index ? "true" : undefined}
              onClick={() => {
                if (item.disabled) return
                item.onSelect()
                setOpen(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
