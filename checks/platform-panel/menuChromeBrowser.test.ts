import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { register } from 'node:module'
import { test } from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
import { navLinks } from '../../apps/website/src/content/landing-document.ts'
import { navLinks as rootNavLinks } from '../../src/landing/data.ts'

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].find((path) => existsSync(path))

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { createElement } = await import('react')
const { renderToStaticMarkup } = await import('react-dom/server')
const { readFileSync } = await import('node:fs')
const { PlatformPanel } = await import('../../src/platform-panel/PlatformPanel.tsx')

test('Chrome checks the panel sidebar and the website header', { timeout: 120000 }, async (t) => {
  assert.ok(chromePath, 'Chrome is required to observe collapsed, hover, and focus')
  const css = readFileSync(new URL('../../src/platform-panel/platform-panel.css', import.meta.url), 'utf8')
  const markup = renderToStaticMarkup(createElement(PlatformPanel, {
    area: {
      area_id: 8,
      area_code: 'platform_panel',
      area_name: 'پنل پلتفرم',
      modules: [
        { module_code: 'attributes', module_name: 'اتریبیوت‌ها', parent_module_code: null, parent_module_name: null, is_title: true },
        { module_code: 'attribute_add', module_name: 'افزودن ویژگی', parent_module_code: 'attributes', parent_module_name: 'اتریبیوت‌ها', is_title: false },
        { module_code: 'stores', module_name: 'فروشگاه‌ها', parent_module_code: null, parent_module_name: null, is_title: false },
      ],
      menu_nodes: [
        { module_code: 'attributes', module_name: 'اتریبیوت‌ها', parent_module_code: null, parent_module_name: null, is_title: true, display_only: true },
        { module_code: 'attribute_add', module_name: 'افزودن ویژگی', parent_module_code: 'attributes', parent_module_name: 'اتریبیوت‌ها', is_title: false, display_only: true },
        { module_code: 'stores', module_name: 'فروشگاه‌ها', parent_module_code: null, parent_module_name: null, is_title: false, display_only: true },
      ],
      addresses: [],
    },
  }))
  const dir = 'C:\\Users\\Avid Team\\AppData\\Local\\Temp\\joorweb-menu-chrome'
  mkdirSync(dir, { recursive: true })
  const pagePath = `${dir}\\panel.html`
  writeFileSync(pagePath, `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${markup}</body></html>`)

  const port = 5197
  const websitePort = 3101
  const vite = spawn(
    'pnpm',
    ['--filter', 'joorweb', 'exec', 'vite', '--port', String(port), '--host', '127.0.0.1', '--strictPort'],
    { cwd: 'C:\\00-project\\react\\joorweb', stdio: 'ignore', shell: true },
  )
  const website = spawn(
    'pnpm',
    ['--filter', '@joorweb/website', 'exec', 'next', 'dev', '--port', String(websitePort), '--hostname', '127.0.0.1'],
    { cwd: 'C:\\00-project\\react\\joorweb', stdio: 'ignore', shell: true },
  )
  const profile = `${dir}\\profile`
  mkdirSync(profile, { recursive: true })
  const chrome = spawn(
    chromePath,
    [
      '--headless=new',
      '--remote-debugging-port=9346',
      `--user-data-dir=${profile}`,
      '--disable-gpu',
      '--window-size=1280,900',
      'about:blank',
    ],
    { stdio: 'ignore' },
  )
  const stop = (child: { pid?: number }) => {
    if (child.pid) spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
  }
  t.after(() => {
    stop(vite)
    stop(website)
    stop(chrome)
  })

  let version: { webSocketDebuggerUrl: string } | undefined
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch('http://127.0.0.1:9346/json/version')
      if (response.ok) {
        version = (await response.json()) as { webSocketDebuggerUrl: string }
        break
      }
    } catch {
      await delay(200)
    }
  }
  assert.ok(version, 'Chrome did not open a debugging port')

  const ws = new WebSocket(version.webSocketDebuggerUrl)
  t.after(() => ws.close())
  await new Promise<void>((resolve, reject) => {
    ws.addEventListener('open', () => resolve())
    ws.addEventListener('error', () => reject(new Error('chrome socket failed')))
  })

  let sessionId = ''
  let nextId = 0
  const waiters = new Map<number, { resolve: (value: unknown) => void; reject: (error: Error) => void }>()
  function send(method: string, params: Record<string, unknown> = {}, targetSession = sessionId) {
    const id = ++nextId
    const payload: { id: number; method: string; params: Record<string, unknown>; sessionId?: string } = { id, method, params }
    if (targetSession) payload.sessionId = targetSession
    return new Promise((resolve, reject) => {
      waiters.set(id, { resolve, reject })
      ws.send(JSON.stringify(payload))
    })
  }
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data)) as { id?: number; error?: unknown; result?: unknown }
    if (!message.id || !waiters.has(message.id)) return
    const waiter = waiters.get(message.id)
    waiters.delete(message.id)
    if (message.error) waiter?.reject(new Error(JSON.stringify(message.error)))
    else waiter?.resolve(message.result)
  })

  const target = (await send('Target.createTarget', { url: 'about:blank' }, '')) as { targetId: string }
  const attached = (await send('Target.attachToTarget', { targetId: target.targetId, flatten: true }, '')) as { sessionId: string }
  sessionId = attached.sessionId
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: `file:///${pagePath.replaceAll('\\', '/')}` })
  await delay(400)

  async function page(expression: string) {
    const result = (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })) as {
      exceptionDetails?: unknown
      result?: { value?: unknown }
    }
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
    return result.result?.value
  }

  const expanded = await page(`(() => {
    const panel = document.querySelector('.platform-panel')
    panel.classList.remove('collapsed')
    const nav = panel.querySelector('nav')
    const button = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'داشبورد')
    const stores = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
    const missing = [...nav.querySelectorAll('span.pp-link')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'افزودن ویژگی')
    const group = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'اتریبیوت‌ها')
    const title = button.querySelector('.pp-menu-label')
    const tip = button.parentElement.querySelector('.pp-tip')
    return {
      hrefs: nav.querySelectorAll('a[href]').length,
      missingTag: missing?.tagName ?? '',
      titleWidth: getComputedStyle(title).width,
      titleText: title.textContent,
      badgeDisplay: getComputedStyle(stores.querySelector('.pp-count')).display,
      groupDisplay: getComputedStyle(group).display,
      iconDisplay: getComputedStyle(button.querySelector('.pp-ico')).display,
      tipOpacity: getComputedStyle(tip).opacity,
    }
  })()`) as Record<string, string | number>
  assert.equal(expanded.hrefs, 0)
  assert.equal(expanded.missingTag, '')
  assert.notEqual(expanded.titleWidth, '1px')
  assert.equal(expanded.titleText, 'داشبورد')
  assert.notEqual(expanded.badgeDisplay, 'none')
  assert.notEqual(expanded.groupDisplay, 'none')
  assert.notEqual(expanded.iconDisplay, 'none')
  assert.equal(expanded.tipOpacity, '0')

  const collapsed = await page(`(() => {
    const panel = document.querySelector('.platform-panel')
    panel.classList.add('collapsed')
    const nav = panel.querySelector('nav')
    const button = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'داشبورد')
    const stores = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'فروشگاه‌ها')
    const group = [...nav.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'اتریبیوت‌ها')
    const title = button.querySelector('.pp-menu-label')
    const tip = button.parentElement.querySelector('.pp-tip')
    button.focus()
    const focused = getComputedStyle(tip).opacity
    button.blur()
    const side = document.querySelector('.pp-side')
    return {
      titleWidth: getComputedStyle(title).width,
      titleText: title.textContent,
      badgeDisplay: getComputedStyle(stores.querySelector('.pp-count')).display,
      badgeText: stores.querySelector('.pp-count').textContent,
      groupDisplay: getComputedStyle(group).display,
      iconText: button.querySelector('[data-icon="dashboard"]').textContent,
      tipOpacity: getComputedStyle(tip).opacity,
      focused,
      sideWidth: getComputedStyle(side).width,
    }
  })()`) as Record<string, string>
  assert.equal(collapsed.titleWidth, '1px')
  assert.equal(collapsed.titleText, 'داشبورد')
  assert.equal(collapsed.badgeDisplay, 'none')
  assert.match(collapsed.badgeText, /[۰-۹]/)
  assert.notEqual(collapsed.groupDisplay, 'none')
  assert.equal(collapsed.iconText, '◫')
  assert.equal(collapsed.tipOpacity, '0')
  assert.equal(collapsed.focused, '1')
  assert.equal(collapsed.sideWidth, '76px')

  const box = await page(`(() => {
    const button = [...document.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'داشبورد')
    const rect = button.getBoundingClientRect()
    const side = document.querySelector('.pp-side').getBoundingClientRect()
    let point = null
    for (let x = rect.left + 2; x < rect.right; x += 6) {
      for (let y = rect.top + 2; y < rect.bottom; y += 6) {
        const hit = document.elementFromPoint(x, y)
        if (hit && (hit === button || button.contains(hit))) {
          point = { x, y }
          break
        }
      }
      if (point) break
    }
    return { rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height }, side: { x: side.x, y: side.y, w: side.width, h: side.height }, point }
  })()`) as { rect: { x: number; y: number; w: number; h: number }; side: { x: number; w: number }; point: { x: number; y: number } | null }
  assert.ok(box.point, 'the collapsed icon is not under the pointer')
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.point.x, y: box.point.y })
  await delay(100)
  const hovered = await page(`(() => {
    const button = [...document.querySelectorAll('button')].find((item) => item.querySelector('.pp-menu-label')?.textContent === 'داشبورد')
    const hit = document.elementFromPoint(${box.point.x}, ${box.point.y})
    return {
      opacity: getComputedStyle(button.parentElement.querySelector('.pp-tip')).opacity,
      hit: hit ? hit.className + ':' + hit.tagName : 'none',
    }
  })()`) as { opacity: string; hit: string }
  assert.equal(hovered.opacity, '1')

  let siteReady = false
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/`)
      if (response.ok) {
        siteReady = true
        break
      }
    } catch {
      await delay(250)
    }
  }
  assert.equal(siteReady, true, 'the root dev server did not start')
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` })
  let rootReady = false
  for (let attempt = 0; attempt < 40; attempt += 1) {
    rootReady = Boolean(await page(`location.href.startsWith('http://127.0.0.1:${port}') && Boolean(document.querySelector('nav#nav'))`))
    if (rootReady) break
    await delay(250)
  }
  assert.equal(rootReady, true, 'the root landing header did not render')
  const rootHeader = await page(`(() => {
    const nav = document.querySelector('nav#nav')
    const links = [...nav.querySelectorAll('a')].map((item) => [item.getAttribute('href'), item.textContent])
    const enter = [...document.querySelectorAll('a')].find((item) => item.textContent === 'ورود')
    return { links, enter: enter?.getAttribute('href') ?? '', buttons: nav.querySelectorAll('button').length }
  })()`) as { links: string[][]; enter: string; buttons: number }
  assert.equal(rootHeader.buttons, 0)
  assert.equal(rootHeader.enter, '/login')
  for (const [href, label] of rootNavLinks) {
    assert.equal(rootHeader.links.some((item) => item[0] === href && item[1] === label), true)
  }

  let websiteReady = false
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${websitePort}/`)
      if (response.ok) {
        websiteReady = true
        break
      }
    } catch {
      await delay(250)
    }
  }
  assert.equal(websiteReady, true, 'the website dev server did not start')
  await send('Page.navigate', { url: `http://127.0.0.1:${websitePort}/` })
  let headerReady = false
  for (let attempt = 0; attempt < 40; attempt += 1) {
    headerReady = Boolean(await page(`location.href.startsWith('http://127.0.0.1:${websitePort}') && Boolean(document.querySelector('nav[aria-label="اصلی"]'))`))
    if (headerReady) break
    await delay(250)
  }
  assert.equal(headerReady, true, 'the website header did not render')
  const header = await page(`(() => {
    const nav = document.querySelector('nav[aria-label="اصلی"]')
    const links = [...nav.querySelectorAll('a')].map((item) => [item.getAttribute('href'), item.textContent])
    const enter = [...document.querySelectorAll('a')].find((item) => item.textContent === 'ورود')
    return { label: nav.getAttribute('aria-label'), links, enter: enter?.getAttribute('href') ?? '', buttons: nav.querySelectorAll('button').length }
  })()`) as { label: string; links: string[][]; enter: string; buttons: number }
  assert.equal(header.label, 'اصلی')
  assert.equal(header.buttons, 0)
  assert.equal(header.enter, 'https://panel.joorweb.com/')
  for (const [href, label] of navLinks) {
    assert.equal(header.links.some((item) => item[0] === href && item[1] === label), true)
  }
})
