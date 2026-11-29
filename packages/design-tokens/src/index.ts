import { renderCssCustomProperties, toCssCustomProperties } from "./css-custom-properties.ts"
import { designTokens } from "./tokens.ts"
import { assertDesignTokens } from "./validate.ts"

assertDesignTokens(designTokens)

export const cssCustomProperties = toCssCustomProperties(designTokens)
export const tokensCss = renderCssCustomProperties(cssCustomProperties)

export {
  componentTokens,
  designTokens,
  referenceColorTokens,
  semanticColorIds,
  semanticTokens,
  tokenLayerOrder,
  unresolvedTokenItems,
} from "./tokens.ts"
export { renderCssCustomProperties, toCssCustomPropertyName, toCssCustomProperties } from "./css-custom-properties.ts"
export { assertDesignTokens, assertTokenGraph } from "./validate.ts"
export type {
  ComponentToken,
  DesignToken,
  ReferenceColorName,
  ReferenceColorToken,
  SemanticColorName,
  SemanticToken,
  TokenLayer,
} from "./tokens.ts"
export type {
  ComponentTokenName,
  CssCustomPropertiesByLayer,
  CssCustomPropertyDeclaration,
  ReferenceTokenName,
  SemanticTokenName,
} from "./css-custom-properties.ts"
export { semanticRegistry, semanticRolesWithoutFinalId } from "./semantic-registry.ts"
export type { SemanticRegistryRecord, SemanticRoleListing } from "./semantic-registry.ts"
export {
  JOORWEB_BASE_THEME_ID,
  defineTheme,
  generateThemeCss,
  joorwebBaseTheme,
  resolveTheme,
  themeCatalog,
  themeErrorReport,
  validateThemes,
} from "./theme.ts"
export type {
  ResolvedThemeToken,
  ThemeCatalog,
  ThemeDefinition,
  ThemeIssue,
  ThemeIssueCode,
  ThemeMapping,
  ThemeMetadata,
  ThemeReferenceRecord,
  ThemeResolution,
  ThemeSemanticRecord,
  ThemeValidationReport,
  ThemeValidationStatus,
  ThemeValueSource,
} from "./theme.ts"
