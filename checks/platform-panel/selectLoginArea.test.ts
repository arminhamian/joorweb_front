import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { LoginArea } from '../../src/api/authLogin.ts'
import { panelAreaDomain, selectLoginArea, type AreaCandidate } from '../../src/platform-panel/selectLoginArea.ts'

function area(code: string, name = code): LoginArea {
  return {
    area_id: code.length,
    area_code: code,
    area_name: name,
    modules: [],
    menu_nodes: [],
    addresses: [],
  }
}

const platformContext = {
  status: 'success' as const,
  hostname: 'panel.joorweb.com',
  areaCode: 'platform_panel',
}

test('panel.joorweb.com selects platform_panel when other areas are listed first', () => {
  const areas = [area('admin_panel', 'پنل ادمین'), area('platform_panel', 'پنل پلتفرم'), area('reseller_panel', 'ریسلر')]
  const selected = selectLoginArea(platformContext, areas)
  assert.equal(selected.ok, true)
  if (selected.ok) assert.equal(selected.area.area_code, 'platform_panel')
  assert.notEqual(areas[0]?.area_code, 'platform_panel')
})

test('a missing platform_panel does not fall through to admin_panel or the first area', () => {
  const areas = [area('admin_panel', 'پنل ادمین'), area('reseller_panel', 'ریسلر')]
  const selected = selectLoginArea(platformContext, areas)
  assert.deepEqual(selected, { ok: false, reason: 'missing' })
})

test('an incomplete platform_panel stops instead of using another area', () => {
  const broken: AreaCandidate = { ...area('platform_panel', 'پنل پلتفرم'), area_name: '   ' }
  const selected = selectLoginArea(platformContext, [area('admin_panel', 'پنل ادمین'), broken])
  assert.deepEqual(selected, { ok: false, reason: 'incomplete' })
})

test('two platform_panel rows are not resolved by taking the first', () => {
  const selected = selectLoginArea(platformContext, [area('platform_panel', 'اول'), area('platform_panel', 'دوم')])
  assert.equal(selected.ok, false)
})

test('another hostname follows the resolver area code', () => {
  const areas = [area('admin_panel', 'پنل ادمین'), area('platform_panel', 'پنل پلتفرم'), area('store_shop', 'فروشگاه')]
  const selected = selectLoginArea({
    status: 'success',
    hostname: 'shop.example',
    areaCode: 'store_shop',
  }, areas)
  assert.equal(selected.ok, true)
  if (selected.ok) assert.equal(selected.area.area_code, 'store_shop')
})

test('another hostname does not take the first area when its code is absent', () => {
  const selected = selectLoginArea({
    status: 'success',
    hostname: 'shop.example',
    areaCode: 'store_shop',
  }, [area('admin_panel', 'پنل ادمین')])
  assert.deepEqual(selected, { ok: false, reason: 'missing' })
})

test('localhost is passed to the resolver as panel.joorweb.com', () => {
  assert.equal(panelAreaDomain('localhost'), 'panel.joorweb.com')
  assert.equal(panelAreaDomain('LocalHost'), 'panel.joorweb.com')
  const areas = [area('admin_panel', 'پنل ادمین'), area('platform_panel', 'پنل پلتفرم')]
  const selected = selectLoginArea({
    status: 'success',
    hostname: 'localhost',
    areaCode: 'store_shop',
  }, areas)
  assert.equal(selected.ok, true)
  if (selected.ok) assert.equal(selected.area.area_code, 'platform_panel')
})

test('127.0.0.1 is passed to the resolver as panel.joorweb.com', () => {
  assert.equal(panelAreaDomain('127.0.0.1'), 'panel.joorweb.com')
  const selected = selectLoginArea({
    status: 'success',
    hostname: '127.0.0.1',
    areaCode: 'admin_panel',
  }, [area('admin_panel', 'پنل ادمین'), area('platform_panel', 'پنل پلتفرم')])
  assert.equal(selected.ok, true)
  if (selected.ok) assert.equal(selected.area.area_code, 'platform_panel')
})

test('a real hostname stays itself and does not become the platform host', () => {
  assert.equal(panelAreaDomain('shop.example'), 'shop.example')
  assert.equal(panelAreaDomain('Shop.Example'), 'Shop.Example')
  const areas = [area('platform_panel', 'پنل پلتفرم'), area('store_shop', 'فروشگاه')]
  const selected = selectLoginArea({
    status: 'success',
    hostname: 'shop.example',
    areaCode: 'store_shop',
  }, areas)
  assert.equal(selected.ok, true)
  if (selected.ok) assert.equal(selected.area.area_code, 'store_shop')
})

test('a host that is not a successful context does not take the first area', () => {
  const selected = selectLoginArea({
    status: 'unknown',
    hostname: 'shop.example',
    areaCode: null,
  }, [area('admin_panel', 'پنل ادمین')])
  assert.deepEqual(selected, { ok: false, reason: 'missing' })
})
