import { panelCopy } from './copy.ts'
import { submitPanelLogin, type LoginOutcome, type LoginSubmitOptions } from './login.ts'
import type { LoginContextResult } from '../login/resolveLoginContext.ts'

export type SubmitGate = { current: boolean }

export function claimLoginSubmit(gate: SubmitGate, allowSubmit: boolean): boolean {
  if (!allowSubmit || gate.current) return false
  gate.current = true
  return true
}

export function releaseLoginSubmit(gate: SubmitGate): void {
  gate.current = false
}

export type FieldProblems = {
  usernameInvalid: boolean
  passwordInvalid: boolean
  message: string
}

export function fieldProblems(username: string, password: string): FieldProblems | null {
  const usernameInvalid = username.trim().length === 0
  const passwordInvalid = password.length === 0
  if (!usernameInvalid && !passwordInvalid) return null
  if (usernameInvalid && !passwordInvalid) {
    return { usernameInvalid, passwordInvalid, message: panelCopy.userMissing }
  }
  if (!usernameInvalid && passwordInvalid) {
    return { usernameInvalid, passwordInvalid, message: panelCopy.passwordMissing }
  }
  return { usernameInvalid, passwordInvalid, message: panelCopy.passwordError }
}

export type LoginAttempt =
  | { kind: 'blocked' }
  | { kind: 'fields'; usernameInvalid: boolean; passwordInvalid: boolean; message: string }
  | { kind: 'done'; outcome: LoginOutcome }

export async function runLoginSubmit(input: {
  gate: SubmitGate
  allowSubmit: boolean
  username: string
  password: string
  context: LoginContextResult
  options?: LoginSubmitOptions
  onLoading?: (loading: boolean) => void
}): Promise<LoginAttempt> {
  if (!claimLoginSubmit(input.gate, input.allowSubmit)) return { kind: 'blocked' }
  const problems = fieldProblems(input.username, input.password)
  if (problems) {
    releaseLoginSubmit(input.gate)
    input.onLoading?.(false)
    return { kind: 'fields', ...problems }
  }
  input.onLoading?.(true)
  try {
    const outcome = await submitPanelLogin(input.username, input.password, input.context, input.options)
    return { kind: 'done', outcome }
  } finally {
    releaseLoginSubmit(input.gate)
    input.onLoading?.(false)
  }
}
