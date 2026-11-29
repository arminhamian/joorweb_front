import { tokenLayerOrder, type DesignToken, type TokenLayer } from "./tokens.ts"

export type { TokenLayer }
export { tokenLayerOrder }

/** Decision 03. Dot-separated source names. Not CSS custom property names. */
export type ReferenceTokenName = `ref.${string}.${string}`

/** Decision 03. `{family}.{role}.{variant}`. */
export type SemanticTokenName = `${string}.${string}.${string}`

/** Decision 03. `{component}.{property}.{variant}`. */
export type ComponentTokenName = `${string}.${string}.${string}`

export interface CssCustomPropertyDeclaration {
  name: `--${string}`
  value?: string
}

export interface CssCustomPropertiesByLayer {
  reference: readonly CssCustomPropertyDeclaration[]
  semantic: readonly CssCustomPropertyDeclaration[]
  component: readonly CssCustomPropertyDeclaration[]
}

const dashedIdent = /^--[A-Za-z_][A-Za-z0-9_-]*$/

/** CSS encoding of a Decision 03 id. The dotted id remains the token name. */
export function toCssCustomPropertyName(tokenName: string): `--${string}` {
  const name = `--${tokenName.replaceAll(".", "-")}`
  if (!dashedIdent.test(name)) {
    throw new Error(`Invalid CSS custom property name: ${name}`)
  }
  return name as `--${string}`
}

export function toCssCustomProperties(tokens: readonly DesignToken[]): CssCustomPropertiesByLayer {
  const layers: Record<TokenLayer, CssCustomPropertyDeclaration[]> = {
    reference: [],
    semantic: [],
    component: [],
  }
  for (const token of tokens) {
    const name = toCssCustomPropertyName(token.name)
    if (token.layer === "reference") {
      layers.reference.push({ name, value: token.value })
      continue
    }
    layers[token.layer].push({
      name,
      value: `var(${toCssCustomPropertyName(token.alias)})`,
    })
  }
  return layers
}

export function renderCssCustomProperties(layers: CssCustomPropertiesByLayer): string {
  const body = tokenLayerOrder
    .map((layer) => {
      const declarations = layers[layer].flatMap((entry) => {
        if (entry.value === undefined || entry.value.length === 0) return []
        if (!dashedIdent.test(entry.name)) {
          throw new Error(`Invalid CSS custom property name: ${entry.name}`)
        }
        return [`  ${entry.name}: ${entry.value};`]
      })
      return [`  /* ${layer} */`, ...declarations].join("\n")
    })
    .join("\n")

  return `:root {\n${body}\n}\n`
}
