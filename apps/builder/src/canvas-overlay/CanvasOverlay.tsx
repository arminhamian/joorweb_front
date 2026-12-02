import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export interface CanvasOverlayProps {
  children: ReactNode
  className?: string
}

/** Builder-owned chrome over the editing surface. It is not the public renderer. */
export function CanvasOverlay({ children, className }: CanvasOverlayProps) {
  return <div className={cx("jw-canvas-overlay", className)}>{children}</div>
}
