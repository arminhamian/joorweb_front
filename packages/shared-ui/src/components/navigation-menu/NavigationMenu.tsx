import "./NavigationMenu.css"

export interface NavigationMenuItem {
  href: string
  label: string
  current?: boolean
  disabled?: boolean
  onClick?: () => void
}

export interface NavigationMenuProps {
  label: string
  items: readonly NavigationMenuItem[]
  open?: boolean
}

/** Renders the links the caller supplies. It does not own routes. */
export function NavigationMenu({ label, items, open = false }: NavigationMenuProps) {
  return (
    <nav className="jw-navigation-menu" aria-label={label} data-open={open ? "true" : undefined}>
      <ul>
        {items.map((item) => (
          <li key={`${item.href}:${item.label}`}>
            {item.disabled ? (
              <span aria-disabled="true">{item.label}</span>
            ) : (
              <a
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
