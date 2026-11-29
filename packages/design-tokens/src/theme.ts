import { toCssCustomPropertyName } from "./css-custom-properties.ts"
import { semanticRegistry } from "./semantic-registry.ts"
import { referenceColorTokens } from "./tokens.ts"

/** Decision 10 names this base. It is not a light, dark, or customer theme. */
export const JOORWEB_BASE_THEME_ID = "joorweb"

const THEME_ID_PATTERN = /^[a-z][a-z0-9-]*$/
const SEMANTIC_ID_PATTERN = /^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/
const REFERENCE_ID_PATTERN = /^ref\.[a-z][a-z0-9-]*(?:\.[a-z0-9-]+)+$/

export interface ThemeMetadata {
  readonly title?: string
  readonly description?: string
}

export interface ThemeMapping {
  readonly semantic: string
  readonly reference?: string
}

export interface ThemeDefinition {
  readonly id: string
  readonly metadata?: ThemeMetadata
  readonly parent?: string
  readonly mappings: readonly ThemeMapping[]
}

export interface ThemeSemanticRecord {
  readonly name: string
  readonly family: string
}

export interface ThemeReferenceRecord {
  readonly name: string
  readonly family: string
  readonly value: string
}

export interface ThemeCatalog {
  readonly semantics: readonly ThemeSemanticRecord[]
  readonly references: readonly ThemeReferenceRecord[]
}

export type ThemeValidationStatus = "complete" | "incomplete" | "invalid"

export type ThemeIssueCode =
  | "invalid-identity"
  | "duplicate-theme"
  | "duplicate-mapping"
  | "cycle"
  | "missing-parent"
  | "missing-semantic"
  | "missing-reference"
  | "type-mismatch"
  | "invalid-mapping"
  | "incomplete-mapping"
  | "incomplete-theme"

export interface ThemeIssue {
  readonly level: "invalid" | "incomplete"
  readonly code: ThemeIssueCode
  readonly path: readonly string[]
  readonly message: string
}

export type ThemeValueSource = "self" | "parent" | "base"

export interface ResolvedThemeToken {
  readonly semantic: string
  readonly reference: string
  readonly value: string
  readonly definedOn: string
  readonly source: ThemeValueSource
}

export interface ThemeResolution {
  readonly themeId: string
  readonly status: ThemeValidationStatus
  readonly chain: readonly string[]
  readonly issues: readonly ThemeIssue[]
  readonly resolved: readonly ResolvedThemeToken[]
}

export interface ThemeValidationReport {
  readonly results: readonly ThemeResolution[]
}

export const joorwebBaseTheme: ThemeDefinition = {
  id: JOORWEB_BASE_THEME_ID,
  metadata: {
    title: "Joorweb base",
    description:
      "No semantic-to-reference mapping is supplied. Decision 52 is not classified. Unmapped tokens emit no value.",
  },
  mappings: [],
}

export function themeCatalog(): ThemeCatalog {
  return {
    semantics: semanticRegistry.map((record) => ({ name: record.id, family: record.family })),
    references: referenceColorTokens.map((token) => ({
      name: token.name,
      family: "color",
      value: token.value,
    })),
  }
}

export function defineTheme(input: ThemeDefinition): ThemeDefinition {
  const mappings = input.mappings.map((mapping) =>
    mapping.reference === undefined
      ? { semantic: mapping.semantic }
      : { semantic: mapping.semantic, reference: mapping.reference },
  )
  const metadata = copyMetadata(input.metadata)
  if (input.parent === undefined && metadata === undefined) {
    return { id: input.id, mappings }
  }
  if (input.parent === undefined) {
    return { id: input.id, metadata, mappings }
  }
  if (metadata === undefined) {
    return { id: input.id, parent: input.parent, mappings }
  }
  return { id: input.id, metadata, parent: input.parent, mappings }
}

export function validateThemes(
  themes: readonly ThemeDefinition[],
  catalog: ThemeCatalog = themeCatalog(),
): ThemeValidationReport {
  return {
    results: themes.map((theme) => resolveTheme(theme.id, themes, catalog)),
  }
}

