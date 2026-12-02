import { type ApiAuthRequirement } from './auth.ts'
import {
  executeApi,
  type ApiJsonRequest,
  type ApiMethod,
  type ApiTextRequest,
  type ExecuteApiOptions,
} from './execute.ts'
import { type ApiResult } from './errors.ts'

type MethodBase = {
  name: string
  path: string
  method?: ApiMethod
  auth: ApiAuthRequirement
  successStatuses: readonly number[]
}

export type ApiJsonMethodDefinition<TInput, TOutput> = MethodBase & {
  expectJson: true
  parse: (body: unknown) => TOutput
  readApplicationSuccess?: (body: unknown) => boolean
  validate?: (input: TInput) => void
}

export type ApiTextMethodDefinition<TInput> = MethodBase & {
  expectJson: false
  parse?: never
  readApplicationSuccess?: never
  validate?: (input: TInput) => void
}

export type ApiMethodDefinition<TInput, TOutput> =
  | ApiJsonMethodDefinition<TInput, TOutput>
  | ApiTextMethodDefinition<TInput>

export function defineApiMethod<TInput, TOutput>(
  definition: ApiJsonMethodDefinition<TInput, TOutput>,
): (input: TInput, options?: ExecuteApiOptions) => Promise<ApiResult<TOutput>>
export function defineApiMethod<TInput>(
  definition: ApiTextMethodDefinition<TInput>,
): (input: TInput, options?: ExecuteApiOptions) => Promise<ApiResult<string>>
export function defineApiMethod<TInput, TOutput>(
  definition: ApiJsonMethodDefinition<TInput, TOutput> | ApiTextMethodDefinition<TInput>,
): (input: TInput, options?: ExecuteApiOptions) => Promise<ApiResult<TOutput | string>> {
  const method = definition.method ?? 'POST'
  return (input, options) => {
    if (definition.expectJson) {
      const request: ApiJsonRequest<TInput, TOutput> = { ...definition, method, input }
      return executeApi(request, options)
    }
    const request: ApiTextRequest<TInput> = { ...definition, method, input }
    return executeApi(request, options)
  }
}
