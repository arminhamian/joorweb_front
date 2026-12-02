import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

function lin(channel: number): number {
  const value = channel / 255
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

function contrast(hexA: string, hexB: string): number {
  const lum = (hex: string) => {
    const value = hex.replace('#', '')
    const red = lin(parseInt(value.slice(0, 2), 16))
    const green = lin(parseInt(value.slice(2, 4), 16))
    const blue = lin(parseInt(value.slice(4, 6), 16))
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }
  const left = lum(hexA)
  const right = lum(hexB)
  const lighter = Math.max(left, right)
  const darker = Math.min(left, right)
  return (lighter + 0.05) / (darker + 0.05)
}

function block(css: string, selector: string): string {
  const start = css.indexOf(selector)
  assert.ok(start >= 0, selector)
  const end = css.indexOf('}', start)
  return css.slice(start, end)
}

function decl(css: string, selector: string, property: string): string {
  const body = block(css, selector)
  const match = body.match(new RegExp(`${property}\\s*:\\s*([^;]+)`))
  assert.ok(match, `${selector} ${property}`)
  return match[1].trim()
}

const root = new URL('../../src/', import.meta.url)
const auth = readFileSync(new URL('components/PanelAuthCard/PanelAuthCard.css', root), 'utf8')
const form = readFileSync(new URL('components/PanelPasswordForm/PanelPasswordForm.css', root), 'utf8')
const showcase = readFileSync(new URL('components/PanelShowcase/PanelShowcase.css', root), 'utf8')
const login = readFileSync(new URL('components/PanelLogin/PanelLogin.css', root), 'utf8')
const unavailable = readFileSync(new URL('login/LoginUnavailable.css', root), 'utf8')
const loginCss = [auth, form, showcase, login, unavailable].join('\n')

test('login text and controls meet the WCAG 2.2 AA contrast target', () => {
  const subtitle = decl(auth, '.panel-brand-text small', 'color')
  const footer = decl(auth, '.panel-foot', 'color')
  const border = decl(form, '.panel-input', 'border')
  const borderColor = border.match(/#[0-9a-fA-F]{6}/)?.[0]
  const fieldFill = decl(form, '.panel-input', 'background')
  const button = decl(form, '.panel-submit', 'background')
  const buttonStops = button.match(/#[0-9a-fA-F]{6}/g) ?? []
  const showcaseLead = decl(showcase, '.panel-showcase-lead', 'color')
  const showcaseStops = decl(showcase, '.panel-showcase', 'background-image').match(/#[0-9a-fA-F]{6}/g) ?? []
  const page = decl(unavailable, '.login-unavailable', 'background')
  const pageText = decl(unavailable, '.login-unavailable', 'color')

  assert.ok(borderColor)
  assert.ok(contrast(subtitle, '#ffffff') >= 4.5)
  assert.ok(contrast(footer, '#ffffff') >= 4.5)
  assert.ok(contrast(borderColor, fieldFill) >= 3)
  for (const stop of buttonStops) assert.ok(contrast('#ffffff', stop) >= 4.5)
  for (const stop of showcaseStops) assert.ok(contrast(showcaseLead, stop) >= 4.5)
  assert.ok(contrast(pageText, page) >= 4.5)
  assert.equal(subtitle, '#475569')
  assert.equal(footer, '#475569')
  assert.equal(borderColor, '#6b7c93')
  assert.equal(fieldFill, '#f8fafc')
  assert.deepEqual(buttonStops, ['#4f46e5', '#7c3aed'])
  assert.equal(showcaseLead, '#ffffff')
  assert.ok(showcaseStops.includes('#4f46e5'))
  assert.ok(showcaseStops.includes('#7c3aed'))
})

test('login CSS stays on the login page and does not stretch the robot', () => {
  assert.match(login, /\.panel-login \.tabular-nums/)
  assert.equal(login.includes('\n.tabular-nums {'), false)
  assert.equal(/\bfont-weight\s*:\s*(?:800|900)\b/.test(loginCss), false)
  assert.equal(/object-fit\s*:\s*fill/.test(loginCss), false)
  assert.match(showcase, /object-fit\s*:\s*contain/)
  assert.match(showcase, /height\s*:\s*auto/)
  assert.match(unavailable, /\.login-unavailable/)
  assert.equal(/^h1\s*\{/m.test(unavailable), false)
  assert.equal(/^p\s*\{/m.test(unavailable), false)
})
