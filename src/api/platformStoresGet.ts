import { isRfc3339DateTime } from './authLogin.ts'
import { unexpectedApiStructure } from './errors.ts'

const storeId = /^[1-9][0-9]{0,18}$/
const afterIdPattern = /^(0|[1-9][0-9]{0,18})$/
const typeCode = /^[A-Za-z][A-Za-z0-9_-]{0,31}$/
const countPattern = /^(0|[1-9][0-9]*)$/
const maxId = 9007199254740991

/**
 * List form of platformStoresGet. Every property is optional.
 * `{}` is the documented first page; the server applies limit 50.
 */
export type PlatformStoresListInput = {
  under_store_id?: string | number | null
  context_area_code?: 'platform_panel'
  store_type_code?: string | null
  after_id?: string | number | null
  limit?: number
}

/** Detail form. `target_store_id` and `store_type_code` are required. `after_id` and `limit` are not in this form. */
export type PlatformStoresDetailInput = {
  target_store_id: string | number
  store_type_code: string
  under_store_id?: string | number | null
  context_area_code?: 'platform_panel'
}

export type PlatformStoresGetInput = PlatformStoresListInput | PlatformStoresDetailInput

export type PlatformStoreSummary = {
  store_id: string
  name: string
  status: string
  store_type_code: string
  parent_store_id: string
  parent_store_name: string
  parent_store_type_code: string
  created_at: string
}

/** One `active_modules` entry on an observed list item. */
export type PlatformStoreModule = {
  module_code: string
  module_name: string
}

/**
 * Observed list item. `name_en` and `unique_name` are nullable.
 * `status` is a free string. `store_id` stays a string.
 */
export type PlatformStoreListItem = PlatformStoreSummary & {
  name_en: string | null
  unique_name: string | null
  owner_name: string
  domain: string
  active_modules: PlatformStoreModule[]
}

/** Detail may still be the short summary. The list item is accepted when that object arrives. */
export type PlatformStoreRecord = PlatformStoreSummary | PlatformStoreListItem

export type PlatformStoresPage = {
  items: PlatformStoreListItem[]
  total_count: string
  has_more: boolean
  next_after_id: string | null
}

export type PlatformStoresGetResponse = {
  data: PlatformStoresPage | { store: PlatformStoreRecord }
}

const summaryKeys = [
  'store_id',
  'name',
  'status',
  'store_type_code',
  'parent_store_id',
  'parent_store_name',
  'parent_store_type_code',
  'created_at',
] as const

const listItemKeys = [
  'store_id',
  'store_type_code',
  'name',
  'name_en',
  'unique_name',
  'owner_name',
  'domain',
  'active_modules',
  'created_at',
  'parent_store_id',
  'parent_store_name',
  'parent_store_type_code',
  'status',
] as const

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

function nullableId(value: unknown, pattern: RegExp, minimum: number): void {
  if (value === null) return
  if (typeof value === 'string') {
    if (!pattern.test(value)) reject('The request input was rejected.')
    return
  }
  if (typeof value === 'number' && Number.isInteger(value) && value >= minimum && value <= maxId) return
  reject('The request input was rejected.')
}

function rejectInput(): never {
  throw new Error('The request input was rejected.')
}

function allowedKeys(input: object, keys: readonly string[]): void {
  for (const key of Object.keys(input)) {
    if (!keys.includes(key)) rejectInput()
  }
}

