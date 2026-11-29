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
  const interactive = [
    "button/Button.css",
    "icon-button/IconButton.css",
    "text-input/TextInput.css",
    "switch/Switch.css",
    "tabs/Tabs.css",
    "navigation-menu/NavigationMenu.css",
    "textarea/Textarea.css",
    "checkbox/Checkbox.css",
    "radio/Radio.css",
    "select/Select.css",
    "combobox/Combobox.css",
  ]
  for (const file of cssFiles) {
    const css = readFileSync(file, "utf8")
    const rel = relative(dir, file).replaceAll("\\", "/")
    if (/#[0-9a-fA-F]{3,8}\b/.test(css)) throw new Error(`hex in ${rel}`)
    if (/\d+px\b/.test(css)) throw new Error(`pixel size in ${rel}`)
    const motion = /@keyframes|animation\s*:|animation-name\s*:/
    if (/ref\.color|--color-|outline\s*:\s*none/.test(css)) throw new Error(`forbidden style in ${rel}`)
    if (rel.endsWith("spinner/Spinner.css")) {
      if (!css.includes("prefers-reduced-motion") || !css.includes("animation-name: none")) {
        throw new Error("spinner must honor reduced motion")
      }
    } else if (motion.test(css)) {
      throw new Error(`forbidden motion in ${rel}`)
    }
    if (/(^|[^\w-])(left|right)\s*:/.test(css)) throw new Error(`physical side in ${rel}`)
    if (interactive.some((name) => rel.endsWith(name))) {
      for (const pseudo of [":hover", ":focus-visible", ":active"]) {
        if (!css.includes(pseudo)) throw new Error(`${rel} missing ${pseudo}`)
      }
    }
  }
  const tabs = readFileSync(join(dir, "components", "tabs", "Tabs.tsx"), "utf8")
  if (/Arrow(Left|Right|Up|Down)/.test(tabs)) throw new Error("tabs invent an unlisted arrow shortcut")
  const tabsCss = readFileSync(join(dir, "components", "tabs", "Tabs.css"), "utf8")
  if (!tabsCss.includes("prefers-reduced-motion") || !/\[hidden\]\s*\{[^}]*display:\s*none/.test(tabsCss)) {
    throw new Error("tabs must keep unselected panels hidden when motion is reduced")
  }
  const buttonSource = readFileSync(join(dir, "components", "button", "Button.tsx"), "utf8")
  if (buttonSource.includes("href")) throw new Error("button must not take an href")
  for (const file of sourceFiles) {
    const source = readFileSync(file, "utf8")
    if (source.includes("lucide-react")) throw new Error(`lucide import in ${file}`)
    if (source.includes("ref.color")) throw new Error(`reference color in ${file}`)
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
