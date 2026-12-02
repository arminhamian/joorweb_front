import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react"

export type FormFieldClassNames = {
  label?: string
  helper?: string
  validation?: string
}

type FormFieldFlags =
  | { required?: boolean; optional?: never }
  | { optional?: boolean; required?: never }

export type FormFieldProps = FormFieldFlags & {
  label: ReactNode
  control: ReactElement
  helperText?: ReactNode
  validationMessage?: ReactNode
  /** Attaches page CSS to the field. It does not change behavior. */
  className?: string
  /** Attaches page CSS to inner parts. It does not change behavior. */
  classNames?: FormFieldClassNames
}

function nodeHasContent(node: ReactNode): boolean {
  return node !== undefined && node !== null && node !== false && node !== ""
}

export function mergeDescribedBy(
  existing: string | undefined,
  nextIds: readonly (string | undefined)[],
): string | undefined {
  const parts = [existing, ...nextIds].flatMap((value) =>
    value === undefined || value.length === 0 ? [] : value.split(/\s+/),
  )
  const unique = [...new Set(parts.filter((id) => id.length > 0))]
  return unique.length === 0 ? undefined : unique.join(" ")
}

function withId(node: ReactNode, id: string, className: string | undefined): ReactNode {
  if (isValidElement(node)) {
    const element = node as ReactElement<{ id?: string; className?: string }>
    const joined = [element.props.className, className].filter((name) => name !== undefined && name.length > 0).join(" ")
    return cloneElement(element, { id, className: joined.length > 0 ? joined : undefined })
  }
  return (
    <span id={id} className={className}>
      {node}
    </span>
  )
}

export function FormField(props: FormFieldProps) {
  const generatedId = useId()
  const helperDomId = useId()
  const validationDomId = useId()
  const requiredOn = props.required === true
  const optionalOn = requiredOn ? false : props.optional === true
  const controlProps = props.control.props as { id?: string; "aria-describedby"?: string }
  const controlId = controlProps.id && controlProps.id.length > 0 ? controlProps.id : generatedId
  const helperId = nodeHasContent(props.helperText) ? helperDomId : undefined
  const validationId = nodeHasContent(props.validationMessage) ? validationDomId : undefined
  const describedBy = mergeDescribedBy(controlProps["aria-describedby"], [helperId, validationId])
  const control = cloneElement(props.control as ReactElement<{ id?: string; "aria-describedby"?: string }>, {
    id: controlId,
    "aria-describedby": describedBy,
  })

  return (
    <div
      className={props.className}
      data-required={requiredOn ? "true" : undefined}
      data-optional={optionalOn ? "true" : undefined}
    >
      <label className={props.classNames?.label} htmlFor={controlId}>
        {props.label}
      </label>
      {control}
      {helperId ? (
        <span id={helperId} className={props.classNames?.helper}>
          {props.helperText}
        </span>
      ) : null}
      {validationId ? withId(props.validationMessage, validationId, props.classNames?.validation) : null}
    </div>
  )
}
