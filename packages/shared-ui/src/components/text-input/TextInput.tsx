import type { ComponentProps, Ref } from "react"

export type InputSize = "md"
export type TextInputType = "text" | "email" | "tel" | "url" | "search"

type NativeInputProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type" | "children" | "ref"
>

export type TextFieldSharedProps = NativeInputProps & {
  size?: InputSize
  disabled?: boolean
  readOnly?: boolean
  error?: boolean
  success?: boolean
  onChange?: (value: string) => void
  ref?: Ref<HTMLInputElement>
  /** Attaches page CSS. It does not change behavior. */
  className?: string
}

export type ControlledTextFieldProps = TextFieldSharedProps & {
  value: string
  defaultValue?: never
}

export type UncontrolledTextFieldProps = TextFieldSharedProps & {
  defaultValue?: string
  value?: never
}

export type TextFieldProps = ControlledTextFieldProps | UncontrolledTextFieldProps

export type TextInputProps = TextFieldProps & {
  type?: TextInputType
}

type FieldRenderProps = TextFieldSharedProps & {
  type: string
  value?: string
  defaultValue?: string
}

export function textFieldInputProps(props: FieldRenderProps): ComponentProps<"input"> {
  const {
    size: _size,
    type,
    onChange,
    disabled,
    readOnly,
    error: _error,
    success: _success,
    className,
    ref,
    value,
    defaultValue,
    ...native
  } = props
  void _size
  void _error
  void _success
  const controlled = props.value !== undefined
  return {
    ...native,
    ref,
    className,
    type,
    disabled,
    readOnly,
    ...(controlled ? { value } : { defaultValue }),
    onChange: (event) => {
      onChange?.(event.target.value)
    },
  }
}

export function textFieldHooks(props: TextFieldSharedProps) {
  return {
    "data-size": props.size ?? "md",
    "data-error": props.error ? "true" : undefined,
    "data-success": props.success ? "true" : undefined,
  } as const
}

export function TextInput({ type = "text", ...props }: TextInputProps) {
  return <input {...textFieldInputProps({ ...props, type })} {...textFieldHooks(props)} />
}
