import './platform-panel.css'
import { Badge, Button, EmptyState, Icon, IconButton, NavigationMenu, TextInput, Toast, type NavigationMenuItem } from '@joorweb/shared-ui'
import { QueryClient } from '@tanstack/react-query'
import { Component, createContext, useContext, useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { Outlet, useInRouterContext, useLocation, useNavigate } from 'react-router-dom'
import type { LoginArea, LoginUser } from '../api/authLogin.ts'
import { createDemoDb, type DemoDb } from './demoDb.ts'
import { fa } from './format.ts'
import { loadModule, platformModuleRegistry, type ModuleLoad, type ModuleRegistry } from './moduleRegistry.tsx'
import { buildPlatformMenu, buildRegistryMenu, moduleIsListed, type MenuItem } from './panelMenu.ts'
import { pathForTarget, viewFromLocation, type PanelLocation } from './panelPaths.ts'
import { inspectArea, type AreaInspection } from './permissionResolution.ts'
import { isPanelSuperAdmin } from './superAdmin.ts'
import { PanelViewerProvider, usePanelViewerName, type PanelViewer } from './panelViewer.ts'
import { type ModuleListState, type PanelBodyProps, type StoreListState } from './PanelViews.tsx'
import { moduleCodeForTarget, targetForMenuPage, type MenuPageId, type PanelTarget } from './sourcePages.ts'

type PlatformPanelProps = {
  area: LoginArea
  /** The username typed on the login form. Memory only. Absent for the local sample. */
  username?: string
  /** Parsed login user. Memory only. Sections read it from PanelViewerProvider. */
  user?: LoginUser | null
  /** Defaults to the one app registry. Tests can pass another list. This is not a second shell. */
  registry?: ModuleRegistry
  /** Local sample only. This is not a signed-in session and carries no token. */
  experimental?: boolean
  /** Clears the stored session and returns to login. Absent for the local sample. */
  onLogout?: () => void
}

type PanelChrome = {
  db: DemoDb
  now: number
  view: PanelLocation
  onOpen: (target: PanelTarget) => void
  onChange: (db: DemoDb) => void
  onToast: (message: string, ok?: boolean) => void
  storeList: StoreListState
  moduleList: ModuleListState
  gate: { state: string; message: string }
  Page: ComponentType<PanelBodyProps> | null
}

const PanelChromeContext = createContext<PanelChrome | null>(null)

function catalogClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false, gcTime: 0 } },
  })
}

export function RoutedPanelPage() {
  const chrome = useContext(PanelChromeContext)
  if (!chrome || chrome.view.page === 'not-found') return <EmptyState className="pp-empty" title="Not Found" />
  if (chrome.gate.state !== 'ready' || !chrome.Page) return <EmptyState className="pp-empty" title={chrome.gate.message} />
  const Page = chrome.Page
  return (
    <ModuleLoadBoundary resetKey={`${chrome.view.page}`}>
      <Page db={chrome.db} now={chrome.now} view={chrome.view} onOpen={chrome.onOpen} onChange={chrome.onChange} onToast={chrome.onToast} storeList={chrome.storeList} moduleList={chrome.moduleList} />
    </ModuleLoadBoundary>
  )
}

export function PlatformPanel(props: PlatformPanelProps) {
  if (useInRouterContext()) return <RoutedPlatformPanel {...props} />
  return <StatefulPlatformPanel {...props} />
}

function StatefulPlatformPanel(props: PlatformPanelProps) {
  const [view, setView] = useState<PanelLocation>({ page: 'dashboard' })
  return <PanelFrame {...props} view={view} onCommit={setView} routed={false} />
}

function RoutedPlatformPanel(props: PlatformPanelProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const parsed = viewFromLocation(location.pathname, location.search)
  const view = parsed ?? (props.experimental ? { page: 'dashboard' as const } : { page: 'not-found' as const })
  return (
    <PanelFrame
      {...props}
      view={view}
      routed
      locationPath={location.pathname}
      onCommit={(target) => navigate(pathForTarget(target, props.experimental))}
    />
  )
}

