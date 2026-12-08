import type { ApiResult } from './errors.ts'
import { unexpectedApiStructure } from './errors.ts'
import type { ExecuteApiOptions } from './execute.ts'
import { defineApiMethod } from './method.ts'
import {
  moduleCatalogGet,
  type ModuleCatalogGetInput,
  type ModuleCatalogGetResponse,
} from './moduleCatalogGet.ts'
import '../panel-login/storedSession.ts'

const descriptionBytes = 65535
const categories = ['common', 'specific'] as const
const grantModes = ['manual', 'auto'] as const

export type ModuleAddCategory = (typeof categories)[number]
export type ModuleAddGrantMode = (typeof grantModes)[number]

/** moduleAdd body. Optional keys are omitted when the caller does not send them. */
export type ModuleAddInput = {
  code: string
  name: string
  category: ModuleAddCategory
  area_codes: string[]
  platform_product_codes: string[]
  parent_ref: string | null
  is_title: boolean
  reseller_grant_mode: ModuleAddGrantMode
  store_grant_mode: ModuleAddGrantMode
  auto_grant_with_parent: boolean
  description?: string | null
  context_area_code?: 'platform_panel'
}

export type ModuleAddModule = {
  module_id: number
  module_code: string
  module_name: string
  category: string
  parent_module_id: number | null
  parent_module_code: string | null
  is_title: boolean
  reseller_grant_mode: string
  store_grant_mode: string
  auto_grant_with_parent: boolean
  status: string
  description?: string | null
}

export type ModuleAddArea = {
  area_id: number
  area_code: string
  area_name: string
}

export type ModuleAddProduct = {
  platform_product_id: number
  platform_product_code: string
  platform_product_name: string
}

export type ModuleAddResponse = {
  data: {
    module: ModuleAddModule
    areas: ModuleAddArea[]
    platform_product: ModuleAddProduct[]
  }
}

export type ModuleFormOptionsInput = {
  context_area_code?: 'platform_panel'
}

export type ModuleFormOption = {
  id: string
  code: string
  name: string
}

export type ModuleFormOptionsResponse = {
  data: {
    areas: ModuleFormOption[]
    platform_products: ModuleFormOption[]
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

function inputRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) rejectInput()
  return value as Record<string, unknown>
}

