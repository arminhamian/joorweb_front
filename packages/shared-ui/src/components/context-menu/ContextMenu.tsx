import type { ReactNode } from "react"
import { useState } from "react"
import { cx } from "../class-names.ts"
import type { MenuAction } from "../dropdown-menu/DropdownMenu.tsx"

export type ContextMenuClassNames = {
  menu?: string
  item?: string
}

export interface ContextMenuProps {
  label: string
  items: readonly MenuAction[]
  children: ReactNode
  className?: string
  classNames?: ContextMenuClassNames
}

/** Proposed: a menu on a target, separate from Dropdown Menu. The page places it. */
export function ContextMenu({ label, items, children, className, classNames }: ContextMenuProps) {
  const [open, setOpen] = useState(false)
  return (
    <div className={cx("jw-context-menu", className)} data-open={open ? "true" : "false"}>
      <div
        onContextMenu={(event) => {
          event.preventDefault()
          setOpen(true)
        }}
      >
        {children}
      </div>
      {open ? (
        <div className={classNames?.menu} role="menu" aria-label={label} onKeyDown={(event) => {
          if (event.key !== "Escape") return
          event.preventDefault()
          setOpen(false)
        }}>
          {items.map((item) => (
            <button
              key={item.id}
              className={classNames?.item}
              type="button"
              role="menuitem"
              disabled={item.disabled}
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
