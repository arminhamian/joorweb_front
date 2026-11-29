import type { DesignToken } from "./tokens.ts"

export interface TokenAliasRecord {
  readonly layer: "reference" | "semantic" | "component"
  readonly name: string
  readonly value?: string
  readonly alias?: string
}

const layerRank = {
  reference: 0,
  semantic: 1,
  component: 2,
} as const

export function assertTokenGraph(tokens: readonly TokenAliasRecord[]): void {
  const byName = new Map<string, TokenAliasRecord>()
  for (const token of tokens) {
    if (byName.has(token.name)) {
      throw new Error(`Duplicate token: ${token.name}`)
    }
    byName.set(token.name, token)
    if (token.layer === "reference") {
      if (token.alias !== undefined) {
        throw new Error(`Reference token cannot alias another token: ${token.name}`)
      }
      if (token.value === undefined || token.value.length === 0) {
        throw new Error(`Reference token is missing a raw value: ${token.name}`)
      }
      continue
    }
    if (token.alias === undefined || token.alias.length === 0) {
      throw new Error(`Token is missing an alias: ${token.name}`)
    }
  }

  for (const token of tokens) {
    if (token.layer === "reference" || token.alias === undefined) continue
    const target = byName.get(token.alias)
    if (!target) {
      throw new Error(`Missing alias target: ${token.name} -> ${token.alias}`)
    }
    if (layerRank[target.layer] > layerRank[token.layer]) {
      throw new Error(
        `Token depends against the reference -> semantic -> component direction: ${token.name} -> ${token.alias}`,
      )
    }
    if (token.layer === "component" && target.layer === "reference") {
      throw new Error(`Component token consumes a reference token: ${token.name} -> ${token.alias}`)
    }
    if (token.layer === "component" && target.layer === "component") {
      throw new Error(`Component token consumes another component token: ${token.name} -> ${token.alias}`)
    }
  }

  const state = new Map<string, "visiting" | "done">()
  const visit = (name: string, trail: readonly string[]): void => {
    const mark = state.get(name)
    if (mark === "done") return
    if (mark === "visiting") {
      throw new Error(`Circular token reference: ${[...trail, name].join(" -> ")}`)
    }
    state.set(name, "visiting")
    const token = byName.get(name)
    if (token?.alias !== undefined) {
      visit(token.alias, [...trail, name])
    }
    state.set(name, "done")
  }

  for (const token of tokens) visit(token.name, [])
}

export function assertDesignTokens(tokens: readonly DesignToken[]): void {
  assertTokenGraph(tokens)
}
