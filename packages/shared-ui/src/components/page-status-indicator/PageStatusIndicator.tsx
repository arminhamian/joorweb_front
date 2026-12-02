import { cx } from "../class-names.ts"

export type PagePublication = "draft" | "preview" | "published"

export interface PageStatusIndicatorProps {
  status: PagePublication
  label: string
  className?: string
}

/** Proposed owner: Shared UI. Website, Storefront, and Builder share this status text. The folder can move later without changing the props. Catalog scope stays Open. */
export function PageStatusIndicator({ status, label, className }: PageStatusIndicatorProps) {
  return (
    <p className={cx("jw-page-status", className)} data-status={status}>
      {label}
    </p>
  )
}