function PanelFrame({ area, username, user = null, registry = platformModuleRegistry, experimental = false, onLogout, view, onCommit, routed, locationPath }: PlatformPanelProps & {
  view: PanelLocation
  onCommit: (target: PanelTarget) => void
  routed: boolean
  locationPath?: string
}) {
  const superAdmin = isPanelSuperAdmin(username)
  const viewer: PanelViewer = { username: username ?? '', user }
  const menu = useMemo(
    () => (superAdmin ? buildRegistryMenu(registry) : buildPlatformMenu(area, registry)),
    [superAdmin, area, registry],
  )
  const areaState = superAdmin ? null : inspectArea(area)
  const [db, setDb] = useState<DemoDb>(() => createDemoDb())
  const [now] = useState(() => Date.now())
  const [storeAfterId, setStoreAfterId] = useState<string | null>(null)
  const [storeClient] = useState(catalogClient)
  const [moduleAfterId, setModuleAfterId] = useState<string | null>(null)
  const [moduleStatus, setModuleStatus] = useState<ModuleListState['status']>('')
  const [moduleClient] = useState(catalogClient)
  const [dark, setDark] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [openGroups, setOpenGroups] = useState<ReadonlySet<string>>(() => new Set())
  useEffect(() => {
    if (!locationPath) return
    setNavOpen(false)
  }, [locationPath])
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const accountRef = useRef<HTMLDivElement>(null)
  const [toasts, setToasts] = useState<{ id: number; text: string; ok: boolean }[]>([])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        document.getElementById('pp-search')?.focus()
      }
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setBellOpen(false)
        setAccountOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!accountOpen) return
    const onPointer = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node) || accountRef.current?.contains(target)) return
      setAccountOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [accountOpen])

  function toast(text: string, ok = true) {
    const id = Date.now() + Math.random()
    setToasts((items) => [...items, { id, text, ok }])
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 2800)
  }

  function toggleGroup(code: string) {
    setOpenGroups((current) => {
      const next = new Set(current)
      if (next.has(code)) next.delete(code)
      else next.add(code)
      return next
    })
  }

  function open(target: PanelTarget) {
    const code = moduleCodeForTarget(target)
    if (!superAdmin) {
      if (!inspectArea(area).ok) return
      if (code !== 'dashboard' && !moduleIsListed(area, code)) return
    }
    if (loadModule(code, registry).status !== 'ready') return
    onCommit(target)
    setNavOpen(false)
    setSearchOpen(false)
    setBellOpen(false)
    window.scrollTo(0, 0)
  }

  function onSidebarKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    if (event.repeat || event.defaultPrevented) return
    const target = event.target
    if (!(target instanceof HTMLElement) || target.tagName !== 'BUTTON') return
    const type = target.getAttribute('type')
    if (type === 'submit' || type === 'reset') return
    event.preventDefault()
    target.click()
  }

  const unread = db.notifications.filter((item) => !item.read).length
  const counts: Partial<Record<MenuPageId, number>> = {
    stores: db.stores.filter((store) => store.status === 'pending').length,
    users: db.users.filter((user) => user.status === 'pending').length,
    assignments: db.assignments.filter((item) => item.status === 'active' && item.expiry - now < 14 * 864e5 && item.expiry > now).length,
    notifications: unread,
  }
  const missing = view.page === 'not-found'
  const moduleCode = missing ? null : moduleCodeForTarget(view)
  const loaded = moduleCode ? loadModule(moduleCode, registry) : { status: 'unknown' as const }
  const Page = loaded.status === 'ready' ? loaded.Page : null
  const moduleAccessAllowed = superAdmin
    ? loaded.status === 'ready'
    : moduleCode === 'dashboard'
      ? areaState?.ok === true
      : moduleCode !== null && moduleIsListed(area, moduleCode)
  const gate = missing
    ? { state: 'not-found' as const, message: 'Not Found' }
    : superAdmin
      ? registryGate(loaded.status)
      : moduleGate(areaState ?? { ok: false, reason: 'invalid-area' }, moduleCode ?? 'dashboard', moduleAccessAllowed, loaded.status)
  const current = view.page === 'store' ? 'stores' : view.page === 'user' ? 'users' : view.page === 'not-found' ? '' : view.page
  const dashboardActive = current === 'dashboard'
  const dashboardReady = superAdmin
    ? loadModule('dashboard', registry).status === 'ready'
    : areaState?.ok === true && loadModule('dashboard', registry).status === 'ready'
  const menuItems: NavigationMenuItem[] = [
    ...(dashboardReady
      ? [{
          label: menu.dashboard.label,
          className: dashboardActive ? 'pp-link active' : 'pp-link',
          current: dashboardActive,
          icon: <Icon name="dashboard">{registry.get('dashboard')?.icon ?? '◫'}</Icon>,
          tooltip: menu.dashboard.label,
          onClick: () => open({ page: 'dashboard' }),
        }]
      : []),
    ...panelMenuItems(menu.items, current, open, toggleGroup, openGroups, counts, registry),
  ]
  const needle = query.trim()
  const users = needle.length < 2 ? [] : db.users.filter((user) => user.name.includes(needle) || user.mobile.includes(needle) || user.email.toLowerCase().includes(needle.toLowerCase()) || user.company.includes(needle)).slice(0, 5)
  const stores = needle.length < 2 ? [] : db.stores.filter((store) => store.name.includes(needle) || store.domain.includes(needle) || store.customDomain.includes(needle)).slice(0, 5)
  const modules = needle.length < 2 ? [] : db.modules.filter((item) => item.name.includes(needle) || item.slug.includes(needle)).slice(0, 4)

  return (
    <PanelViewerProvider viewer={viewer}>
    <div className={`platform-panel${dark ? ' dark' : ''}${collapsed ? ' collapsed' : ''}`} data-area={area.area_code} data-sample-session={experimental ? 'local' : undefined}>
      {experimental ? (
        <p className="pp-sample-banner" role="status">
          نمایش آزمایشی محلی. این ورود نیست. درخواست ورود فرستاده نشده و توکنی وجود ندارد. تغییرها فقط در همین صفحه می‌مانند.
        </p>
      ) : null}
      <div className="pp-app">
        <aside className={navOpen ? 'pp-side is-open' : 'pp-side'} id="pp-sidebar" onKeyDown={onSidebarKeyDown}>
          <div className="pp-brand">
            <div className="pp-mark">ج</div>
            <div className="pp-brand-text">
              <b>جوروب</b>
              <small>پنل مدیر پلتفرم</small>
            </div>
          </div>
          <NavigationMenu
            className="pp-nav"
            label={area.area_name}
            classNames={{ icon: 'pp-ico', label: 'pp-menu-label', badge: 'pp-count', tooltip: 'pp-menu-tip', tip: 'pp-tip' }}
            items={menuItems}
          />
          <div className="pp-foot">
            <button type="button" className="pp-collapse" onClick={() => setCollapsed((value) => !value)}>
              <span>⇥</span>
              <span className="pp-label">{collapsed ? 'باز کردن منو' : 'جمع کردن منو'}</span>
            </button>
          </div>
        </aside>
        {navOpen ? <button type="button" className="pp-overlay" aria-label="بستن منو" onClick={() => setNavOpen(false)} /> : null}
        <div className="pp-main">
          <header className="pp-header">
            <IconButton className="pp-icon pp-menu" weight="secondary" accessibleName="باز کردن منو" icon="menu" onClick={() => setNavOpen(true)}>☰</IconButton>
            <div className="pp-search">
              <span className="pp-find">⌕</span>
              <TextInput
                id="pp-search"
                placeholder="جستجو در کاربران، فروشگاه‌ها، ماژول‌ها…  (Ctrl+K)"
                value={query}
                onChange={(value) => { setQuery(value); setSearchOpen(value.trim().length >= 2) }}
                onFocus={() => setSearchOpen(query.trim().length >= 2)}
              />
              {searchOpen ? (
                <div className="pp-results">
                  <SearchSection title="کاربران" empty={users.length === 0}>
                    {users.map((user) => (
                      <Button key={user.id} weight="tertiary" type="button" onClick={() => open({ page: 'user', id: user.id })}>
                        <span>👤</span><span style={{ flex: 1 }}>{user.name}</span><span className="pp-faint pp-num">{fa(user.mobile)}</span>
                      </Button>
                    ))}
                  </SearchSection>
                  <SearchSection title="فروشگاه‌ها" empty={stores.length === 0}>
                    {stores.map((store) => (
                      <Button key={store.id} weight="tertiary" type="button" onClick={() => open({ page: 'store', id: store.id })}>
                        <span>{store.icon}</span><span style={{ flex: 1 }}>{store.name}</span><span className="pp-faint">{store.domain}</span>
                      </Button>
                    ))}
                  </SearchSection>
                  <SearchSection title="ماژول‌ها" empty={modules.length === 0}>
                    {modules.map((item) => (
                      <Button key={item.id} weight="tertiary" type="button" onClick={() => open({ page: 'modules' })}>
                        <span>{item.icon}</span><span style={{ flex: 1 }}>{item.name}</span><span className="pp-faint">{item.slug}</span>
                      </Button>
                    ))}
                  </SearchSection>
                  {users.length + stores.length + modules.length === 0 ? <EmptyState className="pp-empty" title="نتیجه‌ای پیدا نشد" /> : null}
                </div>
              ) : null}
            </div>
            <div className="pp-tools">
              <Button weight="secondary" type="button" className="pp-btn pp-btn-g pp-hide-sm" onClick={() => open({ page: 'stores' })}>+ فروشگاه جدید</Button>
              <IconButton className="pp-icon" weight="secondary" accessibleName="حالت تیره" icon="theme" title="حالت تیره" tooltip="حالت تیره" onClick={() => setDark((value) => !value)}>◐</IconButton>
              <div className="pp-bell">
                <IconButton className="pp-icon" weight="secondary" accessibleName={unread > 0 ? `اعلان‌ها، ${fa(unread)} خوانده‌نشده` : 'اعلان‌ها'} icon="notifications" onClick={() => setBellOpen((value) => !value)}>
                  🔔
                  {unread > 0 ? <span className="pp-badge-n">{fa(unread)}</span> : null}
                </IconButton>
                {bellOpen ? (
                  <div className="pp-drop">
                    <div className="pp-pad" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <b>اعلان‌ها</b>
                      <Button weight="tertiary" type="button" className="pp-note" onClick={() => { setDb({ ...db, notifications: db.notifications.map((item) => ({ ...item, read: true })) }); setBellOpen(false) }}>همه خوانده شد</Button>
                    </div>
                    {db.notifications.slice(0, 6).map((item) => (
                      <Button key={item.id} weight="tertiary" type="button" className={item.read ? 'pp-read' : undefined} onClick={() => open(item.target)}>
                        <span style={{ flex: 1, textAlign: 'right' }}>{item.text}<span className="pp-faint" style={{ display: 'block' }}>{item.text ? '' : ''}</span></span>
                      </Button>
                    ))}
                    <Button weight="tertiary" type="button" className="pp-note" onClick={() => open({ page: 'notifications' })}>مشاهدهٔ همه</Button>
                  </div>
                ) : null}
              </div>
              <div className="pp-who" ref={accountRef}>
                {onLogout ? (
                  <>
                    <button
                      type="button"
                      className="pp-who-trigger"
                      aria-expanded={accountOpen}
                      aria-haspopup="menu"
                      aria-controls="pp-account-menu"
                      onClick={() => {
                        setSearchOpen(false)
                        setBellOpen(false)
                        setAccountOpen((value) => !value)
                      }}
                    >
                      <span className="pp-avatar">{experimental ? 'ن' : <SignedInMark />}</span>
                      <span className="pp-who-text">
                        <b><SignedInName experimental={experimental} /></b>
                        <small>{experimental ? 'بدون ورود' : 'مدیر پلتفرم'}</small>
                      </span>
                    </button>
                    {accountOpen ? (
                      <div className="pp-drop pp-account" id="pp-account-menu" role="menu" aria-label="حساب">
                        <button type="button" role="menuitem" className="pp-account-item" onClick={() => { setAccountOpen(false); onLogout() }}>خروج از حساب</button>
                      </div>
                    ) : null}
                  </>
                ) : (
                  <>
                    <div className="pp-avatar">{experimental ? 'ن' : <SignedInMark />}</div>
                    <div>
                      <b><SignedInName experimental={experimental} /></b>
                      <small>{experimental ? 'بدون ورود' : 'مدیر پلتفرم'}</small>
                    </div>
                  </>
                )}
              </div>
            </div>
          </header>
          <main className="pp-view" data-module-state={gate.state} data-module-code={moduleCode ?? 'not-found'}>
            {routed ? (
              <PanelChromeContext.Provider value={{ db, now, view, onOpen: open, onChange: setDb, onToast: toast, storeList: { afterId: storeAfterId, onAfterId: setStoreAfterId, client: storeClient }, moduleList: { afterId: moduleAfterId, onAfterId: setModuleAfterId, status: moduleStatus, onStatus: setModuleStatus, client: moduleClient }, gate, Page }}>
                <Outlet />
              </PanelChromeContext.Provider>
            ) : view.page === 'not-found' ? (
              <EmptyState className="pp-empty" title="Not Found" />
            ) : (
              <ModuleLoadBoundary resetKey={`${moduleCode}:${view.page}`}>
                {gate.state === 'ready' && Page ? (
                  <Page db={db} now={now} view={view} onOpen={open} onChange={setDb} onToast={toast} storeList={{ afterId: storeAfterId, onAfterId: setStoreAfterId, client: storeClient }} moduleList={{ afterId: moduleAfterId, onAfterId: setModuleAfterId, status: moduleStatus, onStatus: setModuleStatus, client: moduleClient }} />
                ) : (
                  <EmptyState className="pp-empty" title={gate.message} />
                )}
              </ModuleLoadBoundary>
            )}
          </main>
        </div>
      </div>
      <div className="pp-toasts">
        {toasts.map((item) => <Toast key={item.id} className="pp-toast">{item.ok ? '✔' : '✖'} {item.text}</Toast>)}
      </div>
    </div>
    </PanelViewerProvider>
  )
}

