import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { register } from 'node:module'
import { join } from 'node:path'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  attributeColorDefault,
  attributeValueName,
  nextAttributeValueId,
  previewAttributeColors,
  storedAttributeColor,
} from '../../src/platform-panel/attributeColor.ts'

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { AttributeColorField, AttributeColorSwatch } = await import('../../src/platform-panel/AttributeColorControl.tsx')

const root = join(import.meta.dirname, '../..')

test('attribute color keeps selection, name check, and storage apart from presentation', () => {
  assert.equal(attributeColorDefault, '#4f46e5')
  assert.equal(attributeValueName('  '), null)
  assert.equal(attributeValueName(' آبی نفتی '), 'آبی نفتی')
  assert.equal(storedAttributeColor('color', '#112233'), '#112233')
  assert.equal(storedAttributeColor('select', '#112233'), undefined)
  assert.equal(nextAttributeValueId([2, 6, 4]), 7)
  assert.deepEqual(previewAttributeColors([
    { color: '#111111' },
    { color: '' },
    { color: '#222222' },
    { color: '#333333' },
    { color: '#444444' },
    { color: '#555555' },
  ]), ['#111111', '#222222', '#333333'])
})

test('the color control is a native input and its CSS stays under the platform panel', () => {
  const field = renderToStaticMarkup(createElement(AttributeColorField, {
    id: 'pp-attribute-color',
    value: attributeColorDefault,
    onChange: () => undefined,
  }))
  assert.match(field, /<input\b[^>]*type="color"/)
  assert.match(field, /value="#4f46e5"/)
  assert.match(field, /class="pp-color"/)
  assert.match(field, /<label[^>]*>رنگ<\/label>/)
  assert.equal(field.includes('jw-'), false)
  const swatch = renderToStaticMarkup(createElement(AttributeColorSwatch, { color: '#db2777' }))
  assert.match(swatch, /class="pp-sw"/)
  assert.match(swatch, /background:\s*#db2777/i)

  const css = readFileSync(join(root, 'src/platform-panel/platform-panel.css'), 'utf8')
  for (const line of css.split('\n')) {
    if (!/\.pp-color|\.pp-sw/.test(line)) continue
    assert.match(line.trim(), /^\.platform-panel/)
  }
  assert.equal(walk(join(root, 'packages/shared-ui/src')).some((file) => /type="color"|pp-color|class="pp-sw"/.test(readFileSync(file, 'utf8'))), false)
})

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : path
  })
}
