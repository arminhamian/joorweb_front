import type { ApiResult } from './errors.ts'
import { unexpectedApiStructure } from './errors.ts'
import type { ExecuteApiOptions } from './execute.ts'
import { defineApiMethod } from './method.ts'
import {
  parsePlatformStoresGet,
  validatePlatformStoresGet,
  type PlatformStoresGetInput,
  type PlatformStoresGetResponse,
} from './platformStoresGet.ts'
import '../panel-login/storedSession.ts'

const listStoreId = /^[1-9][0-9]{0,18}$/
const uniqueName = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/
const areaCode = /^[a-z][a-z0-9_]*$/
const storeTypes = ['STORE_SHOP', 'DIRECT_RESELLER', 'RESELLER'] as const

export type StoreTypeCode = (typeof storeTypes)[number]

/** Documented `StoreCreateRequest`. Optional keys are omitted when the caller does not send them. */
export type StoreCreateInput = {
  parent_store_id: number
  owner_customer_id: number
  name: string
  unique_name: string
  owner_username: string
  owner_password: string
  platform_product_code: string
  module_package_code: string | null
  grant_from_platform_product: boolean
  owner_can_delegate: boolean
  context_area_code?: string
  store_type_code?: StoreTypeCode
}

export type StoreCreateStore = {
  store_id: number
  parent_store_id: number
  owner_customer_id: number
  owner_user_id: number
  owner_membership_id: number
  store_name: string
  platform_product_code: string
  store_host: string
  store_path: string
  admin_host: string
  admin_path: string
  customer_host: string
  customer_path: string
  store_type_code: StoreTypeCode
  reseller_host?: string
  reseller_path?: string
  host_status: 'active'
}

export type StoreCreateResponse = {
  data: {
    store: StoreCreateStore
  }
}

function reject(detail: string): never {
  throw unexpectedApiStructure(detail)
}

function rejectInput(): never {
  throw new Error('The request input was rejected.')
}

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    reject('The response did not match the expected structure.')
  }
  return value as Record<string, unknown>
}

function bounded(value: unknown, min: number, max: number): string {
  if (typeof value !== 'string' || value.length < min || value.length > max) rejectInput()
  return value
}

function requiredText(value: unknown, min: number, max: number): void {
  bounded(value, min, max)
}

function positiveInteger(value: unknown): void {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) rejectInput()
}

export function validateStoreCreate(input: StoreCreateInput): void {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) rejectInput()
  const required = [
    'parent_store_id',
    'owner_customer_id',
    'name',
    'unique_name',
    'owner_username',
    'owner_password',
    'platform_product_code',
    'module_package_code',
    'grant_from_platform_product',
    'owner_can_delegate',
  ]
  const optional = ['context_area_code', 'store_type_code']
  for (const key of Object.keys(input)) {
    if (!required.includes(key) && !optional.includes(key)) rejectInput()
  }
  for (const key of required) {
    if (!Object.hasOwn(input, key)) rejectInput()
  }
  positiveInteger(input.parent_store_id)
  positiveInteger(input.owner_customer_id)
  requiredText(input.name, 1, 191)
  const unique = bounded(input.unique_name, 1, 63)
  if (!uniqueName.test(unique)) rejectInput()
  requiredText(input.owner_username, 1, 191)
  requiredText(input.owner_password, 1, 1024)
  requiredText(input.platform_product_code, 1, 64)
  if (input.module_package_code !== null) requiredText(input.module_package_code, 1, 64)
  if (typeof input.grant_from_platform_product !== 'boolean') rejectInput()
  if (typeof input.owner_can_delegate !== 'boolean') rejectInput()
  if (input.grant_from_platform_product === false && input.module_package_code === null) rejectInput()
  if ('context_area_code' in input) {
    const area = bounded(input.context_area_code, 1, 64)
    if (!areaCode.test(area)) rejectInput()
  }
  if ('store_type_code' in input && !storeTypes.includes(input.store_type_code as StoreTypeCode)) rejectInput()
}

function responseInteger(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) {
    reject('The response did not match the expected structure.')
  }
  return value
}

