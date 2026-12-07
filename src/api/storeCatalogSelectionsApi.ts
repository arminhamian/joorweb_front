import type { ApiResult } from './errors.ts'
import { unexpectedApiStructure } from './errors.ts'
import type { ExecuteApiOptions } from './execute.ts'
import { defineApiMethod } from './method.ts'
import '../panel-login/storedSession.ts'

const idPattern = /^[1-9][0-9]{0,18}$/

export type StoreCatalogSelectionGetInput = {
  target_store_id: string
  category_id?: string
  after_id?: string
  limit?: number
}

export type StoreCatalogCategoryItem = {
  id: string
  title: string
  label: string
  is_selected: boolean
}

export type StoreCatalogAttributeItem = StoreCatalogCategoryItem & {
  is_suggested: boolean
  is_required: boolean
}

export type StoreCatalogSelectionPage = {
  target_store_id: string
  category_id: null
  items: StoreCatalogCategoryItem[]
  next_after_id: string | null
}

export type StoreCatalogAttributePage = {
  target_store_id: string
  category_id: string
  items: StoreCatalogAttributeItem[]
  next_after_id: string | null
}

export type StoreCatalogSelectionGetResponse = {
  data: StoreCatalogSelectionPage | StoreCatalogAttributePage
}

export type StoreCatalogSelectionAddInput = {
  target_store_id: string
  category_id: string
  attribute_ids: string[]
}

export type StoreCatalogSelectionAddResponse = {
  data: {
    target_store_id: string
    category_id: string
    attribute_ids: string[]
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

function idString(value: unknown, message: string): string {
  if (typeof value !== 'string' || !idPattern.test(value)) throw new Error(message)
  return value
}

function responseId(value: unknown): string {
  if (typeof value !== 'string' || !idPattern.test(value)) reject('The response did not match the expected structure.')
  return value
}

function limitOk(value: unknown): void {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > 100) rejectInput()
}

export function validateStoreCatalogSelectionGet(input: StoreCatalogSelectionGetInput): void {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) rejectInput()
  const allowed = ['target_store_id', 'category_id', 'after_id', 'limit']
  for (const key of Object.keys(input)) {
    if (!allowed.includes(key)) rejectInput()
  }
  if (!Object.hasOwn(input, 'target_store_id')) rejectInput()
  idString(input.target_store_id, 'The request input was rejected.')
  if ('category_id' in input) idString(input.category_id, 'The request input was rejected.')
  if ('after_id' in input) idString(input.after_id, 'The request input was rejected.')
  if ('limit' in input) limitOk(input.limit)
}

function idList(value: unknown, message: string, unique: boolean): string[] {
  if (!Array.isArray(value) || value.length > 1000) throw new Error(message)
  const ids = value.map((item) => idString(item, message))
  if (unique && new Set(ids).size !== ids.length) throw new Error(message)
  return ids
}

export function validateStoreCatalogSelectionAdd(input: StoreCatalogSelectionAddInput): void {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) rejectInput()
  const keys = Object.keys(input)
  const required = ['target_store_id', 'category_id', 'attribute_ids']
  if (keys.length !== required.length || required.some((key) => !Object.hasOwn(input, key))) rejectInput()
  idString(input.target_store_id, 'The request input was rejected.')
  idString(input.category_id, 'The request input was rejected.')
  idList(input.attribute_ids, 'The request input was rejected.', true)
}

function nextAfter(value: unknown): string | null {
  if (value === null) return null
  return responseId(value)
}

