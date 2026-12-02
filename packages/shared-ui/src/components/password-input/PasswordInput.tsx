import { useState } from "react"
import { IconButton } from "../icon-button/IconButton.tsx"
import type { TextFieldProps } from "../text-input/TextInput.tsx"
import { textFieldHooks, textFieldInputProps } from "../text-input/TextInput.tsx"

export type PasswordInputClassNames = {
  toggle?: string
}

export type PasswordInputProps = TextFieldProps & {
  /** Starts false. The secret stays hidden until the caller asks for the toggle. */
  visibilityToggle?: boolean
  /** Proposed names for the reveal control. The page may replace them. */
  showName?: string
  hideName?: string
  /** Attaches page CSS to the input. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the reveal control. It does not change behavior. */
  classNames?: PasswordInputClassNames
}

/** Proposed glyph names are `eye` and `eye-off`. They are replaceable names on the Icon abstraction. This package does not draw them and does not import an icon package. */
export function PasswordInput({
  visibilityToggle = false,
  showName = "Show password",
  hideName = "Hide password",
  className,
  classNames,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const shown = visibilityToggle && visible
  const input = (
    <input
      {...textFieldInputProps({
        ...props,
        className,
        type: shown ? "text" : "password",
      })}
      {...textFieldHooks(props)}
      data-visibility-toggle={visibilityToggle ? "true" : undefined}
      data-visibility={shown ? "visible" : "hidden"}
    />
  )
  if (!visibilityToggle) return input
  return (
    <span className="jw-password-input" data-visibility={shown ? "visible" : "hidden"}>
      {input}
      <IconButton
        className={classNames?.toggle}
        weight="tertiary"
        type="button"
        accessibleName={shown ? hideName : showName}
        icon={shown ? "eye-off" : "eye"}
        onClick={() => setVisible((current) => !current)}
      />
    </span>
  )
}
