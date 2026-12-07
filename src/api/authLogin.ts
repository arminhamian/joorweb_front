import { type ExecuteApiOptions } from './execute.ts'
import { unexpectedApiStructure } from './errors.ts'
import { defineApiMethod } from './method.ts'

export type AuthLoginInput = {
  domain: string
  username: string
  password: string
}

export type LoginModule = {
  module_code: string
  module_name: string
  parent_module_code: string | null
  parent_module_name: string | null
  is_title: boolean
}

export type LoginMenuNode = LoginModule & {
  display_only: true
}

export type LoginAreaAddress = {
  hostname: string
  path_prefix: string
  is_canonical: boolean
  url: string
}

export type LoginArea = {
  area_id: number
  area_code: string
  area_name: string
  modules: LoginModule[]
  menu_nodes: LoginMenuNode[]
  addresses: LoginAreaAddress[]
}

export type LoginSession = {
  session_id: number
  user_id: number
  store_id: number
  entry_area_id: number
  users_stores_id: number | null
  user_customers_id: number | null
  entry_area_code: string
  menu_source: 'database' | 'static_platform'
  expires_at: string
}

export type LoginUser = {
  first_name: string | null
  last_name: string | null
  display_name: string | null
}

export type LoginResponse = {
  data: {
    token: string
    token_type: 'Bearer'
    session: LoginSession
    areas: LoginArea[]
    user: LoginUser
  }
}

const tokenPattern = /^[a-f0-9]{64}$/
const httpsUrl = /^https:\/\//

function reject(detail: string): never {
  throw unexpectedApiStructure(detail)
}

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    reject('The login response did not match the expected structure.')
  }
  return value as Record<string, unknown>
}

function exactKeys(value: Record<string, unknown>, keys: readonly string[]): void {
  const actual = Object.keys(value)
  if (actual.length !== keys.length || keys.some((key) => !Object.hasOwn(value, key))) {
    reject('The login response did not match the expected structure.')
  }
}

function text(value: Record<string, unknown>, key: string): string {
  const field = value[key]
  if (typeof field !== 'string') reject('The login response did not match the expected structure.')
  return field
}

function flag(value: Record<string, unknown>, key: string): boolean {
  const field = value[key]
  if (typeof field !== 'boolean') reject('The login response did not match the expected structure.')
  return field
}

function integer(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    reject('The login response did not match the expected structure.')
  }
  return value
}

function integerOrNull(value: unknown): number | null {
  if (value === null) return null
  return integer(value)
}

function textOrNull(value: unknown): string | null {
  if (value === null) return null
  if (typeof value !== 'string') reject('The login response did not match the expected structure.')
  return value
}

function list(value: unknown): unknown[] {
  if (!Array.isArray(value)) reject('The login response did not match the expected structure.')
  return value
}

const dateTimeShape =
  /^(\d{4})-(\d{2})-(\d{2})[Tt](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?([Zz]|[+-](\d{2}):(\d{2}))$/

function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30
  return 31
}

/** OpenAPI 3.1 date-time is RFC 3339: case-insensitive T and Z, and a numeric offset. */
export function isRfc3339DateTime(value: string): boolean {
  const match = dateTimeShape.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4])
  const minute = Number(match[5])
  const second = Number(match[6])
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return false
  if (hour > 23 || minute > 59 || second > 60) return false
  const zone = match[8]
  if (zone === 'Z' || zone === 'z') return true
  const offsetHour = Number(match[9])
  const offsetMinute = Number(match[10])
  return offsetHour <= 23 && offsetMinute <= 59
}

function boundedText(value: string): void {
  if (value.length > 191) reject('The login response did not match the expected structure.')
}

function parseModule(value: unknown): LoginModule {
  const item = record(value)
  exactKeys(item, ['module_code', 'module_name', 'parent_module_code', 'parent_module_name', 'is_title'])
  return {
    module_code: text(item, 'module_code'),
    module_name: text(item, 'module_name'),
    parent_module_code: textOrNull(item.parent_module_code),
    parent_module_name: textOrNull(item.parent_module_name),
    is_title: flag(item, 'is_title'),
  }
}

function parseMenuNode(value: unknown): LoginMenuNode {
  const item = record(value)
  exactKeys(item, [
    'module_code',
    'module_name',
    'parent_module_code',
    'parent_module_name',
    'is_title',
    'display_only',
  ])
  if (item.display_only !== true) reject('The login response did not match the expected structure.')
  return {
    module_code: text(item, 'module_code'),
    module_name: text(item, 'module_name'),
    parent_module_code: textOrNull(item.parent_module_code),
    parent_module_name: textOrNull(item.parent_module_name),
    is_title: flag(item, 'is_title'),
    display_only: true,
  }
}

