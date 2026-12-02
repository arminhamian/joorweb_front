import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface CardProps {
  title?: ReactNode
  children: ReactNode
  className?: string
}

/** One subject. The page owns the surface. */
export function Card({ title, children, className }: CardProps) {
  return (
    <article className={cx("jw-card", className)}>
      {title ? <h2>{title}</h2> : null}
      {children}
    </article>
  )
}
