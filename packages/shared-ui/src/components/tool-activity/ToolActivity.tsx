import { cx } from "../class-names.ts"

export interface ToolActivityProps {
  name: string
  detail?: string
  className?: string
}

/** Proposed: the caller names the tool. This component has no tool catalog and no secret field. */
export function ToolActivity({ name, detail, className }: ToolActivityProps) {
  return (
    <p className={cx("jw-tool-activity", className)} data-tool={name}>
      <span>{name}</span>
      {detail ? <span>{detail}</span> : null}
    </p>
  )
}