export function resolveTheme(
  themeId: string,
  themes: readonly ThemeDefinition[],
  catalog: ThemeCatalog = themeCatalog(),
): ThemeResolution {
  const indexed = indexThemes(themes)
  const chainResult = inheritanceChain(themeId, indexed)
  const issues = [...chainResult.issues]
  const resolved: ResolvedThemeToken[] = []

  if (chainResult.chain.length > 0) {
    const walked = resolveMappings(themeId, chainResult.chain, indexed.themes, catalog)
    issues.push(...walked.issues)
    resolved.push(...walked.resolved)
  } else {
    const own = indexed.themes.get(themeId)
    if (own) issues.push(...inspectOwnMappings(themeId, own.mappings, catalog))
  }

  if (
    !issues.some((issue) => issue.level === "invalid" || issue.level === "incomplete") &&
    resolved.length === 0
  ) {
    issues.push({
      level: "incomplete",
      code: "incomplete-theme",
      path: [themeId],
      message: "No semantic mapping resolved. Tokens that were not supplied emit no value.",
    })
  }

  const status = themeStatus(issues)
  return {
    themeId,
    status,
    chain: chainResult.chain,
    issues,
    resolved: status === "invalid" ? [] : resolved,
  }
}

export function generateThemeCss(
  themeId: string,
  themes: readonly ThemeDefinition[],
  catalog: ThemeCatalog = themeCatalog(),
): string {
  const resolution = resolveTheme(themeId, themes, catalog)
  if (resolution.status === "invalid" || resolution.resolved.length === 0) return ""
  const selector = themeId === JOORWEB_BASE_THEME_ID ? ":root" : `[data-theme="${themeId}"]`
  const declarations = resolution.resolved
    .slice()
    .sort((left, right) => compareText(left.semantic, right.semantic))
    .map((token) => `  ${toCssCustomPropertyName(token.semantic)}: ${token.value};`)
  return `${selector} {\n${declarations.join("\n")}\n}\n`
}

export function themeErrorReport(resolution: ThemeResolution): string {
  const lines = [`${resolution.themeId}: ${resolution.status}`]
  for (const issue of resolution.issues) {
    lines.push(`${issue.code}: ${issue.path.join(" -> ")}`)
  }
  return lines.join("\n")
}

function copyMetadata(metadata: ThemeMetadata | undefined): ThemeMetadata | undefined {
  if (metadata === undefined) return undefined
  if (metadata.title === undefined && metadata.description === undefined) return undefined
  if (metadata.title === undefined) return { description: metadata.description }
  if (metadata.description === undefined) return { title: metadata.title }
  return { title: metadata.title, description: metadata.description }
}

interface ThemeIndex {
  readonly themes: ReadonlyMap<string, ThemeDefinition>
  readonly duplicates: ReadonlySet<string>
}

function indexThemes(themes: readonly ThemeDefinition[]): ThemeIndex {
  const map = new Map<string, ThemeDefinition>()
  map.set(JOORWEB_BASE_THEME_ID, joorwebBaseTheme)
  const seen = new Set<string>()
  const duplicates = new Set<string>()
  for (const theme of themes) {
    if (seen.has(theme.id)) duplicates.add(theme.id)
    seen.add(theme.id)
    map.set(theme.id, theme)
  }
  return { themes: map, duplicates }
}

interface ChainResult {
  readonly chain: readonly string[]
  readonly issues: readonly ThemeIssue[]
}

