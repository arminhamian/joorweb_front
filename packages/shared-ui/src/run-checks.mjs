import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { pathToFileURL, fileURLToPath } from "node:url"

const srcDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(srcDir, "..", "..", "..")
const rolldownPath = findRolldown(repoRoot)
const { rolldown } = await import(pathToFileURL(rolldownPath).href)

const bundle = await rolldown({
  input: join(srcDir, "checks.ts"),
  platform: "node",
  external: ["react", "react-dom", "react-dom/server", "react/jsx-runtime", "react/jsx-dev-runtime"],
  plugins: [
    {
      name: "css-empty",
      resolveId(source) {
        if (source.endsWith(".css")) return { id: `${source}.js`, moduleSideEffects: false }
      },
      load(id) {
        if (id.endsWith(".css.js")) return "export {}"
      },
    },
  ],
})

const generated = await bundle.generate({ format: "esm" })
await bundle.close()
const chunk = generated.output.find((item) => item.type === "chunk" && item.isEntry)
if (!chunk || chunk.type !== "chunk") throw new Error("checks bundle has no entry")

const outFile = join(srcDir, "..", ".checks-bundle.mjs")
writeFileSync(outFile, chunk.code)
try {
  const { runChecks } = await import(pathToFileURL(outFile).href)
  runChecks()
  scanSources(srcDir)
  console.log("shared-ui checks passed")
} finally {
  rmSync(outFile, { force: true })
}

function findRolldown(root) {
  const pnpmDir = join(root, "node_modules", ".pnpm")
  const match = readdirSync(pnpmDir).find((name) => name.startsWith("rolldown@"))
  if (!match) throw new Error("rolldown is not installed")
  return join(pnpmDir, match, "node_modules", "rolldown", "dist", "index.mjs")
}

function scanSources(dir) {
  const cssFiles = []
  const sourceFiles = []
  walk(join(dir, "components"), cssFiles, sourceFiles)
  for (const file of cssFiles) {
    const rel = relative(dir, file).replaceAll("\\", "/")
    if (rel !== "components/spinner/Spinner.css") throw new Error(`shared stylesheet remains: ${rel}`)
    const css = readFileSync(file, "utf8")
    if (/color\s*:|background|border|radius|shadow|font|padding|margin|width|height|px|#[0-9a-fA-F]/.test(css)) {
      throw new Error("spinner stylesheet paints a look")
    }
    if (!css.includes("prefers-reduced-motion") || !css.includes("animation-name: none")) {
      throw new Error("spinner must honor reduced motion")
    }
  }
  const tabs = readFileSync(join(dir, "components", "tabs", "Tabs.tsx"), "utf8")
  if (!tabs.includes("ArrowRight") || !tabs.includes("Home") || !tabs.includes("End")) {
    throw new Error("tabs must move with arrows, Home, and End")
  }
  if (!tabs.includes("hidden={!selected}")) throw new Error("unselected tab panel must stay hidden")
  const buttonSource = readFileSync(join(dir, "components", "button", "Button.tsx"), "utf8")
  if (buttonSource.includes("href")) throw new Error("button must not take an href")
  const iconButton = readFileSync(join(dir, "components", "icon-button", "IconButton.tsx"), "utf8")
  if (iconButton.includes("preventDefault")) throw new Error("icon button loading must not swallow the click")
  const paint = /#[0-9a-fA-F]{3,8}\b|\d+px\b|font-size\s*:|border-radius\s*:|box-shadow\s*:/
  for (const file of sourceFiles) {
    const source = readFileSync(file, "utf8")
    const rel = relative(dir, file).replaceAll("\\", "/")
    if (source.includes("lucide-react")) throw new Error(`lucide import in ${rel}`)
    if (source.includes("ref.color")) throw new Error(`reference color in ${rel}`)
    if (source.includes('.css"') && !rel.endsWith("spinner/Spinner.tsx")) throw new Error(`stylesheet import in ${rel}`)
    if (paint.test(source)) throw new Error(`visual value in ${rel}`)
  }
}

function walk(dir, cssFiles, sourceFiles) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) {
      walk(path, cssFiles, sourceFiles)
      continue
    }
    if (entry.endsWith(".css")) cssFiles.push(path)
    if (entry.endsWith(".ts") || entry.endsWith(".tsx")) sourceFiles.push(path)
  }
}
