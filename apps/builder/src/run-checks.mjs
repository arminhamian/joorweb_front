import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const srcDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(srcDir, "..", "..", "..")
const pnpmDir = join(repoRoot, "node_modules", ".pnpm")
const match = readdirSync(pnpmDir).find((name) => name.startsWith("rolldown@"))
if (!match) throw new Error("rolldown is not installed")
const { rolldown } = await import(pathToFileURL(join(pnpmDir, match, "node_modules", "rolldown", "dist", "index.mjs")).href)

const bundle = await rolldown({
  input: join(srcDir, "checks.ts"),
  platform: "node",
  external: ["react", "react-dom", "react-dom/server", "react/jsx-runtime", "react/jsx-dev-runtime"],
})
const generated = await bundle.generate({ format: "esm" })
await bundle.close()
const chunk = generated.output.find((item) => item.type === "chunk" && item.isEntry)
if (!chunk || chunk.type !== "chunk") throw new Error("builder checks bundle has no entry")
const outFile = join(srcDir, "..", ".checks-bundle.mjs")
writeFileSync(outFile, chunk.code)
try {
  const { runChecks } = await import(pathToFileURL(outFile).href)
  runChecks()
  const paint = /#[0-9a-fA-F]{3,8}\b|\d+px\b|font-size\s*:|border-radius\s*:|box-shadow\s*:/
  walk(srcDir, (file) => {
    if (!file.endsWith(".tsx") && !file.endsWith(".ts")) return
    const source = readFileSync(file, "utf8")
    if (paint.test(source)) throw new Error(`builder paint in ${relative(srcDir, file)}`)
    if (source.includes("lucide-react")) throw new Error(`lucide import in ${relative(srcDir, file)}`)
  })
  console.log("builder checks passed")
} finally {
  rmSync(outFile, { force: true })
}

function walk(dir, visit) {
  for (const entry of readdirSync(dir)) {
    const file = join(dir, entry)
    if (statSync(file).isDirectory()) walk(file, visit)
    else visit(file)
  }
}
