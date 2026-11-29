import {
  defineTheme,
  generateThemeCss,
  joorwebBaseTheme,
  resolveTheme,
  semanticTokens,
  themeCatalog,
  themeErrorReport,
  validateThemes,
  type ThemeCatalog,
  type ThemeDefinition,
  type ThemeResolution,
} from "./index.ts"

const catalog = themeCatalog()

function check(name: string, condition: boolean): void {
  if (!condition) throw new Error(`Theme check failed: ${name}`)
}

function referenceValue(name: string, source: ThemeCatalog = catalog): string {
  const found = source.references.find((item) => item.name === name)
  if (found === undefined) throw new Error(`Theme check missing reference ${name}`)
  return found.value
}

function cssOf(themeId: string, themes: readonly ThemeDefinition[], source: ThemeCatalog = catalog): string {
  const css = generateThemeCss(themeId, themes, source)
  check(`${themeId} css has no var()`, !css.includes("var("))
  check(`${themeId} css has no reference id`, !css.includes("ref."))
  return css
}

function resolutionOf(themeId: string, themes: readonly ThemeDefinition[], source: ThemeCatalog = catalog): ThemeResolution {
  return resolveTheme(themeId, themes, source)
}

const navy = referenceValue("ref.color.navy")
const accent = referenceValue("ref.color.accent")
const white = referenceValue("ref.color.white")
const lightBackground = referenceValue("ref.color.light.background")

check("product semantic mappings stay empty", semanticTokens.length === 0)
check("base theme supplies no mappings", joorwebBaseTheme.mappings.length === 0)
check(
  "base does not map color.action.primary",
  !joorwebBaseTheme.mappings.some((mapping) => mapping.semantic === "color.action.primary"),
)
const baseResolution = resolutionOf(joorwebBaseTheme.id, [])
check("incomplete base theme", baseResolution.status === "incomplete")
check("base theme is not complete", baseResolution.status !== "complete")
check("base theme emits no css", cssOf(joorwebBaseTheme.id, []) === "")
check("base error report names incomplete", themeErrorReport(baseResolution).startsWith("joorweb: incomplete"))