export function validatePlatformStoresGet(input: PlatformStoresGetInput): void {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) rejectInput()
  if ('target_store_id' in input) {
    allowedKeys(input, ['target_store_id', 'store_type_code', 'under_store_id', 'context_area_code'])
    if (!('store_type_code' in input)) rejectInput()
    nullableId(input.target_store_id, storeId, 1)
    if (input.target_store_id === null || input.target_store_id === undefined) rejectInput()
    if (typeof input.store_type_code !== 'string' || !typeCode.test(input.store_type_code)) rejectInput()
    if ('under_store_id' in input) nullableId(input.under_store_id, storeId, 1)
    if ('context_area_code' in input && input.context_area_code !== 'platform_panel') rejectInput()
    return
  }
  allowedKeys(input, ['under_store_id', 'context_area_code', 'store_type_code', 'after_id', 'limit'])
  if ('under_store_id' in input) nullableId(input.under_store_id, storeId, 1)
  if ('context_area_code' in input && input.context_area_code !== 'platform_panel') rejectInput()
  if ('store_type_code' in input && input.store_type_code !== null) {
    if (typeof input.store_type_code !== 'string' || !typeCode.test(input.store_type_code)) rejectInput()
  }
  if ('after_id' in input) nullableId(input.after_id, afterIdPattern, 0)
  if ('limit' in input) {
    const limit = input.limit
    if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 100) rejectInput()
  }
}

function nullableText(value: unknown): string | null {
  if (value === null) return null
  return text(value)
}

function summaryFields(item: Record<string, unknown>): PlatformStoreSummary {
  const store_id = text(item.store_id)
  const store_type_code = text(item.store_type_code)
  const parent_store_id = text(item.parent_store_id)
  const parent_store_type_code = text(item.parent_store_type_code)
  const created_at = text(item.created_at)
  if (!storeId.test(store_id) || !storeId.test(parent_store_id)) reject('The response did not match the expected structure.')
  if (!typeCode.test(store_type_code) || !typeCode.test(parent_store_type_code)) {
    reject('The response did not match the expected structure.')
  }
  if (!isRfc3339DateTime(created_at)) reject('The response did not match the expected structure.')
  return {
    store_id,
    name: text(item.name),
    status: text(item.status),
    store_type_code,
    parent_store_id,
    parent_store_name: text(item.parent_store_name),
    parent_store_type_code,
    created_at,
  }
}

function parseModules(value: unknown): PlatformStoreModule[] {
  if (!Array.isArray(value)) reject('The response did not match the expected structure.')
  return value.map((entry) => {
    const module = record(entry)
    exactKeys(module, ['module_code', 'module_name'])
    return { module_code: text(module.module_code), module_name: text(module.module_name) }
  })
}

function parseSummary(value: unknown): PlatformStoreSummary {
  const item = record(value)
  exactKeys(item, summaryKeys)
  return summaryFields(item)
}

function parseListItem(value: unknown): PlatformStoreListItem {
  const item = record(value)
  exactKeys(item, listItemKeys)
  return {
    ...summaryFields(item),
    name_en: nullableText(item.name_en),
    unique_name: nullableText(item.unique_name),
    owner_name: text(item.owner_name),
    domain: text(item.domain),
    active_modules: parseModules(item.active_modules),
  }
}

function parseDetailStore(value: unknown): PlatformStoreRecord {
  const item = record(value)
  const present = Object.keys(item)
  const isListItem = present.length === listItemKeys.length && listItemKeys.every((key) => Object.hasOwn(item, key))
  if (isListItem) return parseListItem(item)
  return parseSummary(item)
}

export function parsePlatformStoresGet(body: unknown): PlatformStoresGetResponse {
  const root = record(body)
  exactKeys(root, ['data'])
  const data = record(root.data)
  if (Object.hasOwn(data, 'store')) {
    exactKeys(data, ['store'])
    return { data: { store: parseDetailStore(data.store) } }
  }
  exactKeys(data, ['items', 'total_count', 'has_more', 'next_after_id'])
  if (!Array.isArray(data.items)) reject('The response did not match the expected structure.')
  const total = text(data.total_count)
  if (!countPattern.test(total)) reject('The response did not match the expected structure.')
  if (typeof data.has_more !== 'boolean') reject('The response did not match the expected structure.')
  let next: string | null
  if (data.next_after_id === null) next = null
  else if (typeof data.next_after_id === 'string' && storeId.test(data.next_after_id)) next = data.next_after_id
  else reject('The response did not match the expected structure.')
  return {
    data: {
      items: data.items.map(parseListItem),
      total_count: total,
      has_more: data.has_more,
      next_after_id: next,
    },
  }
}

