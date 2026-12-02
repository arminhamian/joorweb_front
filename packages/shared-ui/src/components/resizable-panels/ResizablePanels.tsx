import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type ResizablePanelsClassNames = {
  primary?: string
  secondary?: string
  separator?: string
}

export interface ResizablePanelsProps {
  primary: ReactNode
  secondary: ReactNode
  /** A share from 0 to 1 for the primary pane. The page turns it into a length. */
  ratio: number
  onRatioChange: (ratio: number) => void
  label: string
  className?: string
  classNames?: ResizablePanelsClassNames
}

function clamp(ratio: number): number {
  if (ratio < 0.1) return 0.1
  if (ratio > 0.9) return 0.9
  return ratio
}

/** Proposed: the ratio is the size contract. There is no pixel width. */
export function ResizablePanels({
  primary,
  secondary,
  ratio,
  onRatioChange,
  label,
  className,
  classNames,
}: ResizablePanelsProps) {
  return (
    <div className={cx("jw-resizable-panels", className)} data-ratio={ratio}>
      <div className={classNames?.primary}>{primary}</div>
      <button
        className={classNames?.separator}
        type="button"
        aria-label={label}
        aria-valuemin={10}
        aria-valuemax={90}
        aria-valuenow={Math.round(ratio * 100)}
        role="separator"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") onRatioChange(clamp(ratio + 0.1))
          if (event.key === "ArrowLeft") onRatioChange(clamp(ratio - 0.1))
        }}
      />
      <div className={classNames?.secondary}>{secondary}</div>
    </div>
  )
}