const solo = defineTheme({
  id: "solo",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const soloResolution = resolutionOf("solo", [solo])
check("no parent chain", soloResolution.chain.join(" -> ") === "solo -> joorweb")
check("no parent source", soloResolution.resolved[0]?.source === "self")
check("no parent status", soloResolution.status === "complete")
check("no parent value", soloResolution.resolved[0]?.value === navy)
check("no parent selector", cssOf("solo", [solo]).startsWith('[data-theme="solo"]'))

const elder = defineTheme({
  id: "elder",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const junior = defineTheme({
  id: "junior",
  parent: "elder",
  mappings: [],
})
const oneParent = resolutionOf("junior", [elder, junior])
check("one parent chain", oneParent.chain.join(" -> ") === "junior -> elder -> joorweb")
check("one parent id", junior.parent === "elder")
check("parent fallback source", oneParent.resolved[0]?.source === "parent")
check("parent fallback theme", oneParent.resolved[0]?.definedOn === "elder")
check("parent fallback value", oneParent.resolved[0]?.value === navy)
check("parent fallback css", cssOf("junior", [elder, junior]).includes(navy))

const top = defineTheme({
  id: "top",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.white" }],
})
const mid = defineTheme({ id: "mid", parent: "top", mappings: [] })
const low = defineTheme({ id: "low", parent: "mid", mappings: [] })
const multi = resolutionOf("low", [top, mid, low])
check("multi-level chain", multi.chain.join(" -> ") === "low -> mid -> top -> joorweb")
check("multi-level source", multi.resolved[0]?.definedOn === "top")
check("multi-level value", multi.resolved[0]?.value === white)

const overrideParent = defineTheme({
  id: "override-parent",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const overrideChild = defineTheme({
  id: "override-child",
  parent: "override-parent",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.accent" }],
})
const override = resolutionOf("override-child", [overrideParent, overrideChild])
const overrideCss = cssOf("override-child", [overrideParent, overrideChild])
check("child override source", override.resolved[0]?.source === "self")
check("child override value", override.resolved[0]?.value === accent)
check("child override keeps its value", overrideCss.includes(accent))
check("child override drops the parent value", !overrideCss.includes(navy))

const suppliedBase = defineTheme({
  id: "joorweb",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.white" }],
})
const baseTop = defineTheme({ id: "base-top", mappings: [] })
const baseMid = defineTheme({ id: "base-mid", parent: "base-top", mappings: [] })
const baseLow = defineTheme({ id: "base-low", parent: "base-mid", mappings: [] })
const baseThemes = [suppliedBase, baseTop, baseMid, baseLow]
const baseFallback = resolutionOf("base-low", baseThemes)
const baseCss = cssOf("joorweb", baseThemes)
const baseLowCss = cssOf("base-low", baseThemes)
check("base fallback source", baseFallback.resolved[0]?.source === "base")
check("base fallback defined on joorweb", baseFallback.resolved[0]?.definedOn === "joorweb")
check("base fallback value", baseFallback.resolved[0]?.value === white)
check("base selector stays :root", baseCss.startsWith(":root {"))
check("child selector is data-theme", baseLowCss.startsWith('[data-theme="base-low"]'))
check("shipped base was not mutated", joorwebBaseTheme.mappings.length === 0)

const cycleA = defineTheme({
  id: "cycle-a",
  parent: "cycle-b",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const cycleB = defineTheme({
  id: "cycle-b",
  parent: "cycle-a",
  mappings: [],
})
const cycle = resolutionOf("cycle-a", [cycleA, cycleB])
check("cycle status", cycle.status === "invalid")
check("cycle path", cycle.issues.some((issue) => issue.code === "cycle" && issue.path.join(" -> ") === "cycle-a -> cycle-b -> cycle-a"))
check("cycle emits no css", cssOf("cycle-a", [cycleA, cycleB]) === "")
check("cycle report", themeErrorReport(cycle).includes("cycle: cycle-a -> cycle-b -> cycle-a"))

const missingParent = defineTheme({
  id: "orphan",
  parent: "absent",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const missingParentResolution = resolutionOf("orphan", [missingParent])
check("missing parent status", missingParentResolution.status === "invalid")
check(
  "missing parent path",
  missingParentResolution.issues.some((issue) => issue.code === "missing-parent" && issue.path.join(" -> ") === "orphan -> absent"),
)
check("missing parent emits no css", cssOf("orphan", [missingParent]) === "")

const missingSemantic = defineTheme({
  id: "unknown-role",
  mappings: [{ semantic: "color.text.unknown", reference: "ref.color.navy" }],
})
const missingSemanticResolution = resolutionOf("unknown-role", [missingSemantic])
check("missing semantic status", missingSemanticResolution.status === "invalid")
check(
  "missing semantic code",
  missingSemanticResolution.issues.some((issue) => issue.code === "missing-semantic" && issue.path.includes("color.text.unknown")),
)
check("missing semantic emits no css", cssOf("unknown-role", [missingSemantic]) === "")

const missingReference = defineTheme({
  id: "unknown-ref",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.not-in-catalog" }],
})
const missingReferenceResolution = resolutionOf("unknown-ref", [missingReference])
check("missing reference status", missingReferenceResolution.status === "invalid")
check(
  "missing reference code",
  missingReferenceResolution.issues.some((issue) => issue.code === "missing-reference"),
)
check("missing reference emits no css", cssOf("unknown-ref", [missingReference]) === "")

const spacingCatalog: ThemeCatalog = {
  semantics: catalog.semantics,
  references: [...catalog.references, { name: "ref.spacing.fixture", family: "spacing", value: "0" }],
}
const mismatched = defineTheme({
  id: "mismatched",
  mappings: [{ semantic: "color.text.primary", reference: "ref.spacing.fixture" }],
})
const mismatch = resolutionOf("mismatched", [mismatched], spacingCatalog)
check("type mismatch status", mismatch.status === "invalid")
check("type mismatch code", mismatch.issues.some((issue) => issue.code === "type-mismatch"))
check("type mismatch emits no css", generateThemeCss("mismatched", [mismatched], spacingCatalog) === "")

const invalidMapping = defineTheme({
  id: "raw-color",
  mappings: [
    { semantic: "color.text.primary", reference: "#2563EB" },
    { semantic: "color.text.secondary", reference: "ref.color.white" },
  ],
})
const validNeighbor = defineTheme({
  id: "neighbor",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const invalidResolution = resolutionOf("raw-color", [invalidMapping, validNeighbor])
check("invalid mapping status", invalidResolution.status === "invalid")
check("invalid mapping code", invalidResolution.issues.some((issue) => issue.code === "invalid-mapping"))
check("invalid mapping emits no css", cssOf("raw-color", [invalidMapping, validNeighbor]) === "")
check("invalid theme does not suppress another theme", cssOf("neighbor", [invalidMapping, validNeighbor]).includes(navy))

const holder = defineTheme({
  id: "holder",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const blank = defineTheme({
  id: "blank",
  parent: "holder",
  mappings: [{ semantic: "color.text.primary" }],
})
const incomplete = resolutionOf("blank", [holder, blank])
const incompleteCss = cssOf("blank", [holder, blank])
check("incomplete status", incomplete.status === "incomplete")
check("incomplete is not complete", incomplete.status !== "complete")
check("incomplete code", incomplete.issues.some((issue) => issue.code === "incomplete-mapping"))
check("incomplete does not inherit a fallback", incompleteCss === "")
check("incomplete report", themeErrorReport(incomplete).includes("blank: incomplete"))

const ordered = defineTheme({
  id: "ordered",
  metadata: { title: "Ordered" },
  mappings: [
    { semantic: "color.text.secondary", reference: "ref.color.white" },
    { semantic: "color.surface.default", reference: "ref.color.light.background" },
    { semantic: "color.text.primary", reference: "ref.color.navy" },
  ],
})
const orderedFirst = cssOf("ordered", [ordered])
const orderedSecond = cssOf("ordered", [ordered])
check("deterministic css", orderedFirst === orderedSecond)
check(
  "deterministic property order",
  orderedFirst.indexOf("--color-surface-default") < orderedFirst.indexOf("--color-text-primary") &&
    orderedFirst.indexOf("--color-text-primary") < orderedFirst.indexOf("--color-text-secondary"),
)
check("light background mapping is explicit", orderedFirst.includes(lightBackground))

const dawn = defineTheme({
  id: "dawn",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const dusk = defineTheme({
  id: "dusk",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.white" }],
})
const dawnCss = cssOf("dawn", [dawn, dusk])
const duskCss = cssOf("dusk", [dawn, dusk])
check("two themes share one semantic variable", dawnCss.includes("--color-text-primary") && duskCss.includes("--color-text-primary"))
check("two themes emit different values", dawnCss.includes(navy) && !dawnCss.includes(white) && duskCss.includes(white) && !duskCss.includes(navy))
check("two themes are separate blocks", dawnCss !== duskCss)
const validated = validateThemes([dawn, dusk])
check("validate agrees with resolve", validated.results[0]?.status === "complete" && validated.results[1]?.status === "complete")
check(
  "validate matches resolve",
  themeErrorReport(validated.results[0]!) === themeErrorReport(resolutionOf("dawn", [dawn, dusk])),
)

const authored = [{ semantic: "color.text.primary", reference: "ref.color.navy" }]
const copied = defineTheme({ id: "copied", mappings: authored })
authored.push({ semantic: "color.text.secondary", reference: "ref.color.white" })
check("define copies mappings", copied.mappings.length === 1)
