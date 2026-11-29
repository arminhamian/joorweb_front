import { toCssCustomPropertyName } from "./css-custom-properties.ts"
import {
  componentTokens,
  defineTheme,
  generateThemeCss,
  resolveTheme,
  semanticRegistry,
  semanticRolesWithoutFinalId,
  semanticTokens,
  themeCatalog,
  tokensCss,
  type ThemeCatalog,
} from "./index.ts"

function check(name: string, condition: boolean): void {
  if (!condition) throw new Error(`Registry check failed: ${name}`)
}

const registeredIds = new Set(semanticRegistry.map((record) => record.id))

check("registered semantic token count", semanticRegistry.length === 28)
check("mapped semantic alias list stays empty", semanticTokens.length === 0)
check("no component tokens", componentTokens.length === 0)

for (const record of semanticRegistry) {
  check(`${record.id} family`, record.family === "color")
  check(`${record.id} value type`, record.valueType === "color")
  check(`${record.id} id shape`, record.id === `color.${record.role}.${record.variant}`)
  check(`${record.id} mapping missing`, record.mapping === null)
  check(`${record.id} value missing`, record.value === null)
  check(`${record.id} status missing`, record.status === "missing")
  check(`${record.id} not emitted`, !tokensCss.includes(toCssCustomPropertyName(record.id)))
}

check(
  "color.action.primary is not mapped to ref.color.primary",
  semanticRegistry.every((record) => record.mapping === null) &&
    !semanticRegistry.some((record) => record.id === "color.action.primary" && record.mapping !== null),
)

const roleFamilies = new Set(semanticRolesWithoutFinalId.map((listing) => listing.family))
for (const family of ["typography", "spacing", "sizing", "radius", "border", "shadow", "opacity", "motion", "z-index"]) {
  check(`${family} roles are listed`, roleFamilies.has(family as "typography"))
}

for (const listing of semanticRolesWithoutFinalId) {
  for (const role of listing.roles) {
    check(`${listing.family} role ${role} is not a final id`, !registeredIds.has(role as never))
  }
}

check("radius surface.default was not promoted", !registeredIds.has("surface.default" as never))
check("typography display was not promoted", !tokensCss.includes("--typography-"))
check("catalog css has an empty semantic section", tokensCss.includes("/* semantic */\n  /* component */"))

const catalog = themeCatalog()
check("theme catalog uses the registry", catalog.semantics.length === semanticRegistry.length)
check(
  "theme catalog family stays color",
  catalog.semantics.every((record) => record.family === "color"),
)

const unknown = resolveTheme("unknown-id", [
  defineTheme({
    id: "unknown-id",
    mappings: [{ semantic: "color.text.unknown", reference: "ref.color.navy" }],
  }),
])
check("unknown semantic id is rejected", unknown.status === "invalid" && unknown.issues.some((issue) => issue.code === "missing-semantic"))
check("unknown semantic id emits no css", generateThemeCss("unknown-id", [
  defineTheme({
    id: "unknown-id",
    mappings: [{ semantic: "color.text.unknown", reference: "ref.color.navy" }],
  }),
]) === "")

const missingReference = resolveTheme("missing-ref", [
  defineTheme({
    id: "missing-ref",
    mappings: [{ semantic: "color.text.primary", reference: "ref.color.not-in-catalog" }],
  }),
])
check("missing reference is rejected", missingReference.issues.some((issue) => issue.code === "missing-reference"))
check("missing reference emits no css", generateThemeCss("missing-ref", [
  defineTheme({
    id: "missing-ref",
    mappings: [{ semantic: "color.text.primary", reference: "ref.color.not-in-catalog" }],
  }),
]) === "")

const spacingCatalog: ThemeCatalog = {
  semantics: catalog.semantics,
  references: [...catalog.references, { name: "ref.spacing.fixture", family: "spacing", value: "0" }],
}
const mismatchTheme = [
  defineTheme({
    id: "mismatch",
    mappings: [{ semantic: "color.text.primary", reference: "ref.spacing.fixture" }],
  }),
]
const mismatch = resolveTheme("mismatch", mismatchTheme, spacingCatalog)
check("type mismatch is rejected", mismatch.issues.some((issue) => issue.code === "type-mismatch"))
check("type mismatch emits no css", generateThemeCss("mismatch", mismatchTheme, spacingCatalog) === "")

const missingMapping = resolveTheme("gap", [
  defineTheme({ id: "gap", mappings: [{ semantic: "color.text.primary" }] }),
])
const invalidMapping = resolveTheme("raw", [
  defineTheme({ id: "raw", mappings: [{ semantic: "color.text.primary", reference: "#2563EB" }] }),
])
check("missing mapping stays incomplete", missingMapping.status === "incomplete" && missingMapping.issues.some((issue) => issue.code === "incomplete-mapping"))
check("invalid mapping stays invalid", invalidMapping.status === "invalid" && invalidMapping.issues.some((issue) => issue.code === "invalid-mapping"))
check(
  "missing mapping is not invalid mapping",
  missingMapping.issues.every((issue) => issue.code !== "invalid-mapping") &&
    invalidMapping.issues.every((issue) => issue.code !== "incomplete-mapping"),
)
check("missing mapping emits no css", generateThemeCss("gap", [defineTheme({ id: "gap", mappings: [{ semantic: "color.text.primary" }] })]) === "")
check("invalid mapping emits no css", generateThemeCss("raw", [defineTheme({ id: "raw", mappings: [{ semantic: "color.text.primary", reference: "#2563EB" }] })]) === "")

const dawn = defineTheme({
  id: "dawn",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.navy" }],
})
const dusk = defineTheme({
  id: "dusk",
  mappings: [{ semantic: "color.text.primary", reference: "ref.color.white" }],
})
const navy = catalog.references.find((item) => item.name === "ref.color.navy")?.value
const white = catalog.references.find((item) => item.name === "ref.color.white")?.value
const dawnCss = generateThemeCss("dawn", [dawn, dusk])
const duskCss = generateThemeCss("dusk", [dawn, dusk])
check("dawn dusk still resolve", navy !== undefined && white !== undefined)
check("dawn emits navy", dawnCss.includes("--color-text-primary") && dawnCss.includes(navy ?? ""))
check("dusk emits white", duskCss.includes("--color-text-primary") && duskCss.includes(white ?? ""))
check("dawn and dusk differ", dawnCss !== duskCss && !dawnCss.includes(white ?? "\0") && !duskCss.includes(navy ?? "\0"))