function SignedInName({ experimental }: { experimental: boolean }) {
  const name = usePanelViewerName()
  return <>{experimental ? 'نمونهٔ محلی' : name}</>
}

function SignedInMark() {
  const name = usePanelViewerName()
  return <>{name.slice(0, 1)}</>
}

function SearchSection({ title, empty, children }: { title: string; empty: boolean; children: ReactNode }) {
  if (empty) return null
  return (
    <div>
      <p className="pp-sec">{title}</p>
      {children}
    </div>
  )
}

function panelMenuItems(
  items: readonly MenuItem[],
  current: string,
  onOpen: (target: PanelTarget) => void,
  onToggle: (code: string) => void,
  openGroups: ReadonlySet<string>,
  counts: Partial<Record<MenuPageId, number>>,
  registry: ModuleRegistry,
): NavigationMenuItem[] {
  return items.map((item) => panelMenuItem(item, current, onOpen, onToggle, openGroups, counts, registry))
}

function panelMenuItem(
  item: MenuItem,
  current: string,
  onOpen: (target: PanelTarget) => void,
  onToggle: (code: string) => void,
  openGroups: ReadonlySet<string>,
  counts: Partial<Record<MenuPageId, number>>,
  registry: ModuleRegistry,
): NavigationMenuItem {
  const iconName = item.page ?? item.code
  const registeredIcon = registry.get(iconName)?.icon
  const icon = <Icon name={iconName}>{registeredIcon ?? (item.children.length > 0 ? '▾' : '•')}</Icon>
  if (item.children.length > 0) {
    const nested = openGroups.has(item.code)
      ? panelMenuItems(item.children, current, onOpen, onToggle, openGroups, counts, registry)
      : undefined
    return {
      label: item.label,
      className: 'pp-group',
      icon,
      tooltip: item.label,
      onClick: () => onToggle(item.code),
      items: nested,
    }
  }
  const page = item.page
  const badge = menuBadge(page, counts)
  if (!page) {
    return { label: item.label, className: 'pp-link is-static', icon, tooltip: item.label }
  }
  const active = current === page
  return {
    label: item.label,
    className: active ? 'pp-link active' : 'pp-link',
    current: active,
    icon,
    badge,
    tooltip: item.label,
    onClick: () => onOpen(targetForMenuPage(page)),
  }
}