function keys(value: Record<string, unknown>, required: readonly string[], optional: readonly string[] = []): void {
  for (const key of Object.keys(value)) {
    if (!required.includes(key) && !optional.includes(key)) reject('The response did not match the expected structure.')
  }
  for (const key of required) {
    if (!Object.hasOwn(value, key)) reject('The response did not match the expected structure.')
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

function integer(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || !Number.isSafeInteger(value)) {
    reject('The response did not match the expected structure.')
  }
  return value
}

function nullableInteger(value: unknown): number | null {
  if (value === null) return null
  return integer(value)
}

function nullableText(value: unknown): string | null {
  if (value === null) return null
  return text(value)
}

function boundedText(value: unknown, min: number, max: number): string {
  if (typeof value !== 'string' || value.length < min || value.length > max) rejectInput()
  return value
}

function utf8Size(value: string): number {
  return new TextEncoder().encode(value).length
}

function codeList(value: unknown, minimum: number): string[] {
  if (!Array.isArray(value) || value.length < minimum) rejectInput()
  return value.map((item) => boundedText(item, 1, 64))
}

export function validateModuleAdd(input: ModuleAddInput): void {
  const body = inputRecord(input)
  const allowed = [
    'code',
    'name',
    'category',
    'area_codes',
    'platform_product_codes',
    'parent_ref',
    'is_title',
    'reseller_grant_mode',
    'store_grant_mode',
    'auto_grant_with_parent',
    'description',
    'context_area_code',
  ]
  for (const key of Object.keys(body)) {
    if (!allowed.includes(key)) rejectInput()
  }
  boundedText(body.code, 1, 64)
  boundedText(body.name, 1, 191)
  if (!categories.includes(body.category as ModuleAddCategory)) rejectInput()
  codeList(body.area_codes, 1)
  codeList(body.platform_product_codes, 0)
  if (body.parent_ref !== null) boundedText(body.parent_ref, 1, 191)
  if (typeof body.is_title !== 'boolean') rejectInput()
  if (!grantModes.includes(body.reseller_grant_mode as ModuleAddGrantMode)) rejectInput()
  if (!grantModes.includes(body.store_grant_mode as ModuleAddGrantMode)) rejectInput()
  if (typeof body.auto_grant_with_parent !== 'boolean') rejectInput()
  if (Object.hasOwn(body, 'description')) {
    if (body.description !== null) {
      const description = boundedText(body.description, 0, Number.MAX_SAFE_INTEGER)
      if (utf8Size(description) > descriptionBytes) rejectInput()
    }
  }
  if (Object.hasOwn(body, 'context_area_code') && body.context_area_code !== 'platform_panel') rejectInput()
}

function parseOption(value: unknown): ModuleFormOption {
  const item = record(value)
  keys(item, ['id', 'code', 'name'])
  const id = text(item.id)
  if (!/^[1-9][0-9]{0,18}$/.test(id)) reject('The response did not match the expected structure.')
  const code = text(item.code)
  const name = text(item.name)
  if (code.length < 1 || name.length < 1) reject('The response did not match the expected structure.')
  return { id, code, name }
}

export function parseModuleAdd(body: unknown): ModuleAddResponse {
  const root = record(body)
  keys(root, ['data'])
  const data = record(root.data)
  keys(data, ['module', 'areas', 'platform_product'])
  const module = record(data.module)
  keys(
    module,
    [
      'module_id',
      'module_code',
      'module_name',
      'category',
      'parent_module_id',
      'parent_module_code',
      'is_title',
      'reseller_grant_mode',
      'store_grant_mode',
      'auto_grant_with_parent',
      'status',
    ],
    ['description'],
  )
  const parsed: ModuleAddModule = {
    module_id: integer(module.module_id),
    module_code: text(module.module_code),
    module_name: text(module.module_name),
    category: text(module.category),
    parent_module_id: nullableInteger(module.parent_module_id),
    parent_module_code: nullableText(module.parent_module_code),
    is_title: flag(module.is_title),
    reseller_grant_mode: text(module.reseller_grant_mode),
    store_grant_mode: text(module.store_grant_mode),
    auto_grant_with_parent: flag(module.auto_grant_with_parent),
    status: text(module.status),
  }
  if (Object.hasOwn(module, 'description')) {
    const description = nullableText(module.description)
    if (description !== null && utf8Size(description) > descriptionBytes) {
      reject('The response did not match the expected structure.')
    }
    parsed.description = description
  }
  if (!Array.isArray(data.areas) || !Array.isArray(data.platform_product)) {
    reject('The response did not match the expected structure.')
  }
  return {
    data: {
      module: parsed,
      areas: data.areas.map((item) => {
        const area = record(item)
        keys(area, ['area_id', 'area_code', 'area_name'])
        return {
          area_id: integer(area.area_id),
          area_code: text(area.area_code),
          area_name: text(area.area_name),
        }
      }),
      platform_product: data.platform_product.map((item) => {
        const product = record(item)
        keys(product, ['platform_product_id', 'platform_product_code', 'platform_product_name'])
        return {
          platform_product_id: integer(product.platform_product_id),
          platform_product_code: text(product.platform_product_code),
          platform_product_name: text(product.platform_product_name),
        }
      }),
    },
  }
}

export function validateModuleFormOptions(input: ModuleFormOptionsInput): void {
  const body = inputRecord(input)
  for (const key of Object.keys(body)) {
    if (key !== 'context_area_code') rejectInput()
  }
  if (Object.hasOwn(body, 'context_area_code') && body.context_area_code !== 'platform_panel') rejectInput()
}

export function parseModuleFormOptions(body: unknown): ModuleFormOptionsResponse {
  const root = record(body)
  keys(root, ['data'])
  const data = record(root.data)
  keys(data, ['areas', 'platform_products'])
  if (!Array.isArray(data.areas) || !Array.isArray(data.platform_products)) {
    reject('The response did not match the expected structure.')
  }
  return {
    data: {
      areas: data.areas.map(parseOption),
      platform_products: data.platform_products.map(parseOption),
    },
  }
}

const sendAdd = defineApiMethod<ModuleAddInput, ModuleAddResponse>({
  name: 'moduleAdd',
  path: '/api/v1/modules/add',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [201],
  expectJson: true,
  validate: validateModuleAdd,
  parse: parseModuleAdd,
})

const sendFormOptions = defineApiMethod<ModuleFormOptionsInput, ModuleFormOptionsResponse>({
  name: 'platformModuleFormOptionsGet',
  path: '/api/v1/platform/modules/form-options/get',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [200],
  expectJson: true,
  validate: validateModuleFormOptions,
  parse: parseModuleFormOptions,
})

/** Catalog resource. Pages call these methods. Membership grant and revoke are not catalog methods. */
export class ModulesApi {
  static get(
    input: ModuleCatalogGetInput = {},
    options?: ExecuteApiOptions,
  ): Promise<ApiResult<ModuleCatalogGetResponse>> {
    return moduleCatalogGet(input, options)
  }

  static add(input: ModuleAddInput, options?: ExecuteApiOptions): Promise<ApiResult<ModuleAddResponse>> {
    return sendAdd(input, options)
  }

  static formOptions(
    input: ModuleFormOptionsInput = {},
    options?: ExecuteApiOptions,
  ): Promise<ApiResult<ModuleFormOptionsResponse>> {
    return sendFormOptions(input, options)
  }
}