function responseText(value: unknown): string {
  if (typeof value !== 'string' || value.length < 1) reject('The response did not match the expected structure.')
  return value
}

export function parseStoreCreate(body: unknown): StoreCreateResponse {
  const root = record(body)
  const rootKeys = Object.keys(root)
  if (rootKeys.length !== 1 || !Object.hasOwn(root, 'data')) reject('The response did not match the expected structure.')
  const data = record(root.data)
  const dataKeys = Object.keys(data)
  if (dataKeys.length !== 1 || !Object.hasOwn(data, 'store')) reject('The response did not match the expected structure.')
  const store = record(data.store)
  const required = [
    'store_id',
    'parent_store_id',
    'owner_customer_id',
    'owner_user_id',
    'owner_membership_id',
    'store_name',
    'platform_product_code',
    'store_host',
    'store_path',
    'admin_host',
    'admin_path',
    'customer_host',
    'customer_path',
    'store_type_code',
    'host_status',
  ]
  const optional = ['reseller_host', 'reseller_path']
  for (const key of Object.keys(store)) {
    if (!required.includes(key) && !optional.includes(key)) reject('The response did not match the expected structure.')
  }
  for (const key of required) {
    if (!Object.hasOwn(store, key)) reject('The response did not match the expected structure.')
  }
  const store_type_code = store.store_type_code
  if (typeof store_type_code !== 'string' || !storeTypes.includes(store_type_code as StoreTypeCode)) {
    reject('The response did not match the expected structure.')
  }
  if (store.host_status !== 'active') reject('The response did not match the expected structure.')
  const parsed: StoreCreateStore = {
    store_id: responseInteger(store.store_id),
    parent_store_id: responseInteger(store.parent_store_id),
    owner_customer_id: responseInteger(store.owner_customer_id),
    owner_user_id: responseInteger(store.owner_user_id),
    owner_membership_id: responseInteger(store.owner_membership_id),
    store_name: responseText(store.store_name),
    platform_product_code: responseText(store.platform_product_code),
    store_host: responseText(store.store_host),
    store_path: responseText(store.store_path),
    admin_host: responseText(store.admin_host),
    admin_path: responseText(store.admin_path),
    customer_host: responseText(store.customer_host),
    customer_path: responseText(store.customer_path),
    store_type_code: store_type_code as StoreTypeCode,
    host_status: 'active',
  }
  if ('reseller_host' in store) parsed.reseller_host = responseText(store.reseller_host)
  if ('reseller_path' in store) parsed.reseller_path = responseText(store.reseller_path)
  return { data: { store: parsed } }
}

const sendGet = defineApiMethod<PlatformStoresGetInput, PlatformStoresGetResponse>({
  name: 'platformStoresGet',
  path: '/api/v1/platform/stores/get',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [200],
  expectJson: true,
  validate: validatePlatformStoresGet,
  parse: parsePlatformStoresGet,
})

const sendCreate = defineApiMethod<StoreCreateInput, StoreCreateResponse>({
  name: 'storeCreate',
  path: '/api/v1/stores',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [201],
  expectJson: true,
  validate: validateStoreCreate,
  parse: parseStoreCreate,
})

/** Store resource. Pages call these methods. Membership grant and revoke are not store methods. */
export class StoresApi {
  static get(
    input: PlatformStoresGetInput = {},
    options?: ExecuteApiOptions,
  ): Promise<ApiResult<PlatformStoresGetResponse>> {
    return sendGet(input, options)
  }

  static create(input: StoreCreateInput, options?: ExecuteApiOptions): Promise<ApiResult<StoreCreateResponse>> {
    return sendCreate(input, options)
  }

  /** Number from `storeCreate` to the list `store_id` string. Same store; this is the only conversion. */
  static listId(storeId: number): string {
    if (typeof storeId !== 'number' || !Number.isSafeInteger(storeId) || storeId < 1) {
      throw new Error('The created store id cannot be used as a list id.')
    }
    const text = String(storeId)
    if (!listStoreId.test(text)) throw new Error('The created store id cannot be used as a list id.')
    return text
  }
}