function categoryItem(value: unknown, withCategory: boolean): StoreCatalogAttributeItem | StoreCatalogCategoryItem {
  const item = record(value)
  const id = responseId(item.id)
  if (typeof item.title !== 'string' || typeof item.label !== 'string' || typeof item.is_selected !== 'boolean') {
    reject('The response did not match the expected structure.')
  }
  if (!Object.hasOwn(item, 'id') || !Object.hasOwn(item, 'title') || !Object.hasOwn(item, 'label') || !Object.hasOwn(item, 'is_selected')) {
    reject('The response did not match the expected structure.')
  }
  if (!withCategory) {
    return { id, title: item.title, label: item.label, is_selected: item.is_selected }
  }
  if (typeof item.is_suggested !== 'boolean' || typeof item.is_required !== 'boolean') {
    reject('The response did not match the expected structure.')
  }
  return {
    id,
    title: item.title,
    label: item.label,
    is_selected: item.is_selected,
    is_suggested: item.is_suggested,
    is_required: item.is_required,
  }
}

export function parseStoreCatalogSelectionGet(body: unknown): StoreCatalogSelectionGetResponse {
  const root = record(body)
  if (Object.keys(root).length !== 1 || !Object.hasOwn(root, 'data')) reject('The response did not match the expected structure.')
  const data = record(root.data)
  const required = ['target_store_id', 'category_id', 'items', 'next_after_id']
  if (Object.keys(data).length !== required.length || required.some((key) => !Object.hasOwn(data, key))) {
    reject('The response did not match the expected structure.')
  }
  const target_store_id = responseId(data.target_store_id)
  const next_after_id = nextAfter(data.next_after_id)
  if (!Array.isArray(data.items)) reject('The response did not match the expected structure.')
  if (data.category_id === null) {
    return {
      data: {
        target_store_id,
        category_id: null,
        items: data.items.map((item) => categoryItem(item, false)),
        next_after_id,
      },
    }
  }
  const category_id = responseId(data.category_id)
  return {
    data: {
      target_store_id,
      category_id,
      items: data.items.map((item) => categoryItem(item, true) as StoreCatalogAttributeItem),
      next_after_id,
    },
  }
}

export function parseStoreCatalogSelectionAdd(body: unknown): StoreCatalogSelectionAddResponse {
  const root = record(body)
  if (Object.keys(root).length !== 1 || !Object.hasOwn(root, 'data')) reject('The response did not match the expected structure.')
  const data = record(root.data)
  const required = ['target_store_id', 'category_id', 'attribute_ids']
  if (Object.keys(data).length !== required.length || required.some((key) => !Object.hasOwn(data, key))) {
    reject('The response did not match the expected structure.')
  }
  return {
    data: {
      target_store_id: responseId(data.target_store_id),
      category_id: responseId(data.category_id),
      attribute_ids: idList(data.attribute_ids, 'The response did not match the expected structure.', false),
    },
  }
}

const sendGet = defineApiMethod<StoreCatalogSelectionGetInput, StoreCatalogSelectionGetResponse>({
  name: 'platformStoreCatalogSelectionGet',
  path: '/api/v1/platform/stores/catalog/selections/get',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [200],
  expectJson: true,
  validate: validateStoreCatalogSelectionGet,
  parse: parseStoreCatalogSelectionGet,
})

const sendAdd = defineApiMethod<StoreCatalogSelectionAddInput, StoreCatalogSelectionAddResponse>({
  name: 'platformStoreCatalogSelectionAdd',
  path: '/api/v1/platform/stores/catalog/selections/add',
  method: 'POST',
  auth: 'bearer',
  successStatuses: [200],
  expectJson: true,
  validate: validateStoreCatalogSelectionAdd,
  parse: parseStoreCatalogSelectionAdd,
})

/** Catalog selection resource. It is not the store list and not a membership operation. */
export class StoreCatalogSelectionsApi {
  static get(
    input: StoreCatalogSelectionGetInput,
    options?: ExecuteApiOptions,
  ): Promise<ApiResult<StoreCatalogSelectionGetResponse>> {
    return sendGet(input, options)
  }

  static add(
    input: StoreCatalogSelectionAddInput,
    options?: ExecuteApiOptions,
  ): Promise<ApiResult<StoreCatalogSelectionAddResponse>> {
    return sendAdd(input, options)
  }
}
