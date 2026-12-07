import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { transformWithOxc } from 'vite'

const extensions = ['.ts', '.tsx', '.js', '.mjs']

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('.') && !/\.(?:tsx?|jsx?|mjs|css)$/.test(specifier)) {
    const parent = fileURLToPath(context.parentURL)
    const base = join(dirname(parent), specifier)
    for (const ext of extensions) {
      if (existsSync(base + ext)) {
        return { url: pathToFileURL(base + ext).href, shortCircuit: true }
      }
    }
    for (const ext of extensions) {
      const index = join(base, `index${ext}`)
      if (existsSync(index)) return { url: pathToFileURL(index).href, shortCircuit: true }
    }
  }
  return nextResolve(specifier, context)
}

export async function load(url, context, nextLoad) {
  const path = url.split('?')[0]
  if (path.endsWith('.css')) {
    return {
      format: 'module',
      source: 'export default ""\n',
      shortCircuit: true,
    }
  }
  if (/\.(?:gif|png|jpe?g|svg|webp|avif|woff2?|ttf|eot)$/i.test(path)) {
    return {
      format: 'module',
      source: 'export default "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"\n',
      shortCircuit: true,
    }
  }
  if (url.endsWith('.tsx')) {
    const filename = fileURLToPath(url)
    const source = readFileSync(filename, 'utf8')
    const result = await transformWithOxc(source, filename, {
      jsx: { runtime: 'automatic' },
    })
    return {
      format: 'module',
      source: result.code,
      shortCircuit: true,
    }
  }
  return nextLoad(url, context)
}
