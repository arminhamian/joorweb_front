import { type ReactElement, type ReactNode } from "react"
import { cx } from "../class-names.ts"
import { Tooltip } from "../tooltip/Tooltip.tsx"

export interface NavigationMenuItem {
  /** A real destination. Absent or blank does not become a link. */
  href?: string
  /** Text title. It stays the accessible name. */
  label: string
  current?: boolean
  disabled?: boolean
  onClick?: () => void
  /** Nested entries. They stay visible. This item does not open or close them. */
  items?: readonly NavigationMenuItem[]
  /** Page CSS for this entry's control. It does not change behavior. */
  className?: string
  /** Optional graphic beside the title. The page supplies it and its look. */
  icon?: ReactNode
  /** Optional supplementary mark. The page supplies it and its look. */
  badge?: ReactNode
  /** Supplementary tip. It is not the accessible name and it does not create a destination. */
  tooltip?: string
}

export type NavigationMenuClassNames = {
  list?: string
  item?: string
  link?: string
  icon?: string
  label?: string
  badge?: string
  tooltip?: string
  tip?: string
}

export interface NavigationMenuProps {
  label: string
  items: readonly NavigationMenuItem[]
  open?: boolean
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the list, items, links, and entry parts. It does not change behavior. */
  classNames?: NavigationMenuClassNames
}

type DescribedElement = ReactElement<{ "aria-describedby"?: string }>

/** Renders the entries the caller supplies. It does not own routes or invent a destination. */
export function NavigationMenu({ label, items, open = false, className, classNames }: NavigationMenuProps) {
  return (
    <nav
      className={cx("jw-navigation-menu", className)}
      aria-label={label}
      data-open={open ? "true" : undefined}
    >
      <MenuList items={items} classNames={classNames} />
    </nav>
  )
}

function MenuList({
  items,
  classNames,
}: {
  items: readonly NavigationMenuItem[]
  classNames?: NavigationMenuClassNames
}) {
  return (
    <ul className={classNames?.list}>
      {items.map((item, index) => (
        <li
          key={`${item.href ?? ""}:${item.label}:${index}`}
          className={classNames?.item}
          data-current={item.current ? "true" : undefined}
          data-disabled={item.disabled ? "true" : undefined}
        >
          <MenuControl item={item} classNames={classNames} />
          {item.items !== undefined && item.items.length > 0 ? (
            <MenuList items={item.items} classNames={classNames} />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function MenuControl({
  item,
  classNames,
}: {
  item: NavigationMenuItem
  classNames?: NavigationMenuClassNames
}) {
  const href = destination(item.href)
  const content = <MenuContent item={item} classNames={classNames} />
  let control: DescribedElement
  if (item.disabled) {
    control = (
      <span className={item.className} aria-disabled="true">
        {content}
      </span>
    )
  } else if (href !== undefined) {
    control = (
      <a
        className={controlClass(classNames?.link, item.className)}
        href={href}
        aria-current={item.current ? "page" : undefined}
        onClick={item.onClick}
      >
        {content}
      </a>
    )
  } else if (item.onClick !== undefined) {
    control = (
      <button
        className={item.className}
        type="button"
        aria-current={item.current ? "page" : undefined}
        onClick={item.onClick}
      >
        {content}
      </button>
    )
  } else {
    control = <span className={item.className}>{content}</span>
  }
  const tip = item.tooltip?.trim()
  if (tip === undefined || tip.length === 0) return control
  return (
    <Tooltip text={tip} className={classNames?.tooltip} classNames={classNames?.tip === undefined ? undefined : { tip: classNames.tip }}>
      {control}
    </Tooltip>
  )
}

function MenuContent({
  item,
  classNames,
}: {
  item: NavigationMenuItem
  classNames?: NavigationMenuClassNames
}) {
  if (!hasNode(item.icon) && !hasNode(item.badge)) return item.label
  return (
    <>
      {hasNode(item.icon) ? (
        <span className={classNames?.icon} aria-hidden="true">
          {item.icon}
        </span>
      ) : null}
      <span className={classNames?.label}>{item.label}</span>
      {hasNode(item.badge) ? (
        <span className={classNames?.badge} aria-hidden="true">
          {item.badge}
        </span>
      ) : null}
    </>
  )
}

function hasNode(node: ReactNode): boolean {
  return node !== undefined && node !== null && node !== false && node !== ""
}

function destination(href: string | undefined): string | undefined {
  if (href === undefined) return undefined
  const value = href.trim()
  return value.length === 0 ? undefined : href
}

function controlClass(linkClass: string | undefined, itemClass: string | undefined): string | undefined {
  const parts = [linkClass, itemClass].filter((part) => part !== undefined && part.length > 0)
  return parts.length === 0 ? undefined : parts.join(" ")
}
