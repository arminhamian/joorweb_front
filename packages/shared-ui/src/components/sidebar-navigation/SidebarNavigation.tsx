import type { ReactNode } from "react"
import { cx } from "../class-names.ts"
import { NavigationMenu, type NavigationMenuItem } from "../navigation-menu/NavigationMenu.tsx"

export type SidebarNavigationClassNames = {
  menu?: string
  extra?: string
}

export interface SidebarNavigationProps {
  label: string
  items: readonly NavigationMenuItem[]
  children?: ReactNode
  className?: string
  classNames?: SidebarNavigationClassNames
}

/** Proposed: a region around caller links. It does not own the Admin module list. */
export function SidebarNavigation({ label, items, children, className, classNames }: SidebarNavigationProps) {
  return (
    <div className={cx("jw-sidebar-navigation", className)}>
      <NavigationMenu className={classNames?.menu} label={label} items={items} />
      {children ? <div className={classNames?.extra}>{children}</div> : null}
    </div>
  )
}