function inheritanceChain(themeId: string, indexed: ThemeIndex): ChainResult {
  if (!THEME_ID_PATTERN.test(themeId) || !indexed.themes.has(themeId)) {
    return {
      chain: [],
      issues: [
        {
          level: "invalid",
          code: "invalid-identity",
          path: [themeId],
          message: `Theme "${themeId}" is not a defined theme id.`,
        },
      ],
    }
  }
  if (indexed.duplicates.has(themeId)) {
    return {
      chain: [],
      issues: [
        {
          level: "invalid",
          code: "duplicate-theme",
          path: [themeId],
          message: `Theme "${themeId}" is defined more than once.`,
        },
      ],
    }
  }

  const chain: string[] = []
  const seen = new Set<string>()
  let current: string | undefined = themeId
  while (current !== undefined) {
    if (seen.has(current)) {
      const start = chain.indexOf(current)
      const cycle = [...chain.slice(start), current]
      return {
        chain: [],
        issues: [
          {
            level: "invalid",
            code: "cycle",
            path: cycle,
            message: `Theme inheritance cycles at ${cycle.join(" -> ")}.`,
          },
        ],
      }
    }
    const theme = indexed.themes.get(current)
    if (theme === undefined) {
      return {
        chain: [],
        issues: [
          {
            level: "invalid",
            code: "missing-parent",
            path: [...chain, current],
            message: `Parent theme "${current}" is not defined.`,
          },
        ],
      }
    }
    if (!THEME_ID_PATTERN.test(theme.id)) {
      return {
        chain: [],
        issues: [
          {
            level: "invalid",
            code: "invalid-identity",
            path: [...chain, theme.id],
            message: `Theme id "${theme.id}" is not a lowercase identifier.`,
          },
        ],
      }
    }
    seen.add(current)
    chain.push(current)
    if (theme.parent === undefined) {
      if (theme.id !== JOORWEB_BASE_THEME_ID && !chain.includes(JOORWEB_BASE_THEME_ID)) {
        chain.push(JOORWEB_BASE_THEME_ID)
      }
      return { chain, issues: [] }
    }
    if (theme.parent.length === 0) {
      return {
        chain: [],
        issues: [
          {
            level: "invalid",
            code: "missing-parent",
            path: [...chain, theme.parent],
            message: `Theme "${theme.id}" names a parent that was not supplied.`,
          },
        ],
      }
    }
    if (indexed.duplicates.has(theme.parent)) {
      return {
        chain: [],
        issues: [
          {
            level: "invalid",
            code: "duplicate-theme",
            path: [...chain, theme.parent],
            message: `Parent theme "${theme.parent}" is defined more than once.`,
          },
        ],
      }
    }
    current = theme.parent
  }
  return { chain, issues: [] }
}

interface MappingWalk {
  readonly issues: readonly ThemeIssue[]
  readonly resolved: readonly ResolvedThemeToken[]
}

function resolveMappings(
  themeId: string,
  chain: readonly string[],
  themes: ReadonlyMap<string, ThemeDefinition>,
  catalog: ThemeCatalog,
): MappingWalk {
  const issues: ThemeIssue[] = []
  const resolved: ResolvedThemeToken[] = []
  const claimed = new Set<string>()

  for (const definedOn of chain) {
    const theme = themes.get(definedOn)
    if (theme === undefined) continue
    const groups = groupMappings(theme.mappings)
    for (const [semantic, entries] of groups) {
      if (claimed.has(semantic)) continue
      claimed.add(semantic)
      const path = definedOn === themeId ? [themeId, semantic] : [themeId, definedOn, semantic]
      if (entries.length > 1) {
        issues.push({
          level: "invalid",
          code: "duplicate-mapping",
          path,
          message: `${semantic} is mapped more than once on ${definedOn}.`,
        })
        continue
      }
      const outcome = evaluateMapping(path, entries[0], catalog)
      if (outcome.issue) issues.push(outcome.issue)
      if (outcome.reference && outcome.value) {
        resolved.push({
          semantic,
          reference: outcome.reference,
          value: outcome.value,
          definedOn,
          source: sourceOf(definedOn, themeId),
        })
      }
    }
  }

  return { issues, resolved }
}

