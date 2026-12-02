import type { AriaRole, ReactNode } from "react"

export type ValidationMessageState = "error" | "success"

export type ValidationMessageProps = {
  state: ValidationMessageState
  message?: ReactNode
  immediate?: boolean
  role?: AriaRole
  id?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

export function validationRole(props: ValidationMessageProps): AriaRole | undefined {
  if (props.message === undefined || props.message === null || props.message === "") {
    return undefined
  }
  if (props.role !== undefined) return props.role
  if (props.state === "error" && props.immediate !== false) return "alert"
  return "status"
}

export function ValidationMessage(props: ValidationMessageProps) {
  const role = validationRole(props)
  if (role === undefined) return null
  return (
    <span id={props.id} className={props.className} role={role} data-state={props.state}>
      {props.message}
    </span>
  )
}
