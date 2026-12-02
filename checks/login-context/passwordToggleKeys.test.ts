import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { test } from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
import { panelCopy } from '../../src/panel-login/copy.ts'

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].find((path) => existsSync(path))

test('Tab, Space, and Enter toggle the password button without submitting', { timeout: 30000 }, async (t) => {
  assert.ok(chromePath, 'Chrome is required to observe native button keys')
  const port = 9345
  const profile = 'C:\\Users\\Avid Team\\AppData\\Local\\Temp\\joorweb-toggle-keys-chrome'
  mkdirSync(profile, { recursive: true })
  const chrome = spawn(
    chromePath,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      '--disable-gpu',
      '--window-size=1280,900',
      'about:blank',
    ],
    { stdio: 'ignore' },
  )
  t.after(() => chrome.kill())

  let version: { webSocketDebuggerUrl: string } | undefined
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`)
      if (response.ok) {
        version = (await response.json()) as { webSocketDebuggerUrl: string }
        break
      }
    } catch {
      await delay(200)
    }
  }
  assert.ok(version)

  const ws = new WebSocket(version.webSocketDebuggerUrl)
  t.after(() => ws.close())
  await new Promise<void>((resolve, reject) => {
    ws.addEventListener('open', () => resolve())
    ws.addEventListener('error', () => reject(new Error('chrome socket failed')))
  })

  let sessionId = ''
  let nextId = 0
  const waiters = new Map<number, { resolve: (value: unknown) => void; reject: (error: Error) => void }>()
  const blocked: string[] = []

  function send(method: string, params: Record<string, unknown> = {}, targetSession = sessionId) {
    const id = ++nextId
    const payload: { id: number; method: string; params: Record<string, unknown>; sessionId?: string } = {
      id,
      method,
      params,
    }
    if (targetSession) payload.sessionId = targetSession
    return new Promise((resolve, reject) => {
      waiters.set(id, { resolve, reject })
      ws.send(JSON.stringify(payload))
    })
  }

  ws.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data)) as {
      id?: number
      method?: string
      sessionId?: string
      error?: unknown
      result?: unknown
      params?: { requestId?: string; request?: { url?: string } }
    }
    if (message.id && waiters.has(message.id)) {
      const waiter = waiters.get(message.id)
      waiters.delete(message.id)
      if (message.error) waiter?.reject(new Error(JSON.stringify(message.error)))
      else waiter?.resolve(message.result)
      return
    }
    if (message.method === 'Fetch.requestPaused' && message.params?.requestId) {
      blocked.push(message.params.request?.url ?? '')
      send(
        'Fetch.failRequest',
        { requestId: message.params.requestId, errorReason: 'BlockedByClient' },
        message.sessionId,
      ).catch(() => {})
    }
  })

  const target = (await send('Target.createTarget', { url: 'about:blank' }, '')) as { targetId: string }
  const attached = (await send('Target.attachToTarget', { targetId: target.targetId, flatten: true }, '')) as {
    sessionId: string
  }
  sessionId = attached.sessionId
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Fetch.enable', {
    patterns: [
      { urlPattern: '*apiv2.joorweb.com*', requestStage: 'Request' },
      { urlPattern: '*api.joorweb.ir*', requestStage: 'Request' },
    ],
  })
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })
  await send('Page.navigate', { url: 'http://localhost:5173/login' })

  async function page(expression: string) {
    const result = (await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })) as { exceptionDetails?: unknown; result?: { value?: unknown } }
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails))
    return result.result?.value
  }

  let ready = false
  for (let attempt = 0; attempt < 40; attempt += 1) {
    ready = Boolean(await page(`Boolean(document.querySelector('.panel-pass-toggle'))`))
    if (ready) break
    await delay(250)
  }
  assert.equal(ready, true)

  await page(`(() => {
    window.__calls = []
    window.fetch = async (url) => {
      window.__calls.push(String(url))
      return new Response('{}', { status: 401, headers: { 'Content-Type': 'application/json' } })
    }
    const node = document.getElementById('panel-pass')
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
    set.call(node, 'secret')
    node.dispatchEvent(new Event('input', { bubbles: true }))
  })()`)

  async function press(key: string, code: string, vk: number, text?: string) {
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk })
    if (text) {
      await send('Input.dispatchKeyEvent', {
        type: 'char',
        key,
        code,
        text,
        windowsVirtualKeyCode: vk,
        nativeVirtualKeyCode: vk,
      })
    }
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk })
    await delay(120)
  }

  async function tabToToggle() {
    await page(`document.getElementById('panel-pass').focus()`)
    await press('Tab', 'Tab', 9)
    const active = (await page(`document.activeElement && document.activeElement.className`)) as string
    assert.match(active, /panel-pass-toggle/)
  }

  async function readToggle() {
    return (await page(`(() => {
      const input = document.getElementById('panel-pass')
      const button = document.querySelector('.panel-pass-toggle')
      return {
        type: input.type,
        value: input.value,
        name: button.getAttribute('aria-label'),
        focused: document.activeElement === button,
        calls: window.__calls.length,
        alert: document.querySelector('[role="alert"]')?.textContent || '',
      }
    })()`)) as {
      type: string
      value: string
      name: string
      focused: boolean
      calls: number
      alert: string
    }
  }

  await tabToToggle()
  const beforeSpace = await readToggle()
  assert.equal(beforeSpace.type, 'password')
  assert.equal(beforeSpace.focused, true)
  await press(' ', 'Space', 32)
  const afterSpace = await readToggle()
  assert.equal(afterSpace.type, 'text')
  assert.equal(afterSpace.value, 'secret')
  assert.equal(afterSpace.name, panelCopy.hidePassword)
  assert.equal(afterSpace.focused, true)
  assert.equal(afterSpace.calls, 0)
  assert.equal(afterSpace.alert, '')

  await press(' ', 'Space', 32)
  const hiddenAgain = await readToggle()
  assert.equal(hiddenAgain.type, 'password')
  assert.equal(hiddenAgain.focused, true)

  await tabToToggle()
  await press('Enter', 'Enter', 13, '\r')
  const afterEnter = await readToggle()
  assert.equal(afterEnter.type, 'text')
  assert.equal(afterEnter.value, 'secret')
  assert.equal(afterEnter.name, panelCopy.hidePassword)
  assert.equal(afterEnter.focused, true)
  assert.equal(afterEnter.calls, 0)
  assert.equal(afterEnter.alert, '')
  assert.deepEqual(blocked, [])
})
