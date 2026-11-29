import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { tokensCss } from "./index.ts"
import { assertTokenGraph } from "./validate.ts"

const approvedHexes = ["#101B35", "#2563EB", "#06B6D4", "#F1F5F9", "#FFFFFF"] as const

for (const hex of approvedHexes) {
  if (!tokensCss.includes(hex)) {
    throw new Error(`CSS output is missing approved value ${hex}`)
  }
}

const forbidden = ["#112349", "#1B2834", "#F8FAFC", "#0F172A", "font-size", "box-shadow", "spacing"]
for (const item of forbidden) {
  if (tokensCss.includes(item)) {
    throw new Error(`CSS output includes unresolved material: ${item}`)
  }
}

if (!tokensCss.includes("/* reference */") || !tokensCss.includes("/* semantic */") || !tokensCss.includes("/* component */")) {
  throw new Error("CSS output is missing a token layer")
}

expectThrow(() =>
  assertTokenGraph([
    { layer: "semantic", name: "color.text.primary", alias: "color.text.inverse" },
    { layer: "semantic", name: "color.text.inverse", alias: "color.text.primary" },
  ]),
)

expectThrow(() =>
  assertTokenGraph([
    { layer: "reference", name: "ref.color.navy", value: "#101B35" },
    { layer: "component", name: "button.fill.primary", alias: "ref.color.navy" },
  ]),
)

const output = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "tokens.css")
mkdirSync(dirname(output), { recursive: true })
writeFileSync(output, tokensCss, "utf8")

function expectThrow(run: () => void): void {
  try {
    run()
  } catch {
    return
  }
  throw new Error("Expected token validation to reject an invalid graph")
}
