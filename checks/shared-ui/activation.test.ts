import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import { Window } from 'happy-dom'
import type { Root } from 'react-dom/client'

const browser = new Window({ url: 'http://localhost:5173/' })
for (const [name, value] of Object.entries({
  window: browser,
  document: browser.document,
  HTMLElement: browser.HTMLElement,
  Element: browser.Element,
  Node: browser.Node,
  DocumentFragment: browser.DocumentFragment,
  MutationObserver: browser.MutationObserver,
  getComputedStyle: browser.getComputedStyle.bind(browser),
  requestAnimationFrame: browser.requestAnimationFrame.bind(browser),
  cancelAnimationFrame: browser.cancelAnimationFrame.bind(browser),
  IS_REACT_ACT_ENVIRONMENT: true,
})) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
}

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { act, createElement, useState } = await import('react')
const { createRoot } = await import('react-dom/client')
const { Button, DataTable } = await import('../../packages/shared-ui/src/index.ts')

function host(): HTMLDivElement {
  const node = browser.document.createElement('div')
  browser.document.body.append(node)
  return node
}

async function mount(node: ReturnType<typeof createElement>) {
  const box = host()
  const root: Root = createRoot(box)
  await act(async () => {
    root.render(node)
  })
  return {
    box,
    async close() {
      await act(async () => {
        root.unmount()
      })
      box.remove()
    },
  }
}

test('a loading button does not click, submit, or reset, and a resting button still does', async () => {
  let clicks = 0
  let submits = 0
  let resets = 0
  const page = await mount(createElement('form', {
    onSubmit(event: Event) {
      event.preventDefault()
      submits += 1
    },
    onReset() {
      resets += 1
    },
  },
  createElement('input', { defaultValue: 'kept' }),
  createElement(Button, { weight: 'primary', type: 'submit', loading: true, onClick: () => { clicks += 1 } }, 'Save'),
  createElement(Button, { weight: 'secondary', type: 'reset', loading: true, onClick: () => { clicks += 1 } }, 'Reset'),
  createElement(Button, { weight: 'primary', type: 'submit', onClick: () => { clicks += 1 } }, 'Send'),
  createElement(Button, { weight: 'secondary', type: 'reset' }, 'Clear'),
  createElement(Button, { weight: 'tertiary', disabled: true, onClick: () => { clicks += 1 } }, 'Off'),
  ))
  try {
    const save = [...page.box.querySelectorAll('button')].find((item) => item.textContent === 'Save')
    const reset = [...page.box.querySelectorAll('button')].find((item) => item.textContent === 'Reset')
    const send = [...page.box.querySelectorAll('button')].find((item) => item.textContent === 'Send')
    const clear = [...page.box.querySelectorAll('button')].find((item) => item.textContent === 'Clear')
    const off = [...page.box.querySelectorAll('button')].find((item) => item.textContent === 'Off')
    assert.equal(save?.disabled, false)
    assert.equal(save?.getAttribute('aria-busy'), 'true')
    assert.equal(off?.disabled, true)
    await act(async () => {
      save?.click()
      reset?.click()
      off?.click()
    })
    assert.equal(clicks, 0)
    assert.equal(submits, 0)
    assert.equal(resets, 0)
    assert.equal(page.box.querySelector('input')?.value, 'kept')
    await act(async () => {
      send?.click()
    })
    assert.equal(clicks, 1)
    assert.equal(submits, 1)
    const field = page.box.querySelector('input')
    assert.ok(field)
    field.value = 'typed'
    await act(async () => {
      clear?.click()
    })
    assert.equal(resets, 1)
    assert.equal(field.value, 'kept')
  } finally {
    await page.close()
  }
})

test('arrow keys move among interactive rows and skip a quiet row', async () => {
  const opened: string[] = []
  function Page() {
    const rows = [{ id: '1', name: 'Ada' }, { id: '2', name: 'Bea' }, { id: '3', name: 'Cam' }]
    const [mark, setMark] = useState('')
    return createElement('div', null,
      createElement(DataTable, {
        label: 'People',
        rows,
        rowInteractive: (row: { id: string }) => row.id !== '2',
        onRowClick: (row: { id: string }) => {
          opened.push(row.id)
          setMark(row.id)
        },
        columns: [{ id: 'name', header: 'Name', cell: (row: { name: string }) => row.name }],
      }),
      createElement('output', null, mark),
    )
  }
  const page = await mount(createElement(Page))
  try {
    const rows = [...page.box.querySelectorAll('tbody tr')]
    assert.equal(rows[0]?.getAttribute('tabindex'), '0')
    assert.equal(rows[1]?.getAttribute('tabindex'), null)
    assert.equal(rows[1]?.getAttribute('data-interactive'), 'false')
    assert.equal(rows[2]?.getAttribute('tabindex'), '0')
    await act(async () => {
      rows[1]?.dispatchEvent(new browser.MouseEvent('click', { bubbles: true }))
    })
    assert.deepEqual(opened, [])
    rows[0]?.focus()
    await act(async () => {
      rows[0]?.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    assert.equal(browser.document.activeElement, rows[2])
    await act(async () => {
      rows[2]?.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    assert.deepEqual(opened, ['3'])
  } finally {
    await page.close()
  }
})