function menuBadge(page: MenuPageId | null, counts: Partial<Record<MenuPageId, number>>): ReactNode | undefined {
  if (page === null) return undefined
  const count = counts[page]
  if (count === undefined || count <= 0) return undefined
  return <Badge>{fa(count)}</Badge>
}

function registryGate(status: ModuleLoad['status']): { state: 'ready' | 'unknown' | 'unimplemented' | 'failed'; message: string } {
  if (status === 'ready') return { state: 'ready', message: '' }
  if (status === 'unknown') return { state: 'unknown', message: 'این ماژول شناخته نیست.' }
  if (status === 'unimplemented') return { state: 'unimplemented', message: 'این ماژول صفحه‌ای ندارد.' }
  return { state: 'failed', message: 'بارگذاری این بخش انجام نشد.' }
}

function moduleGate(
  areaState: AreaInspection,
  moduleCode: MenuPageId,
  allowed: boolean,
  status: ModuleLoad['status'],
): { state: 'ready' | 'invalid-area' | 'incomplete' | 'denied' | 'unknown' | 'unimplemented' | 'failed'; message: string } {
  if (!areaState.ok) {
    return areaState.reason === 'invalid-area'
      ? { state: 'invalid-area', message: 'این ناحیه معتبر نیست.' }
      : { state: 'incomplete', message: 'دادهٔ مجوز این ناحیه ناقص است.' }
  }
  if (moduleCode !== 'dashboard' && !allowed) return { state: 'denied', message: 'این بخش برای این ناحیه مجاز نیست.' }
  if (status === 'ready') return { state: 'ready', message: '' }
  if (status === 'unknown') return { state: 'unknown', message: 'این ماژول شناخته نیست.' }
  if (status === 'unimplemented') return { state: 'unimplemented', message: 'این ماژول صفحه‌ای ندارد.' }
  return { state: 'failed', message: 'بارگذاری این بخش انجام نشد.' }
}

class ModuleLoadBoundary extends Component<{ resetKey: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true }
  }

  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false })
  }

  render() {
    if (this.state.failed) return <EmptyState className="pp-empty" title="بارگذاری این بخش انجام نشد." />
    return this.props.children
  }
}