function inspectOwnMappings(
  themeId: string,
  mappings: readonly ThemeMapping[],
  catalog: ThemeCatalog,
): readonly ThemeIssue[] {
  const issues: ThemeIssue[] = []
  const groups = groupMappings(mappings)
  for (const [semantic, entries] of groups) {
    const path = [themeId, semantic]
    if (entries.length > 1) {
      issues.push({
        level: "invalid",
        code: "duplicate-mapping",
        path,
        message: `${semantic} is mapped more than once on ${themeId}.`,
      })
      continue
    }
    const outcome = evaluateMapping(path, entries[0], catalog)
    if (outcome.issue) issues.push(outcome.issue)
  }
  return issues
}

interface MappingOutcome {
  readonly issue?: ThemeIssue
  readonly reference?: string
  readonly value?: string
}

function evaluateMapping(
  path: readonly string[],
  mapping: ThemeMapping | undefined,
  catalog: ThemeCatalog,
): MappingOutcome {
  if (mapping === undefined) return {}
  const semantic = mapping.semantic
  if (!SEMANTIC_ID_PATTERN.test(semantic)) {
    return {
      issue: {
        level: "invalid",
        code: "invalid-mapping",
        path,
        message: `"${semantic}" is not a semantic token id.`,
      },
    }
  }
  const semanticRecord = catalog.semantics.find((item) => item.name === semantic)
  if (semanticRecord === undefined) {
    return {
      issue: {
        level: "invalid",
        code: "missing-semantic",
        path,
        message: `${semantic} is not in the semantic catalog.`,
      },
    }
  }
  if (mapping.reference === undefined || mapping.reference.length === 0) {
    return {
      issue: {
        level: "incomplete",
        code: "incomplete-mapping",
        path,
        message: `${semantic} has no reference token.`,
      },
    }
  }
  const referenceName = mapping.reference
  if (!REFERENCE_ID_PATTERN.test(referenceName)) {
    return {
      issue: {
        level: "invalid",
        code: "invalid-mapping",
        path: [...path, referenceName],
        message: `${semantic} maps to "${referenceName}", which is not a reference token id.`,
      },
    }
  }
  const reference = catalog.references.find((item) => item.name === referenceName)
  if (reference === undefined) {
    return {
      issue: {
        level: "invalid",
        code: "missing-reference",
        path: [...path, referenceName],
        message: `${semantic} maps to ${referenceName}, which is not in the reference catalog.`,
      },
    }
  }
  if (reference.family !== semanticRecord.family) {
    return {
      issue: {
        level: "invalid",
        code: "type-mismatch",
        path: [...path, referenceName],
        message: `${semantic} is ${semanticRecord.family} and ${referenceName} is ${reference.family}.`,
      },
    }
  }
  if (!isEmitableValue(reference.value)) {
    return {
      issue: {
        level: "invalid",
        code: "invalid-mapping",
        path: [...path, referenceName],
        message: `${referenceName} has a value that cannot be emitted as a custom property.`,
      },
    }
  }
  return { reference: reference.name, value: reference.value }
}

function groupMappings(mappings: readonly ThemeMapping[]): Map<string, ThemeMapping[]> {
  const groups = new Map<string, ThemeMapping[]>()
  for (const mapping of mappings) {
    const existing = groups.get(mapping.semantic)
    if (existing) existing.push(mapping)
    else groups.set(mapping.semantic, [mapping])
  }
  return groups
}

function sourceOf(definedOn: string, themeId: string): ThemeValueSource {
  if (definedOn === themeId) return "self"
  if (definedOn === JOORWEB_BASE_THEME_ID) return "base"
  return "parent"
}

function themeStatus(issues: readonly ThemeIssue[]): ThemeValidationStatus {
  if (issues.some((issue) => issue.level === "invalid")) return "invalid"
  if (issues.some((issue) => issue.level === "incomplete")) return "incomplete"
  return "complete"
}

function isEmitableValue(value: string): boolean {
  return value.length > 0 && !/[\n\r;{}]|var\s*\(/i.test(value)
}

function compareText(left: string, right: string): number {
  if (left < right) return -1
  if (left > right) return 1
  return 0
}
