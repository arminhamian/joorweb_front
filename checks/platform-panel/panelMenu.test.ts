import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'
import type { LoginArea, LoginMenuNode, LoginModule } from '../../src/api/authLogin.ts'

await register(new URL('../login-context/ignore-css.mjs', import.meta.url), {
  parentURL: import.meta.url,
})

const { buildPlatformMenu, displayOnlyDoesNotDecideAction, flattenMenu } = await import('../../src/platform-panel/panelMenu.ts')

function moduleRow(code: string, name: string, parent: string | null, title: boolean): LoginModule {
  return {
    module_code: code,
    module_name: name,
    parent_module_code: parent,
    parent_module_name: parent,
    is_title: title,
  }
}

function node(code: string, name: string, parent: string | null, title: boolean): LoginMenuNode {
  return { ...moduleRow(code, name, parent, title), display_only: true }
}

function area(): LoginArea {
  return {
    area_id: 8,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules: [
      moduleRow('attributes', 'اتریبیوت‌ها', null, true),
      moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
      moduleRow('attribute_list', 'فهرست ویژگی', 'attributes', false),
      moduleRow('categories', 'دسته‌بندی‌ها', null, true),
      moduleRow('store_attribute_add', 'افزودن ویژگی فروشگاه', 'categories', false),
      moduleRow('store_attribute_list', 'فهرست ویژگی فروشگاه', 'categories', false),
      moduleRow('store_category_add', 'افزودن دسته', 'categories', false),
      moduleRow('stores', 'فروشگاه‌ها', null, false),
    ],
    menu_nodes: [
      node('attributes', 'اتریبیوت‌ها', null, true),
      node('attribute_add', 'افزودن ویژگی', 'attributes', false),
      node('attribute_list', 'فهرست ویژگی', 'attributes', false),
      node('categories', 'دسته‌بندی‌ها', null, true),
      node('store_attribute_add', 'افزودن ویژگی فروشگاه', 'categories', false),
      node('store_attribute_list', 'فهرست ویژگی فروشگاه', 'categories', false),
      node('store_category_add', 'افزودن دسته', 'categories', false),
      node('admin_secret', 'مدیریت ادمین', null, false),
      node('stores', 'فروشگاه‌ها', null, false),
    ],
    addresses: [],
  }
}

test('the menu keeps groups, skips other-area nodes, and does not invent pages', () => {
  const menu = buildPlatformMenu(area())
  assert.equal(menu.dashboard.page, 'dashboard')
  assert.equal(menu.dashboard.code, 'dashboard')
  const flat = flattenMenu(menu.items)
  const codes = flat.map((item) => item.code)
  assert.deepEqual(codes, [
    'attributes',
    'attribute_add',
    'attribute_list',
    'categories',
    'store_attribute_add',
    'store_attribute_list',
    'store_category_add',
    'stores',
  ])
  assert.equal(codes.includes('admin_secret'), false)
  assert.equal(codes.includes('dashboard'), false)
  const title = flat.find((item) => item.code === 'attributes')
  assert.equal(title?.isTitle, true)
  assert.equal(title?.page, null)
  assert.deepEqual(title?.children.map((item) => item.code), ['attribute_add', 'attribute_list'])
  assert.equal(title?.children.every((item) => item.page === null), true)
  const stores = flat.find((item) => item.code === 'stores')
  assert.equal(stores?.page, 'stores')
  assert.match(displayOnlyDoesNotDecideAction, /display_only/)
})

