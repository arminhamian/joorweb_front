export {
  authLogin,
  normalizeLoginDomain,
  parseLoginResponse,
  validateAuthLogin,
  type AuthLoginInput,
  type LoginArea,
  type LoginAreaAddress,
  type LoginMenuNode,
  type LoginModule,
  type LoginResponse,
  type LoginSession,
} from './authLogin.ts'
export { noAuthBoundary, type ApiAuthBoundary, type ApiAuthContext, type ApiAuthRequirement } from './auth.ts'
export { documentedBaseUrl, readApiConfig, type ApiConfig, type ReadApiConfigOptions } from './config.ts'
export { apiError, unexpectedApiStructure, type ApiError, type ApiErrorCategory, type ApiResult, type ApiSuccess } from './errors.ts'
export {
  executeApi,
  type ApiJsonRequest,
  type ApiMethod,
  type ApiRequest,
  type ApiTextRequest,
  type ExecuteApiOptions,
} from './execute.ts'
export {
  defineApiMethod,
  type ApiJsonMethodDefinition,
  type ApiMethodDefinition,
  type ApiTextMethodDefinition,
} from './method.ts'
export { buildApiUrl } from './url.ts'
