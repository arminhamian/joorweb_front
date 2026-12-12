import type { ApiResult } from './errors.ts'
import { unexpectedApiStructure } from './errors.ts'
import type { ExecuteApiOptions } from './execute.ts'
import { defineApiMethod } from './method.ts'
import '../panel-login/storedSession.ts'

export type ManagementMembersInput = { after_id: string | null; limit: number }
export type ManagementMember = { id: string; username: string; display_name: string | null; role: 'operator' }
export type ManagementMembersResponse = {
  data: { items: ManagementMember[]; pagination: { limit: number; has_more: boolean; next_after_id: string | null } }
}
export type ManagementCreateInput = {
  target_store_id: number | null
  area_code: 'admin_panel' | 'reseller_panel' | null
  username: string
  password: string
  first_name: string | null
  last_name: string | null
  module_codes: string[]
}
export type ManagementCreateResponse = { data: { member: { users_stores_id: number; username: string } } }

function record(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) throw unexpectedApiStructure('Invalid management response.')
  return value as Record<string, unknown>
}

function text(value: unknown): string {
  if (typeof value !== 'string') throw unexpectedApiStructure('Invalid management response.')
  return value
}

export function parseManagementMembers(body: unknown): ManagementMembersResponse {
  const data = record(record(body).data)
  const page = record(data.pagination)
  if (!Array.isArray(data.items) || !Number.isInteger(page.limit) || typeof page.has_more !== 'boolean' ||
    (page.next_after_id !== null && typeof page.next_after_id !== 'string')) {
    throw unexpectedApiStructure('Invalid management response.')
  }
  return { data: {
    items: data.items.map((raw: unknown) => {
      const item = record(raw)
      if (item.role !== 'operator' || (item.display_name !== null && typeof item.display_name !== 'string')) {
        throw unexpectedApiStructure('Invalid management response.')
      }
      return { id: text(item.id), username: text(item.username), display_name: item.display_name, role: 'operator' as const }
    }),
    pagination: { limit: page.limit as number, has_more: page.has_more, next_after_id: page.next_after_id as string | null },
  } }
}

export function validateManagementMembers(input: ManagementMembersInput): void {
  if (!Number.isInteger(input.limit) || input.limit < 1 || input.limit > 100 ||
    (input.after_id !== null && !/^[1-9][0-9]{0,18}$/.test(input.after_id))) throw new Error('Invalid members request.')
}

export function validateManagementCreate(input: ManagementCreateInput): void {
  if (input.target_store_id !== null && (!Number.isSafeInteger(input.target_store_id) || input.target_store_id < 1)) throw new Error('Invalid target store.')
  if (input.area_code !== null && input.area_code !== 'admin_panel' && input.area_code !== 'reseller_panel') throw new Error('Invalid area.')
  if (!input.username.trim() || input.username.length > 191 || !input.password || input.password.length > 1024 ||
    [input.first_name, input.last_name].some((value) => value !== null && value.length > 191) ||
    !Array.isArray(input.module_codes) || input.module_codes.some((code) => !code || code.length > 64)) throw new Error('Invalid member input.')
}

export function parseManagementCreate(body: unknown): ManagementCreateResponse {
  const member = record(record(record(body).data).member)
  if (!Number.isSafeInteger(member.users_stores_id) || (member.users_stores_id as number) < 1) throw unexpectedApiStructure('Invalid created member.')
  return { data: { member: { users_stores_id: member.users_stores_id as number, username: text(member.username) } } }
}

const sendMembersGet = defineApiMethod<ManagementMembersInput, ManagementMembersResponse>({
  name: 'managementMembersGet', path: '/api/v1/management/members/get', method: 'POST', auth: 'bearer',
  successStatuses: [200], expectJson: true, validate: validateManagementMembers, parse: parseManagementMembers,
})
const sendCreate = defineApiMethod<ManagementCreateInput, ManagementCreateResponse>({
  name: 'managementCreate', path: '/api/v1/management/add', method: 'POST', auth: 'bearer',
  successStatuses: [201], expectJson: true, validate: validateManagementCreate, parse: parseManagementCreate,
})

export class ManagementApi {
  static membersGet(input: ManagementMembersInput, options?: ExecuteApiOptions): Promise<ApiResult<ManagementMembersResponse>> {
    return sendMembersGet(input, options)
  }
  static create(input: ManagementCreateInput, options?: ExecuteApiOptions): Promise<ApiResult<ManagementCreateResponse>> {
    return sendCreate(input, options)
  }
}
