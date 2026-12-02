import type { ReactNode } from "react"
import { cx } from "../class-names.ts"

export type FormSectionClassNames = {
  legend?: string
  step?: string
  body?: string
}

export interface FormSectionProps {
  legend: ReactNode
  step?: ReactNode
  children: ReactNode
  className?: string
  classNames?: FormSectionClassNames
}

/** Groups fields. Proposed: the step text is caller content. Stepper owns the step indicator. */
export function FormSection({ legend, step, children, className, classNames }: FormSectionProps) {
  return (
    <fieldset className={cx("jw-form-section", className)}>
      <legend className={classNames?.legend}>{legend}</legend>
      {step ? (
        <p className={classNames?.step} data-step="true">
          {step}
        </p>
      ) : null}
      <div className={classNames?.body}>{children}</div>
    </fieldset>
  )
}
