import { cx } from "../class-names.ts"

export interface SkeletonProps {
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

/** A loading placeholder. It does not invent the missing content and it is not success. */
export function Skeleton({ className }: SkeletonProps) {
  return <div className={cx("jw-skeleton", className)} aria-hidden="true" aria-busy="true" />
}
