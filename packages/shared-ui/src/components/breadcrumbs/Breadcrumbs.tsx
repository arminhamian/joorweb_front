import { cx } from "../class-names.ts"

export interface BreadcrumbItem {
  href: string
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
        {items.map((item) => (
          <li key={`${item.href}:${item.label}`} className={classNames?.item} data-current={item.current ? "true" : undefined}>
            {item.current ? (
              <span className={classNames?.link} aria-current="page">
                {item.label}
              </span>
            ) : (
              <a className={classNames?.link} href={item.href}>
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