function parseAddress(value: unknown): LoginAreaAddress {
  const item = record(value)
  exactKeys(item, ['hostname', 'path_prefix', 'is_canonical', 'url'])
  const hostname = text(item, 'hostname')
  const pathPrefix = text(item, 'path_prefix')
  const url = text(item, 'url')
  boundedText(hostname)
  boundedText(pathPrefix)
  if (!httpsUrl.test(url)) reject('The login response did not match the expected structure.')
  return {
    hostname,
    path_prefix: pathPrefix,
    is_canonical: flag(item, 'is_canonical'),
    url,
  }
}

function parseArea(value: unknown): LoginArea {
  const item = record(value)
  exactKeys(item, ['area_id', 'area_code', 'area_name', 'modules', 'menu_nodes', 'addresses'])
  return {
    area_id: integer(item.area_id),
    area_code: text(item, 'area_code'),
    area_name: text(item, 'area_name'),
    modules: list(item.modules).map(parseModule),
    menu_nodes: list(item.menu_nodes).map(parseMenuNode),
    addresses: list(item.addresses).map(parseAddress),
  }
}

function parseUser(value: unknown): LoginUser {
  const item = record(value)
  exactKeys(item, ['first_name', 'last_name', 'display_name'])
  return {
    first_name: textOrNull(item.first_name),
    last_name: textOrNull(item.last_name),
    display_name: textOrNull(item.display_name),
  }
}

function parseSession(value: unknown): LoginSession {
  const item = record(value)
  exactKeys(item, [
    'session_id',
    'user_id',
    'store_id',
    'entry_area_id',
    'users_stores_id',
    'user_customers_id',
    'entry_area_code',
    'menu_source',
    'expires_at',
  ])
  const menuSource = text(item, 'menu_source')
  if (menuSource !== 'database' && menuSource !== 'static_platform') {
    reject('The login response did not match the expected structure.')
  }
  const expiresAt = text(item, 'expires_at')
  if (!isRfc3339DateTime(expiresAt)) reject('The login response did not match the expected structure.')
  return {
    session_id: integer(item.session_id),
    user_id: integer(item.user_id),
    store_id: integer(item.store_id),
    entry_area_id: integer(item.entry_area_id),
    users_stores_id: integerOrNull(item.users_stores_id),
    user_customers_id: integerOrNull(item.user_customers_id),
    entry_area_code: text(item, 'entry_area_code'),
    menu_source: menuSource,
    expires_at: expiresAt,
  }
}

export function parseLoginResponse(body: unknown): LoginResponse {
  const root = record(body)
  exactKeys(root, ['data'])
  const data = record(root.data)
  exactKeys(data, ['token', 'token_type', 'session', 'areas', 'user'])
  const token = text(data, 'token')
  if (!tokenPattern.test(token)) reject('The login response did not match the expected structure.')
  if (data.token_type !== 'Bearer') reject('The login response did not match the expected structure.')
  return {
    data: {
      token,
      token_type: 'Bearer',
      session: parseSession(data.session),
      areas: list(data.areas).map(parseArea),
      user: parseUser(data.user),
    },
  }
}

/** Documented domain rule: trim both ends, then lowercase. The username and password are not changed. */
export function normalizeLoginDomain(domain: string): string {
  return domain.trim().toLowerCase()
}

export function validateAuthLogin(input: AuthLoginInput): void {
  if (typeof input.domain !== 'string' || typeof input.username !== 'string' || typeof input.password !== 'string') {
    throw new Error('The login fields must be strings.')
  }
  if (input.domain.length < 1 || input.domain.length > 191) {
    throw new Error('The login domain length is outside the contract.')
  }
  if (/[:?#]/.test(input.domain) || input.domain.includes('//')) {
    throw new Error('The login domain includes a scheme, port, query, or fragment.')
  }
  if (input.username.length < 1 || input.username.length > 191 || input.username.trim() === '') {
    throw new Error('The login username is outside the contract.')
  }
  if (input.password.length < 1 || input.password.length > 1024) {
    throw new Error('The login secret length is outside the contract.')
  }
}

const sendAuthLogin = defineApiMethod<AuthLoginInput, LoginResponse>({
  name: 'authLogin',
  path: '/api/v1/auth/login',
  method: 'POST',
  auth: 'none',
  successStatuses: [200],
  expectJson: true,
  validate: validateAuthLogin,
  parse: parseLoginResponse,
})

export function authLogin(input: AuthLoginInput, options?: ExecuteApiOptions) {
  const domain = typeof input.domain === 'string' ? normalizeLoginDomain(input.domain) : input.domain
  return sendAuthLogin(
    {
      domain,
      username: input.username,
      password: input.password,
    },
    options,
  )
}
