import { unexpectedApiStructure } from './errors.ts'
import type { ApiResult } from './errors.ts'
import type { ExecuteApiOptions } from './execute.ts'
import { defineApiMethod } from './method.ts'
import '../panel-login/storedSession.ts'

const moduleId = /^[1-9][0-9]*$/
const countPattern = /^(0|[1-9][0-9]*)$/

/**
 * moduleCatalogGet body. Every property is optional.
 * `{}` is the documented first page; the server applies limit 100 and status all.
 */
export type ModuleCatalogStatus = 'all' | 'active' | 'inactive'
export type ModuleCatalogCategory = 'common' | 'specific'
export type ModuleGrantMode = 'manual' | 'auto'

export type ModuleCatalogGetInput = {
  module_id?: string | number
  after_id?: string
  limit?: number
  status?: ModuleCatalogStatus
  context_area_code?: 'platform_panel'
}

export type ModuleCatalogItem = {
  module_id: string
  module_code: string
  module_name: string
  description: string | null
  category: ModuleCatalogCategory
  parent_module_id: string | null
  parent_module_code: string | null
  parent_module_name: string | null
  is_title: boolean
  is_locked: boolean
  isDeactive: boolean
  isDelete: false
  auto_grant_with_parent: boolean
  reseller_grant_mode: ModuleGrantMode
  store_grant_mode: ModuleGrantMode
  status: 'active' | 'inactive'
}

export type ModuleCatalogGetResponse = {
  data: {
    modules: ModuleCatalogItem[]
    total_count: string
    has_more: boolean
    next_after_id: string | null
  }
}

function reject(detail: string): never {
  throw unexpectedApiStructure(detail)
}

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    reject('The response did not match the expected structure.')
  }
  return value as Record<string, unknown>
}

function exactKeys(value: Record<string, unknown>, keys: readonly string[]): void {
  const present = Object.keys(value)
  if (present.length !== keys.length || keys.some((key) => !Object.hasOwn(value, key))) {
    reject('The response did not match the expected structure.')
  }
}

function text(value: unknown): string {
  if (typeof value !== 'string') reject('The response did not match the expected structure.')
  return value
}

function flag(value: unknown): boolean {
  if (typeof value !== 'boolean') reject('The response did not match the expected structure.')
  return value
}

function nullableText(value: unknown): string | null {
  if (value === null) return null
  return text(value)
}

function idString(value: unknown, label: string): string {
  const id = text(value)
  if (!moduleId.test(id) || id.length > 19) reject(label)
  return id
}

export function validateModuleCatalogGet(input: ModuleCatalogGetInput): void {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new Error('The request input was rejected.')
  }
  const allowed = ['module_id', 'after_id', 'limit', 'status', 'context_area_code']
  for (const key of Object.keys(input)) {
    if (!allowed.includes(key)) throw new Error('The request input was rejected.')
  }
  if ('module_id' in input && input.module_id !== undefined) {
    const id = input.module_id
    const asText = typeof id === 'number' ? String(id) : id
    if (typeof id === 'number') {
      if (!Number.isInteger(id) || id < 1) throw new Error('The request input was rejected.')
    } else if (typeof id !== 'string' || !moduleId.test(id) || id.length > 19) {
      throw new Error('The request input was rejected.')
    }
    if (asText.length > 19) throw new Error('The request input was rejected.')
  }
  if ('after_id' in input && input.after_id !== undefined) {
    if (typeof input.after_id !== 'string' || !moduleId.test(input.after_id) || input.after_id.length > 19) {
      throw new Error('The request input was rejected.')
    }
  }
  if ('limit' in input && input.limit !== undefined) {
    const limit = input.limit
    if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 200) {
      throw new Error('The request input was rejected.')
    }
  }
  if ('status' in input && input.status !== 'all' && input.status !== 'active' && input.status !== 'inactive') {
    throw new Error('The request input was rejected.')
  }
  if ('context_area_code' in input && input.context_area_code !== 'platform_panel') {
    throw new Error('The request input was rejected.')
  }
}

function parseItem(value: unknown): ModuleCatalogItem {
  const item = record(value)
  exactKeys(item, [
    'module_id',
    'module_code',
    'module_name',
    'description',
    'category',
    'parent_module_id',
    'parent_module_code',
    'parent_module_name',
    'is_title',
    'is_locked',
    'isDeactive',
    'isDelete',
    'auto_grant_with_parent',
    'reseller_grant_mode',
    'store_grant_mode',
    'status',
  ])
  const category = text(item.category)
  if (category !== 'common' && category !== 'specific') reject('The response did not match the expected structure.')
  const reseller = text(item.reseller_grant_mode)
  const store = text(item.store_grant_mode)
  if ((reseller !== 'manual' && reseller !== 'auto') || (store !== 'manual' && store !== 'auto')) {
    reject('The response did not match the expected structure.')
  }
  const status = text(item.status)
  if (status !== 'active' && status !== 'inactive') reject('The response did not match the expected structure.')
  if (item.isDelete !== false) reject('The response did not match the expected structure.')
  const parentId = item.parent_module_id === null ? null : idString(item.parent_module_id, 'The response did not match the expected structure.')
  return {
    module_id: idString(item.module_id, 'The response did not match the expected structure.'),
    module_code: text(item.module_code),
    module_name: text(item.module_name),
    description: nullableText(item.description),
    category,
    parent_module_id: parentId,
    parent_module_code: nullableText(item.parent_module_code),
    parent_module_name: nullableText(item.parent_module_name),
    is_title: flag(item.is_title),
    is_locked: flag(item.is_locked),
    isDeactive: flag(item.isDeactive),
    isDelete: false,
    auto_grant_with_parent: flag(item.auto_grant_with_parent),
    reseller_grant_mode: reseller,
    store_grant_mode: store,
    status,
  }
}

export function parseModuleCatalogGet(body: unknown): ModuleCatalogGetResponse {
  const root = record(body)
  if (!Object.hasOwn(root, 'data')) reject('The response did not match the expected structure.')
  const data = record(root.data)
  for (const key of ['modules', 'total_count', 'has_more', 'next_after_id']) {
    if (!Object.hasOwn(data, key)) reject('The response did not match the expected structure.')
  }
  if (!Array.isArray(data.modules)) reject('The response did not match the expected structure.')
  const total = text(data.total_count)
  if (!countPattern.test(total)) reject('The response did not match the expected structure.')
  if (typeof data.has_more !== 'boolean') reject('The response did not match the expected structure.')
  let next: string | null
  if (data.next_after_id === null) next = null
  else next = idString(data.next_after_id, 'The response did not match the expected structure.')
  return {
    data: {
      modules: data.modules.map(parseItem),
      total_count: total,
      has_more: data.has_more,
      next_after_id: next,
    },
  }
}

const sendModuleCatalogGet = defineApiMethod<ModuleCatalogGetInput, ModuleCatalogGetResponse>({
  name: 'moduleCatalogGet',
  path: '/api/v1/modules/get',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [200],
  expectJson: true,
  validate: validateModuleCatalogGet,
  parse: parseModuleCatalogGet,
})

export function moduleCatalogGet(
  input: ModuleCatalogGetInput = {},
  options?: ExecuteApiOptions,
): Promise<ApiResult<ModuleCatalogGetResponse>> {
  return sendModuleCatalogGet(input, options)
}
