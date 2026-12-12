import type { ApiResult } from './errors.ts'
import { unexpectedApiStructure } from './errors.ts'
import type { ExecuteApiOptions } from './execute.ts'
import { defineApiMethod } from './method.ts'
import '../panel-login/storedSession.ts'

export type AttributesGetInput = { after_id: string | null; limit: number }
export type AttributeDefinition = {
  id: string
  title: string
  persian_name: string
  definition_meaning: string | null
  schema_id: string
  type: string
  value_schema: unknown
  is_system: boolean
  isDeactive: boolean
}
export type AttributesGetResponse = {
  data: {
    items: AttributeDefinition[]
    pagination: { limit: number; has_more: boolean; next_after_id: string | null }
  }
}
export type AttributeAddInput = {
  title: string
  persian_name: string
  schema_id: string
  definition_meaning: string
}
export type AttributeAddResponse = { data: { id: string } }
export type AttributeValueSchemasInput = { after_id: string | null; limit: number }
export type AttributeValueSchema = { id: string; name: string; persian_name: string; value_schema: unknown }
export type AttributeValueSchemasResponse = {
  data: { items: AttributeValueSchema[]; pagination: { limit: number; has_more: boolean; next_after_id: string | null } }
}

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw unexpectedApiStructure('Invalid attributes response.')
  }
  return value as Record<string, unknown>
}

function string(value: unknown): string {
  if (typeof value !== 'string') throw unexpectedApiStructure('Invalid attributes response.')
  return value
}

function identifier(value: unknown): string {
  if (typeof value !== 'string' && (typeof value !== 'number' || !Number.isSafeInteger(value))) {
    throw unexpectedApiStructure('Invalid attributes response.')
  }
  return String(value)
}

function boolean(value: unknown): boolean {
  if (typeof value !== 'boolean') throw unexpectedApiStructure('Invalid attributes response.')
  return value
}

export function parseAttributesGet(body: unknown): AttributesGetResponse {
  const data = record(record(body).data)
  const pagination = record(data.pagination)
  if (!Array.isArray(data.items) || !Number.isInteger(pagination.limit) || typeof pagination.has_more !== 'boolean') {
    throw unexpectedApiStructure('Invalid attributes response.')
  }
  const next = pagination.next_after_id
  if (next !== null && next !== undefined && typeof next !== 'string' && typeof next !== 'number') {
    throw unexpectedApiStructure('Invalid attributes response.')
  }
  return {
    data: {
      items: data.items.map((raw: unknown) => {
        const item = record(raw)
        return {
          id: identifier(item.id),
          title: string(item.title),
          persian_name: string(item.persian_name),
          definition_meaning: item.definition_meaning === null ? null : string(item.definition_meaning),
          schema_id: identifier(item.schema_id),
          type: string(item.type),
          value_schema: item.value_schema,
          is_system: boolean(item.is_system),
          isDeactive: boolean(item.isDeactive),
        }
      }),
      pagination: {
        limit: pagination.limit as number,
        has_more: pagination.has_more,
        next_after_id: next == null ? null : String(next),
      },
    },
  }
}

export function validateAttributesGet(input: AttributesGetInput): void {
  if (input.limit < 1 || input.limit > 100 || !Number.isInteger(input.limit) ||
    (input.after_id !== null && !/^[1-9][0-9]*$/.test(input.after_id))) {
    throw new Error('Invalid attributes request.')
  }
}

export function validateAttributeAdd(input: AttributeAddInput): void {
  if ([input.title, input.persian_name].some((value) => typeof value !== 'string' || value.trim().length < 1 || value.length > 191) ||
    typeof input.definition_meaning !== 'string' || input.definition_meaning.trim().length < 1 || input.definition_meaning.length > 1000 ||
    typeof input.schema_id !== 'string' || !/^[1-9][0-9]{0,18}$/.test(input.schema_id)) {
    throw new Error('Invalid attribute definition.')
  }
}

export function parseAttributeAdd(body: unknown): AttributeAddResponse {
  return { data: { id: identifier(record(record(body).data).id) } }
}

export function parseAttributeValueSchemas(body: unknown): AttributeValueSchemasResponse {
  const data = record(record(body).data)
  const pagination = record(data.pagination)
  if (!Array.isArray(data.items) || !Number.isInteger(pagination.limit) || typeof pagination.has_more !== 'boolean') {
    throw unexpectedApiStructure('Invalid attribute schemas response.')
  }
  const next = pagination.next_after_id
  if (next !== null && typeof next !== 'string') throw unexpectedApiStructure('Invalid attribute schemas response.')
  return { data: {
    items: data.items.map((raw: unknown) => {
      const item = record(raw)
      return { id: identifier(item.id), name: string(item.name), persian_name: string(item.persian_name), value_schema: item.value_schema }
    }),
    pagination: { limit: pagination.limit as number, has_more: pagination.has_more, next_after_id: next },
  } }
}

const sendGet = defineApiMethod<AttributesGetInput, AttributesGetResponse>({
  name: 'platformAttributeDefinitionGet',
  path: '/api/v1/attributes/get',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [200],
  expectJson: true,
  validate: validateAttributesGet,
  parse: parseAttributesGet,
})

const sendAdd = defineApiMethod<AttributeAddInput, AttributeAddResponse>({
  name: 'platformAttributeDefinitionAdd', path: '/api/v1/attributes/add', method: 'POST', auth: 'bearer',
  successStatuses: [201], expectJson: true, validate: validateAttributeAdd, parse: parseAttributeAdd,
})

const sendValueSchemas = defineApiMethod<AttributeValueSchemasInput, AttributeValueSchemasResponse>({
  name: 'attributeValueSchemasGet', path: '/api/v1/attributes/value-schemas/get', method: 'POST', auth: 'bearer',
  successStatuses: [200], expectJson: true, validate: validateAttributesGet, parse: parseAttributeValueSchemas,
})

export class AttributesApi {
  static get(input: AttributesGetInput, options?: ExecuteApiOptions): Promise<ApiResult<AttributesGetResponse>> {
    return sendGet(input, options)
  }
  static add(input: AttributeAddInput, options?: ExecuteApiOptions): Promise<ApiResult<AttributeAddResponse>> {
    return sendAdd(input, options)
  }
  static valueSchemas(input: AttributeValueSchemasInput, options?: ExecuteApiOptions): Promise<ApiResult<AttributeValueSchemasResponse>> {
    return sendValueSchemas(input, options)
  }
}
