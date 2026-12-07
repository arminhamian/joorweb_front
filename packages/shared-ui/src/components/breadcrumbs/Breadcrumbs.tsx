import { cx } from "../class-names.ts"

export interface BreadcrumbItem {
  /** Omitted or blank items are text. The component does not invent an href. */
  href?: string
  label: string
  current?: boolean
}

export type BreadcrumbsClassNames = {
  list?: string
  item?: string
  link?: string
}

export interface BreadcrumbsProps {
  label: string
  items: readonly BreadcrumbItem[]
  className?: string
  classNames?: BreadcrumbsClassNames
}

/** Proposed: a shared location trail. The caller supplies the items. */
export function Breadcrumbs({ label, items, className, classNames }: BreadcrumbsProps) {
  return (
    <nav className={cx("jw-breadcrumbs", className)} aria-label={label}>
      <ol className={classNames?.list}>
        {items.map((item) => {
          const href = item.href?.trim() ?? ""
          const linked = href.length > 0 && !item.current
          return (
            <li key={`${href}:${item.label}`} className={classNames?.item} data-current={item.current ? "true" : undefined}>
              {item.current ? (
                <span className={classNames?.link} aria-current="page">
                  {item.label}
                </span>
              ) : linked ? (
                <a className={classNames?.link} href={href}>
                  {item.label}
                </a>
              ) : (
                <span className={classNames?.link}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
