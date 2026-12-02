import { cx } from "../class-names.ts"

export type StepState = "complete" | "current" | "upcoming"

export interface StepItem {
  id: string
  label: string
  state: StepState
}

export type StepperClassNames = {
  list?: string
  step?: string
}

export interface StepperProps {
  label: string
  steps: readonly StepItem[]
  className?: string
  classNames?: StepperClassNames
}

/** Proposed: complete, current, and upcoming are the three step states. */
export function Stepper({ label, steps, className, classNames }: StepperProps) {
  return (
    <ol className={cx("jw-stepper", className)} aria-label={label}>
      {steps.map((step) => (
        <li
          key={step.id}
          className={classNames?.step}
          data-state={step.state}
          aria-current={step.state === "current" ? "step" : undefined}
        >
          {step.label}
        </li>
      ))}
    </ol>
  )
}
