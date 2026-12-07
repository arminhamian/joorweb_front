import { cx } from "../class-names.ts"

export type PaginationClassNames = {
  list?: string
  page?: string
}

export interface PaginationProps {
  label: string
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  /** Page label. Omitted labels stay decimal digits. */
  formatPage?: (page: number) => string
  className?: string
  classNames?: PaginationClassNames
}

/** Moves through pages the caller owns. Proposed: page size stays outside this control. */
export function Pagination({ label, page, pageCount, onPageChange, formatPage = (number) => String(number), className, classNames }: PaginationProps) {
  const pages = Array.from({ length: Math.max(pageCount, 0) }, (_, index) => index + 1)
  return (
    <nav className={cx("jw-pagination", className)} aria-label={label}>
      <ol className={classNames?.list}>
        {pages.map((number) => {
          const current = number === page
          return (
            <li key={number}>
              <button
                className={classNames?.page}
                type="button"
                aria-current={current ? "page" : undefined}
                data-current={current ? "true" : undefined}
                onClick={() => onPageChange(number)}
              >
                {formatPage(number)}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
