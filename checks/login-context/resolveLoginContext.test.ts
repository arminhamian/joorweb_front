import assert from 'node:assert/strict'
import { test } from 'node:test'
import { developmentLoginSetting } from '../../src/login/developmentLoginSetting.ts'
import { productionLoginContexts } from '../../src/login/loginContextRegistry.ts'
import { resolveLoginContext } from '../../src/login/resolveLoginContext.ts'
import { readAppRoute } from '../../src/login/route.ts'

test('panel.joorweb.com/ resolves to platform_panel', () => {
  const result = resolveLoginContext('https://panel.joorweb.com/')
  assert.equal(result.status, 'success')
  assert.equal(result.areaCode, 'platform_panel')
  assert.equal(result.hostname, 'panel.joorweb.com')
  assert.equal(result.pathname, '/')
  assert.equal(result.reason, 'matched')
  assert.equal(result.authDomain, 'panel.joorweb.com')
})

test('panel.joorweb.com/login is an invalid path', () => {
  const result = resolveLoginContext('https://panel.joorweb.com/login')
  assert.equal(result.status, 'invalid')
  assert.equal(result.areaCode, null)
  assert.equal(result.pathname, '/login')
  assert.equal(result.reason, 'invalid-path')
  assert.equal(result.authDomain, null)
})

test('an unknown hostname does not become Platform Admin', () => {
  const result = resolveLoginContext('https://shop.example/')
  assert.equal(result.status, 'unknown')
  assert.equal(result.areaCode, null)
  assert.equal(result.hostname, 'shop.example')
  assert.equal(result.reason, 'unknown-hostname')
  assert.equal(result.authDomain, null)
  assert.notEqual(result.status, 'success')
})

test('a known hostname with another path is invalid, not unknown', () => {
  const invalid = resolveLoginContext('https://panel.joorweb.com/admin')
  const unknown = resolveLoginContext('https://other.example/admin')
  assert.equal(invalid.status, 'invalid')
  assert.equal(invalid.reason, 'invalid-path')
  assert.equal(unknown.status, 'unknown')
  assert.notEqual(invalid.status, unknown.status)
  assert.notEqual(invalid.status, 'success')
})

test('hostname case does not change the result', () => {
  assert.deepEqual(
    resolveLoginContext('https://PANEL.JOORWEB.COM/'),
    resolveLoginContext('https://panel.joorweb.com/'),
  )
  assert.deepEqual(
    resolveLoginContext('https://Panel.Joorweb.com./'),
    resolveLoginContext('https://panel.joorweb.com/'),
  )
})

test('query string and hash do not change resolution', () => {
  const root = resolveLoginContext('https://panel.joorweb.com/')
  const decorated = resolveLoginContext('https://panel.joorweb.com/?next=/admin#login')
  assert.deepEqual(decorated, root)
  assert.equal(decorated.pathname, '/')

  const invalid = resolveLoginContext('https://panel.joorweb.com/login?next=/&area=platform#/')
  assert.equal(invalid.status, 'invalid')
  assert.equal(invalid.pathname, '/login')
  assert.equal(invalid.areaCode, null)
})

test('two matching registry rows are ambiguous', () => {
  const result = resolveLoginContext('https://panel.joorweb.com/', {
    registry: [
      { hostname: 'panel.joorweb.com', pathname: '/', areaCode: 'platform_panel' },
      { hostname: 'Panel.Joorweb.com', pathname: '/', areaCode: 'other_panel' },
    ],
  })
  assert.equal(result.status, 'ambiguous')
  assert.equal(result.areaCode, null)
  assert.equal(result.reason, 'ambiguous-match')
  assert.equal(result.authDomain, null)
  assert.notEqual(result.status, 'success')
})

test('localhost:5173/login resolves only with the explicit development setting', () => {
  const address = 'http://localhost:5173/login'
  const withoutSetting = resolveLoginContext(address)
  assert.equal(withoutSetting.status, 'unknown')
  assert.equal(withoutSetting.areaCode, null)
  assert.notEqual(withoutSetting.status, 'success')

  const withSetting = resolveLoginContext(address, {
    development: developmentLoginSetting,
  })
  assert.equal(withSetting.status, 'success')
  assert.equal(withSetting.areaCode, 'platform_panel')
  assert.equal(withSetting.hostname, 'localhost')
  assert.equal(withSetting.pathname, '/login')
  assert.equal(withSetting.reason, 'matched')
  assert.equal(withSetting.authDomain, 'panel.joorweb.com')
  assert.equal(withoutSetting.authDomain, null)

  const withQueryAndHash = resolveLoginContext('http://localhost:5173/login?x=1#section', {
    development: developmentLoginSetting,
  })
  assert.deepEqual(withQueryAndHash, withSetting)

  assert.equal(
    productionLoginContexts.some((row) => row.hostname === 'localhost'),
    false,
  )
})

test('the route shows the login form only for a resolved context', () => {
  const platform = readAppRoute('https://panel.joorweb.com/', {})
  assert.equal(platform.view, 'login')
  assert.equal(platform.loginForm, true)
  assert.equal(platform.message, null)

  const platformLoginPath = readAppRoute('https://panel.joorweb.com/login', {})
  assert.equal(platformLoginPath.view, 'unavailable')
  assert.equal(platformLoginPath.loginForm, false)
  assert.equal(platformLoginPath.message, 'این مسیر برای این نشانی ورود نیست.')

  const devLogin = readAppRoute('http://localhost:5173/login', {
    development: developmentLoginSetting,
  })
  assert.equal(devLogin.view, 'login')
  assert.equal(devLogin.loginForm, true)

  const unknown = readAppRoute('https://shop.example/', {})
  assert.equal(unknown.view, 'landing')
  assert.equal(unknown.loginForm, false)
  assert.notEqual(unknown.view, 'login')

  const invalidPath = readAppRoute('https://panel.joorweb.com/admin', {})
  assert.equal(invalidPath.view, 'unavailable')
  assert.equal(invalidPath.loginForm, false)

  const withQueryAndHash = readAppRoute('https://panel.joorweb.com/?next=/admin#login', {})
  assert.deepEqual(withQueryAndHash, platform)

  const invalidHash = readAppRoute('https://panel.joorweb.com/login?next=/admin#login', {})
  assert.equal(invalidHash.view, 'unavailable')
  assert.equal(invalidHash.loginForm, false)
  assert.deepEqual(invalidHash, platformLoginPath)
})
