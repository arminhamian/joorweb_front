import './PanelPasswordForm.css'
import { useRef, useState, type FormEvent } from 'react'
import { Button, FormField, PasswordInput, Spinner, TextInput } from '@joorweb/shared-ui'
import type { LoginArea, LoginUser } from '../../api/authLogin'
import { panelCopy } from '../../panel-login/copy'
import { runLoginSubmit } from '../../panel-login/loginAttempt'
import type { LoginContextResult } from '../../login/resolveLoginContext'

const loginErrorId = 'panel-login-error'

type PanelPasswordFormProps = {
  context: LoginContextResult
  allowSubmit: boolean
  timeoutMs?: number
  userLead?: string
  onAccepted: (area: LoginArea, username: string, user: LoginUser) => void
}

export function PanelPasswordForm({
  context,
  allowSubmit,
  timeoutMs,
  userLead = panelCopy.userLead,
  onAccepted,
}: PanelPasswordFormProps) {
  const gate = useRef(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [usernameInvalid, setUsernameInvalid] = useState(false)
  const [passwordInvalid, setPasswordInvalid] = useState(false)
  const [busy, setBusy] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = await runLoginSubmit({
      gate,
      allowSubmit,
      username,
      password,
      context,
      options: timeoutMs === undefined ? undefined : { timeoutMs },
      onLoading: setBusy,
    })
    if (result.kind === 'blocked') return
    if (result.kind === 'fields') {
      setNotice('')
      setUsernameInvalid(result.usernameInvalid)
      setPasswordInvalid(result.passwordInvalid)
      setError(result.message)
      return
    }
    setUsernameInvalid(false)
    setPasswordInvalid(false)
    if (result.outcome.ok) {
      setError('')
      setNotice('')
      onAccepted(result.outcome.area, username, result.outcome.user)
      return
    }
    setNotice('')
    setError(result.outcome.message)
  }

  return (
    <form className="panel-password" noValidate onSubmit={onSubmit}>
      <h1>{panelCopy.userTitle}</h1>
      <p className="panel-lead">{userLead}</p>
      <FormField
        classNames={{ label: 'panel-label' }}
        label={panelCopy.userLabel}
        control={
          <TextInput
            className="panel-input"
            id="panel-user"
            autoComplete="username"
            autoCapitalize="none"
            placeholder={panelCopy.userPlaceholder}
            value={username}
            onChange={setUsername}
            aria-invalid={usernameInvalid ? true : undefined}
            aria-describedby={usernameInvalid ? loginErrorId : undefined}
          />
        }
      />
      <FormField
        classNames={{ label: 'panel-label' }}
        label={panelCopy.passwordLabel}
        control={
          <PasswordInput
            className="panel-input"
            id="panel-pass"
            autoComplete="current-password"
            visibilityToggle
            showName={panelCopy.showPassword}
            hideName={panelCopy.hidePassword}
            classNames={{ toggle: 'panel-pass-toggle' }}
            value={password}
            onChange={setPassword}
            aria-invalid={passwordInvalid ? true : undefined}
            aria-describedby={passwordInvalid ? loginErrorId : undefined}
          />
        }
      />
      {error ? (
        <span id={loginErrorId} className="panel-error" role="alert">
          {error}
        </span>
      ) : null}
      {notice ? (
        <span className="panel-status" role="status">
          {notice}
        </span>
      ) : null}
      <Button className="panel-submit" weight="primary" type="submit" loading={busy}>
        {busy ? <Spinner className="panel-submit-spinner" accessibleName={panelCopy.signingIn} /> : null}
        <span className="panel-submit-label">{panelCopy.signIn}</span>
      </Button>
    </form>
  )
}