test('a group toggles its children and a childless allowed page opens even when is_title is true', () => {
  const menu = buildPlatformMenu({
    area_id: 1,
    area_code: 'platform_panel',
    area_name: 'پنل پلتفرم',
    modules: [
      moduleRow('attributes', 'اتریبیوت‌ها', null, true),
      moduleRow('attribute_add', 'افزودن ویژگی', 'attributes', false),
      moduleRow('settings', 'تنظیمات', null, false),
      moduleRow('empty_group', 'گروه خالی', null, true),
      moduleRow('hidden_child', 'فرزند پنهان', 'empty_group', false),
    ],
    menu_nodes: [
      node('attributes', 'اتریبیوت‌ها', null, true),
      node('attribute_add', 'افزودن ویژگی', 'attributes', false),
      node('settings', 'تنظیمات', null, true),
      node('empty_group', 'گروه خالی', null, true),
      node('secret', 'مخفی', 'empty_group', false),
      node('hidden_child', 'فرزند پنهان', null, false),
    ],
    addresses: [],
  })
  const flat = flattenMenu(menu.items)
  const group = flat.find((item) => item.code === 'attributes')
  assert.equal(group?.children.length, 1)
  assert.equal(group?.page, null)
  const childless = flat.find((item) => item.code === 'settings')
  assert.equal(childless?.isTitle, true)
  assert.equal(childless?.children.length, 0)
  assert.equal(childless?.page, 'settings')
  const noPage = flat.find((item) => item.code === 'attribute_add')
  assert.equal(noPage?.page, null)
  assert.equal(noPage?.children.length, 0)
  assert.equal(flat.some((item) => item.code === 'secret'), false)
  assert.equal(flat.some((item) => item.code === 'empty_group'), false)
  assert.equal(flat.find((item) => item.code === 'hidden_child')?.page, null)
})

test('an unlisted parent is omitted and a title-only childless page still opens', () => {
  const menu = buildPlatformMenu({
    area_id: 1,
    area_code: 'admin_panel',
    area_name: 'پنل ادمین',
    modules: [
      moduleRow('goods_add', 'افزودن کالا', 'goods_admin', false),
      moduleRow('settings', 'تنظیمات', null, true),
      moduleRow('attributes', 'اتریبیوت‌ها', null, true),
      moduleRow('attribute_add', 'افزودن اتریبیوت', 'attributes', false),
      moduleRow('attribute_list', 'فهرست اتریبیوت', 'attributes', false),
      moduleRow('categories', 'دسته‌بندی‌ها', null, true),
      moduleRow('store_attribute_add', 'افزودن ویژگی فروشگاه', 'categories', false),
      moduleRow('store_attribute_list', 'فهرست ویژگی فروشگاه', 'categories', false),
      moduleRow('store_category_add', 'افزودن دسته‌بندی', 'categories', false),
    ],
    menu_nodes: [
      node('goods_admin', 'مدیریت کالا', null, false),
      node('goods_add', 'افزودن کالا', 'goods_admin', false),
      node('settings', 'تنظیمات', null, true),
      node('attributes', 'اتریبیوت‌ها', null, true),
      node('attribute_add', 'افزودن اتریبیوت', 'attributes', false),
      node('attribute_list', 'فهرست اتریبیوت', 'attributes', false),
      node('categories', 'دسته‌بندی‌ها', null, true),
      node('store_attribute_add', 'افزودن ویژگی فروشگاه', 'categories', false),
      node('store_attribute_list', 'فهرست ویژگی فروشگاه', 'categories', false),
      node('store_category_add', 'افزودن دسته‌بندی', 'categories', false),
      node('admin_secret', 'مدیریت ادمین', null, false),
    ],
    addresses: [],
  })
  const flat = flattenMenu(menu.items)
  assert.equal(flat.some((item) => item.code === 'goods_admin'), false)
  assert.equal(flat.some((item) => item.code === 'admin_secret'), false)
  const goods = flat.find((item) => item.code === 'goods_add')
  assert.equal(goods?.page, null)
  assert.equal(goods?.parentCode, 'goods_admin')
  assert.equal(goods?.children.length, 0)
  const settings = flat.find((item) => item.code === 'settings')
  assert.equal(settings?.isTitle, true)
  assert.equal(settings?.page, 'settings')
  const attributes = flat.find((item) => item.code === 'attributes')
  assert.equal(attributes?.page, null)
  assert.deepEqual(attributes?.children.map((item) => item.page), [null, null])
  const categories = flat.find((item) => item.code === 'categories')
  assert.equal(categories?.page, null)
  assert.deepEqual(categories?.children.map((item) => item.label), [
    'افزودن ویژگی فروشگاه',
    'فهرست ویژگی فروشگاه',
    'افزودن دسته‌بندی',
  ])
})

test('dashboard stays available when the module list has no dashboard', () => {
  const menu = buildPlatformMenu({ modules: [], menu_nodes: [] })
  assert.equal(menu.dashboard.page, 'dashboard')
  assert.deepEqual(menu.items, [])
})
