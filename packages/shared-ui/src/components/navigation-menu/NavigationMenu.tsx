import { cx } from "../class-names.ts"

export interface NavigationMenuItem {
  href: string
  label: string
  current?: boolean
  disabled?: boolean
  onClick?: () => void
}

export type NavigationMenuClassNames = {
  list?: string
  item?: string
  link?: string
}

export interface NavigationMenuProps {
  label: string
  items: readonly NavigationMenuItem[]
  open?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the list, items, and links. It does not change behavior. */
  classNames?: NavigationMenuClassNames
}

/** Renders the links the caller supplies. It does not own routes. */
export function NavigationMenu({ label, items, open = false, className, classNames }: NavigationMenuProps) {
  return (
    <nav
      className={cx("jw-navigation-menu", className)}
      aria-label={label}
      data-open={open ? "true" : undefined}
    >
      <ul className={classNames?.list}>
        {items.map((item) => (
          <li
            key={`${item.href}:${item.label}`}
            className={classNames?.item}
            data-current={item.current ? "true" : undefined}
            data-disabled={item.disabled ? "true" : undefined}
          >
            {item.disabled ? (
              <span aria-disabled="true">{item.label}</span>
            ) : (
              <a
                className={classNames?.link}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                onClick={item.onClick}
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
