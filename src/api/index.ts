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
  type LoginUser,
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
export {
  moduleCatalogGet,
  parseModuleCatalogGet,
  validateModuleCatalogGet,
  type ModuleCatalogGetInput,
  type ModuleCatalogGetResponse,
  type ModuleCatalogItem,
} from './moduleCatalogGet.ts'
export {
  ModulesApi,
  parseModuleAdd,
  parseModuleFormOptions,
  validateModuleAdd,
  validateModuleFormOptions,
  type ModuleAddArea,
  type ModuleAddCategory,
  type ModuleAddGrantMode,
  type ModuleAddInput,
  type ModuleAddModule,
  type ModuleAddProduct,
  type ModuleAddResponse,
  type ModuleFormOption,
  type ModuleFormOptionsInput,
  type ModuleFormOptionsResponse,
} from './modulesApi.ts'
export {
  parsePlatformStoresGet,
  validatePlatformStoresGet,
  type PlatformStoreListItem,
  type PlatformStoreModule,
  type PlatformStoreRecord,
  type PlatformStoreSummary,
  type PlatformStoresDetailInput,
  type PlatformStoresGetInput,
  type PlatformStoresGetResponse,
  type PlatformStoresListInput,
  type PlatformStoresPage,
} from './platformStoresGet.ts'
export {
  StoresApi,
  parseStoreCreate,
  validateStoreCreate,
  type StoreCreateInput,
  type StoreCreateResponse,
  type StoreCreateStore,
  type StoreTypeCode,
} from './storesApi.ts'
export {
  StoreCatalogSelectionsApi,
  parseStoreCatalogSelectionAdd,
  parseStoreCatalogSelectionGet,
  validateStoreCatalogSelectionAdd,
  validateStoreCatalogSelectionGet,
  type StoreCatalogAttributeItem,
  type StoreCatalogAttributePage,
  type StoreCatalogCategoryItem,
  type StoreCatalogSelectionAddInput,
  type StoreCatalogSelectionAddResponse,
  type StoreCatalogSelectionGetInput,
  type StoreCatalogSelectionGetResponse,
  type StoreCatalogSelectionPage,
} from './storeCatalogSelectionsApi.ts'
