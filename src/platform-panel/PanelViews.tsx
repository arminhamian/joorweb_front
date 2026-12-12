import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query'
import { Badge as SharedBadge, Breadcrumbs, Button, Card, ChartContainer, DataTable, Dialog, EmptyState, FormField, MetricCard, PageHeader, Pagination, SearchField, Select, Skeleton, TableToolbar, Tabs, TextInput, type SelectOption } from '@joorweb/shared-ui'
import { ColumnChart, LineChart } from './charts.tsx'
import { ModuleAddDialog } from './moduleAddDialog.tsx'
import { AttributeAddDialog } from './attributeAddDialog.tsx'
import { createDemoDb, type DemoDb } from './demoDb.ts'
import { moduleName, storeName, userName, walletBalance } from './demoDb.ts'
import {
  assignmentStatusLabel,
  fa,
  invoiceStatusLabel,
  jd,
  jdl,
  jdt,
  money,
  roleLabel,
  storeStatusLabel,
  toman,
  toneFor,
  txLabel,
  txSign,
  userStatusLabel,
} from './format.ts'
import { AssignmentRecordDialog, SampleConfirm, UserRecordDialog, WalletMoveDialog, sampleSaved } from './recordForms.tsx'
import { StoreCreateDialog } from './storeCreateDialog.tsx'
import { panelPaths } from './panelPaths.ts'
import type { MenuPageId, PanelTarget } from './sourcePages.ts'
import { usePanelViewerName } from './panelViewer.ts'
import { ModulesApi } from '../api/modulesApi.ts'
import type { ModuleCatalogGetResponse } from '../api/moduleCatalogGet.ts'
import { StoresApi } from '../api/storesApi.ts'
import { AttributesApi } from '../api/attributesApi.ts'
import type { PlatformStoreListItem, PlatformStoreRecord, PlatformStoresGetResponse } from '../api/platformStoresGet.ts'
import { currentStoredPanelSession } from '../panel-login/storedSession.ts'

function catalogClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false, gcTime: 0 } },
  })
}

const day = 864e5

export type StoreListState = {
  afterId: string | null
  onAfterId: (afterId: string | null) => void
  client: QueryClient
}

export type ModuleListState = {
  afterId: string | null
  onAfterId: (afterId: string | null) => void
  status: '' | 'active' | 'inactive'
  onStatus: (status: '' | 'active' | 'inactive') => void
  client: QueryClient
}

export type PanelBodyProps = {
  db: DemoDb
  now: number
  view: PanelTarget
  onOpen: (target: PanelTarget) => void
  onChange: (db: DemoDb) => void
  onToast: (message: string, ok?: boolean) => void
  storeList?: StoreListState
  moduleList?: ModuleListState
}

function Badge({ status, label }: { status: string; label: string }) {
  return <SharedBadge className={`pp-badge tone-${toneFor(status)}`}>{label}</SharedBadge>
}

function choices(all: string, items: readonly (readonly [string, string])[]): SelectOption[] {
  return [{ value: '', label: all }, ...items.map(([value, label]) => ({ value, label }))]
}

function Head({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <PageHeader
      className="pp-head"
      title={title}
      subtitle={sub}
      classNames={{ subtitle: 'pp-sub', actions: 'pp-actions' }}
      actions={children}
    />
  )
}

function dailyRevenue(db: DemoDb, now: number, count: number): number[] {
  const mrr = db.subscriptions.filter((item) => item.status === 'active').reduce((sum, item) => sum + item.price, 0)
  const extra = db.transactions.filter((item) => item.type === 'module' && now - item.date < count * day).reduce((sum, item) => sum + item.amount, 0)
  const daily = (mrr + extra) / count
  let seed = 77
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: count }, (_, index) => Math.max(0, Math.round(daily * (0.72 + 0.38 * Math.sin(index * 0.65) + 0.16 * Math.sin(index * 1.35)) * (0.88 + random() * 0.28))))
}

function Pager({ total, page, per, onPage }: { total: number; page: number; per: number; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / per))
  return (
    <div className="pp-pager">
      <span>{`نمایش ${fa(Math.min(total, (page - 1) * per + 1) || 0)} تا ${fa(Math.min(total, page * per))} از ${fa(total)} مورد`}</span>
      <Pagination label="صفحه‌ها" page={page} pageCount={pages} onPageChange={onPage} formatPage={fa} classNames={{ list: 'pp-pages' }} />
    </div>
  )
}

export function PanelModulePage(props: PanelBodyProps & { moduleCode: MenuPageId }) {
  switch (props.moduleCode) {
    case 'dashboard':
      return <Dashboard {...props} />
    case 'stores':
      return <StoresArea {...props} />
    case 'users':
      if (props.view.page === 'user') return <UserDetail {...props} id={props.view.id} />
      return <Users {...props} />
    case 'accounting':
      return <Accounting {...props} />
    case 'modules':
      return <Modules {...props} />
    case 'assignments':
      return <Assignments {...props} />
    case 'attributes':
      return <Attributes onToast={props.onToast} />
    case 'notifications':
      return <Notifications {...props} />
    case 'settings':
      return <Settings {...props} />
    default: {
      const unreachable: never = props.moduleCode
      return unreachable
    }
  }
}

export function PanelBody(props: PanelBodyProps) {
  const moduleCode = props.view.page === 'store' ? 'stores' : props.view.page === 'user' ? 'users' : props.view.page
  return <PanelModulePage {...props} moduleCode={moduleCode} />
}

function Dashboard({ db, now, onOpen }: PanelBodyProps) {
  const viewerName = usePanelViewerName()
  const activeStores = db.stores.filter((store) => store.status === 'active').length
  const activeUsers = db.users.filter((user) => user.status === 'active').length
  const mrr = db.subscriptions.filter((item) => item.status === 'active').reduce((sum, item) => sum + item.price, 0)
  const activeMods = db.modules.filter((item) => item.status === 'active').length
  const sales = useMemo(() => dailyRevenue(db, now, 30), [db, now])
  const labels = Array.from({ length: 30 }, (_, index) => jd(now - (29 - index) * day, { month: 'numeric', day: 'numeric' }))
  const parts: [string, number, string][] = [
    ['پایه', db.stores.filter((store) => store.plan === 'basic').length, '#94a3b8'],
    ['حرفه‌ای', db.stores.filter((store) => store.plan === 'pro').length, '#6366f1'],
    ['سازمانی', db.stores.filter((store) => store.plan === 'org').length, '#7c3aed'],
  ]
  const recent = db.transactions.slice(0, 7)
  const soon = db.assignments.filter((item) => item.status === 'active' && item.expiry - now < 14 * day && item.expiry > now)
  const newest = [...db.stores].sort((a, b) => b.created - a.created).slice(0, 5)
  return (
    <div>
      <Head title={viewerName === '' ? 'سلام، روز خوبی داشته باشید 👋' : `سلام ${viewerName}، روز خوبی داشته باشید 👋`} sub={`${jdl(now)} · خلاصهٔ وضعیت پلتفرم جوروب`}>
        <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={() => onOpen({ page: 'stores' })}>+ فروشگاه جدید</Button>
      </Head>
      <div className="pp-grid pp-kpis">
        <Kpi label="فروشگاه‌های فعال" value={fa(activeStores)} delta={`+${fa(2)}`} icon="🏬" tone="tone-indigo" />
        <Kpi label="کاربران فعال" value={fa(activeUsers)} delta={`+${fa(3)}`} icon="👥" tone="tone-sky" />
        <Kpi label="درآمد اشتراک ماهانه" value={money(mrr)} extra="تومان" delta="+۱۱٫۲٪" icon="💰" tone="tone-emerald" />
        <Kpi label="ماژول‌های فعال" value={`${fa(activeMods)} از ${fa(db.modules.length)}`} delta="۰٪" icon="🧩" tone="tone-violet" />
      </div>
      <div className="pp-grid pp-split pp-gap">
        <Card className="pp-card pp-pad">
          <ChartContainer
            label="روند درآمد ماژول و اشتراک"
            series={[{ id: 'revenue', label: 'مبلغ', points: sales.map((value, index) => ({ x: labels[index] ?? '', y: money(value) })) }]}
            table={false}
          >
            <p className="pp-faint">مبالغ به میلیون تومان · ۳۰ روز گذشته</p>
            <LineChart values={sales} labels={labels} />
          </ChartContainer>
        </Card>
        <Card className="pp-card pp-pad">
          <ChartContainer
            label="توزیع طرح فروشگاه‌ها"
            series={[{ id: 'plans', label: 'تعداد', points: parts.map(([label, value]) => ({ x: label, y: fa(value) })) }]}
            table={false}
          >
            <ColumnChart parts={parts} />
          </ChartContainer>
        </Card>
      </div>
      <div className="pp-grid pp-split pp-gap">
        <Card className="pp-card">
          <div className="pp-pad" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <b>آخرین تراکنش‌های حسابداری</b>
            <Button weight="tertiary" type="button" className="pp-note" onClick={() => onOpen({ page: 'accounting' })}>همهٔ حسابداری ←</Button>
          </div>
          <div className="pp-table-wrap">
            <DataTable
              label="آخرین تراکنش‌های حسابداری"
              rows={recent.map((tx) => ({ id: String(tx.id), tx }))}
              onRowClick={(row) => onOpen({ page: 'user', id: row.tx.userId })}
              columns={[
                { id: 'user', header: 'کاربر', cell: (row) => userName(db, row.tx.userId) },
                { id: 'desc', header: 'شرح', cell: (row) => <div className="pp-clip">{row.tx.desc}</div> },
                { id: 'date', header: 'تاریخ', cell: (row) => <span className="pp-num pp-muted">{jdt(row.tx.date)}</span> },
                { id: 'amount', header: 'مبلغ', cell: (row) => <span className={`pp-num ${txSign(row.tx.type) > 0 ? 'is-pos' : 'is-neg'}`}>{`${txSign(row.tx.type) > 0 ? '+' : '−'} ${toman(row.tx.amount)}`}</span> },
                { id: 'type', header: 'نوع', cell: (row) => <Badge status={row.tx.type} label={txLabel[row.tx.type]} /> },
              ]}
            />
          </div>
        </Card>
        <div className="pp-stack">
          <Card className="pp-card pp-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <b>فروشگاه‌های تازه</b>
              <Button weight="tertiary" type="button" className="pp-note" onClick={() => onOpen({ page: 'stores' })}>همه ←</Button>
            </div>
            <div className="pp-stack" style={{ marginTop: 12 }}>
              {newest.map((store) => (
                <Button key={store.id} weight="tertiary" type="button" className="pp-rowline" onClick={() => onOpen({ page: 'store', id: store.id })}>
                  <span>{store.icon}</span>
                  <span style={{ flex: 1 }}>
                    <b style={{ display: 'block' }}>{store.name}</b>
                    <span className="pp-faint">{userName(db, store.ownerId)} · {jd(store.created)}</span>
                  </span>
                  <Badge status={store.status} label={storeStatusLabel[store.status]} />
                </Button>
              ))}
            </div>
          </Card>
          <Card className="pp-card pp-pad">
            <b>ماژول‌های در حال انقضا</b>
            <div className="pp-stack" style={{ marginTop: 12 }}>
              {soon.length === 0 ? <p className="pp-note">مورد فوری‌ای نیست.</p> : soon.slice(0, 5).map((item) => (
                <Button key={item.id} weight="tertiary" type="button" className="pp-rowline" onClick={() => onOpen({ page: 'assignments' })}>
                  <span className="pp-kpi-ic tone-amber">⏳</span>
                  <span>
                    <span style={{ display: 'block' }}>{moduleName(db, item.moduleId)} · {userName(db, item.userId)}</span>
                    <span className="pp-faint">تا {jd(item.expiry)}</span>
                  </span>
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Kpi({ label, value, extra, delta, icon, tone }: { label: string; value: string; extra?: string; delta: string; icon: string; tone: string }) {
  return (
    <Card className="pp-card pp-pad pp-kpi">
      <MetricCard
        label={label}
        value={extra ? `${value} ${extra}` : value}
        icon={<span className={`pp-kpi-ic ${tone}`}>{icon}</span>}
        classNames={{ label: 'pp-note', value: 'pp-num' }}
      />
      <p className={delta.startsWith('−') ? 'pp-down' : 'pp-up'}>{delta} <span className="pp-faint">نسبت به ماه قبل</span></p>
    </Card>
  )
}

const storeEmpty = '—'
const storeSkeletonDelayMs = 150
function storePage(data: PlatformStoresGetResponse['data']): { rows: PlatformStoreListItem[]; total: string; hasMore: boolean; next: string | null } {
  if ('items' in data) {
    return { rows: data.items, total: data.total_count, hasMore: data.has_more, next: data.next_after_id }
  }
  return { rows: [], total: '0', hasMore: false, next: null }
}

function shownCount(value: string): string {
  if (!/^(0|[1-9][0-9]*)$/.test(value)) return storeEmpty
  return fa(value)
}

function blank(value: string | null | undefined): string {
  if (value === null || value === undefined || value.trim() === '') return storeEmpty
  return value
}

function isListItem(store: PlatformStoreRecord): store is PlatformStoreListItem {
  return 'active_modules' in store
}

function moduleCountLabel(count: number): string {
  return `${fa(String(count))} ماژول`
}

function useRequestSkeleton(pending: boolean): boolean {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!pending) {
      setVisible(false)
      return
    }
    const timer = setTimeout(() => setVisible(true), storeSkeletonDelayMs)
    return () => clearTimeout(timer)
  }, [pending])
  return visible
}

function shownTime(value: string): string {
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return value
  return jdt(parsed)
}

function StoresArea(props: PanelBodyProps) {
  const [localAfterId, setLocalAfterId] = useState<string | null>(null)
  const [localClient] = useState(catalogClient)
  const afterId = props.storeList ? props.storeList.afterId : localAfterId
  const onAfterId = props.storeList ? props.storeList.onAfterId : setLocalAfterId
  const client = props.storeList ? props.storeList.client : localClient
  const detail = props.view.page === 'store' && 'storeTypeCode' in props.view ? props.view : null
  const bareId = props.view.page === 'store' && 'storeId' in props.view && !('storeTypeCode' in props.view) ? props.view.storeId : null
  return (
    <QueryClientProvider client={client}>
      {detail ? (
        <StoreSummary {...props} storeId={detail.storeId} storeTypeCode={detail.storeTypeCode} />
      ) : bareId ? (
        <BareStore {...props} storeId={bareId} />
      ) : props.view.page === 'store' ? (
        <StoreRecordUnavailable />
      ) : (
        <StoresCatalog {...props} afterId={afterId} onAfterId={onAfterId} />
      )}
    </QueryClientProvider>
  )
}

function storeTypeIn(data: unknown, storeId: string): string | null {
  if (typeof data !== 'object' || data === null) return null
  if ('store_id' in data && 'store_type_code' in data) {
    const store = data as PlatformStoreRecord
    return store.store_id === storeId ? store.store_type_code : null
  }
  if (!('data' in data)) return null
  const body = (data as PlatformStoresGetResponse).data
  if ('items' in body) return body.items.find((item) => item.store_id === storeId)?.store_type_code ?? null
  return body.store.store_id === storeId ? body.store.store_type_code : null
}

function storeTypeFromCache(client: QueryClient, storeId: string): string | null {
  const entries = client.getQueriesData<PlatformStoresGetResponse>({ queryKey: ['platformStoresGet'] })
  for (const [, data] of entries) {
    const type = storeTypeIn(data, storeId)
    if (type) return type
  }
  return null
}

function BareStore(props: PanelBodyProps & { storeId: string }) {
  const client = useQueryClient()
  const signedIn = currentStoredPanelSession() !== null
  const cached = storeTypeFromCache(client, props.storeId)
  const list = useQuery({
    queryKey: ['platformStoresGet', null],
    enabled: signedIn && cached === null,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    queryFn: async () => {
      const result = await StoresApi.get({})
      if (!result.ok) throw new Error('catalog-request-failed')
      return result.body
    },
  })
  const type = cached ?? storeTypeIn(list.data, props.storeId)
  if (!signedIn || (list.isFetched && !type)) return <StoreRecordUnavailable />
  if (list.isError && !type) {
    return (
      <div className="pp-actions">
        <p className="pp-note">دریافت فروشگاه انجام نشد.</p>
        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => { void list.refetch() }}>تلاش دوباره</Button>
      </div>
    )
  }
  if (!type) return <StoreDetailSkeleton />
  return <StoreSummary {...props} storeId={props.storeId} storeTypeCode={type} />
}

const storeListNeeded = {
  search: 'جست‌وجوی نام، دامنه یا شهر API Required است. پارامتری در قرارداد نیست، درخواستی اضافه نشد، و فهرست فیلتر نشد.',
  status: 'فیلتر وضعیت API Required است. پارامتر و فهرست مقدار در قرارداد نیست، درخواستی اضافه نشد، و فهرست فیلتر نشد.',
  plan: 'فیلتر طرح API Required است. داده و قرارداد طرح در این فهرست نیست، درخواستی اضافه نشد، و فهرست فیلتر نشد.',
} as const

function StoreListFilters({ onNeed }: { onNeed: (message: string) => void }) {
  const [search, setSearch] = useState('')
  return (
    <div className="pp-store-filters" dir="rtl">
      <SearchField
        className="pp-store-search"
        classNames={{ input: 'pp-store-search-input' }}
        label="جست‌وجوی فروشگاه"
        id="pp-stores-search"
        placeholder="نام، دامنه یا شهر..."
        value={search}
        onChange={setSearch}
        onSearch={() => onNeed(storeListNeeded.search)}
      />
      <StoreListFilter label="همه وضعیت‌ها" onUse={() => onNeed(storeListNeeded.status)} />
      <StoreListFilter label="همه طرح‌ها" onUse={() => onNeed(storeListNeeded.plan)} />
    </div>
  )
}

function StoreListFilter({ label, onUse }: { label: string; onUse: () => void }) {
  return (
    <div
      className="pp-store-filter"
      onPointerDown={(event) => {
        event.preventDefault()
        onUse()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        onUse()
      }}
    >
      <Select
        className="pp-store-filter-input"
        aria-label={label}
        value=""
        onChange={() => onUse()}
        options={[{ value: '', label }]}
      />
    </div>
  )
}

function StoresCatalog({ onOpen, afterId, onAfterId }: PanelBodyProps & { afterId: string | null; onAfterId: (afterId: string | null) => void }) {
  const [creating, setCreating] = useState(false)
  const [moduleStoreId, setModuleStoreId] = useState<string | null>(null)
  const [needed, setNeeded] = useState<string | null>(null)
  const signedIn = currentStoredPanelSession() !== null
  const query = useQuery({
    queryKey: ['platformStoresGet', afterId],
    enabled: signedIn,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    queryFn: async () => {
      const result = await StoresApi.get(afterId ? { after_id: afterId } : {})
      if (!result.ok) throw new Error('catalog-request-failed')
      return result.body
    },
  })
  const page = query.data ? storePage(query.data.data) : null
  const showSkeleton = useRequestSkeleton(query.isLoading && !query.isError)
  const moduleStore = page?.rows.find((store) => store.store_id === moduleStoreId) ?? null
  return (
    <div className="pp-stores">
      <Head title="فروشگاه‌ها" sub={page ? `${shownCount(page.total)} فروشگاه` : 'فروشگاه‌ها'}>
        <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={() => setCreating(true)}>+ فروشگاه جدید</Button>
      </Head>
      {creating ? (
        <StoreCreateDialog
          key="new-store"
          onClose={() => setCreating(false)}
          onCreated={(storeId, storeTypeCode) => onOpen({ page: 'store', storeId, storeTypeCode })}
        />
      ) : null}
      <Card className="pp-card">
        <StoreListFilters onNeed={setNeeded} />
        {showSkeleton ? <StoreTableSkeleton /> : null}
        {query.isError ? (
          <div className="pp-actions">
            <p className="pp-note">دریافت فروشگاه‌ها انجام نشد.</p>
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => { void query.refetch() }}>تلاش دوباره</Button>
          </div>
        ) : null}
        {page && page.rows.length === 0 ? <EmptyState className="pp-empty-inline" title="فروشگاهی نیست" /> : null}
        {page && page.rows.length > 0 ? (
          <div className="pp-table-wrap">
            <DataTable
              label="فروشگاه‌ها"
              rows={page.rows.map((store) => ({ id: store.store_id, store }))}
              onRowClick={(row) => onOpen({ page: 'store', storeId: row.store.store_id, storeTypeCode: row.store.store_type_code })}
              columns={[
                {
                  id: 'name',
                  header: 'فروشگاه',
                  cell: (row) => (
                    <span className="pp-store-name">
                      <b>{blank(row.store.name)}</b>
                      <span className="pp-store-meta">
                        {`بالادست: ${blank(row.store.parent_store_name)} · ایجاد: ${shownTime(row.store.created_at)}`}
                      </span>
                    </span>
                  ),
                },
                { id: 'type', header: 'نوع', cell: (row) => <span dir="ltr">{blank(row.store.store_type_code)}</span> },
                { id: 'owner', header: 'مالک', cell: (row) => blank(row.store.owner_name) },
                { id: 'domain', header: 'دامنه', cell: (row) => <span dir="ltr">{blank(row.store.domain)}</span> },
                {
                  id: 'modules',
                  header: 'ماژول‌ها',
                  cell: (row) => row.store.active_modules.length === 0 ? storeEmpty : (
                    <button type="button" className="pp-store-module-count" onClick={() => setModuleStoreId(row.store.store_id)}>
                      {moduleCountLabel(row.store.active_modules.length)}
                    </button>
                  ),
                },
                {
                  id: 'status',
                  header: 'وضعیت',
                  cell: (row) => row.store.status.trim() === ''
                    ? storeEmpty
                    : <Badge status={row.store.status} label={shownStoreStatus(row.store.status)} />,
                },
              ]}
            />
          </div>
        ) : null}
        {page && (afterId || (page.hasMore && page.next)) ? (
          <div className="pp-actions">
            {afterId ? <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => onAfterId(null)}>از ابتدا</Button> : null}
            {page.hasMore && page.next ? <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => onAfterId(page.next)}>ادامه</Button> : null}
          </div>
        ) : null}
      </Card>
      {moduleStore ? (
        <div className="pp-modal">
          <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={() => setModuleStoreId(null)} />
          <Dialog
            open
            title="ماژول‌های فعال"
            onDismiss={() => setModuleStoreId(null)}
            className="pp-dialog"
            classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
          >
            <ul className="pp-store-module-list">
              {moduleStore.active_modules.map((item, index) => (
                <li key={`${item.module_code}:${index}`}>{blank(item.module_name)}</li>
              ))}
            </ul>
          </Dialog>
        </div>
      ) : null}
      {needed ? (
        <div className="pp-modal">
          <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={() => setNeeded(null)} />
          <Dialog
            open
            title="API Required"
            onDismiss={() => setNeeded(null)}
            className="pp-dialog"
            classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
          >
            <p>{needed}</p>
          </Dialog>
        </div>
      ) : null}
    </div>
  )
}

const moduleSkeletonRows = 10
const moduleSkeletonHeaders = ['ردیف', 'ماژول', 'کد', 'دسته', 'والد', 'وضعیت', 'تخصیص فعال', 'عملیات'] as const

function ModuleTableSkeleton() {
  const rows = Array.from({ length: moduleSkeletonRows }, (_, index) => ({ id: `module-skeleton-${index}` }))
  return (
    <div className="pp-table-wrap" aria-busy="true">
      <p className="pp-module-cue" role="status">در حال دریافت</p>
      <DataTable
        label="در حال دریافت ماژول‌ها"
        rows={rows}
        columns={moduleSkeletonHeaders.map((header) => ({
          id: header,
          header,
          cell: () => <Skeleton className="pp-module-skel" />,
        }))}
      />
    </div>
  )
}

function StoreTableSkeleton() {
  const rows = Array.from({ length: 4 }, (_, index) => ({ id: `store-skeleton-${index}` }))
  return (
    <div className="pp-table-wrap" aria-busy="true">
      <p className="pp-store-cue" role="status">در حال دریافت</p>
      <DataTable
        label="در حال دریافت فروشگاه‌ها"
        rows={rows}
        columns={['فروشگاه', 'نوع', 'مالک', 'دامنه', 'ماژول‌ها', 'وضعیت'].map((header) => ({
          id: header,
          header,
          cell: () => <Skeleton className={header === 'فروشگاه' ? 'pp-store-skel pp-store-skel-name' : 'pp-store-skel'} />,
        }))}
      />
    </div>
  )
}

function StoreRecordUnavailable() {
  return (
    <div>
      <Head title="فروشگاه پیدا نشد" />
      <EmptyState className="pp-empty" title="این فروشگاه وجود ندارد" />
    </div>
  )
}

function shownStoreStatus(status: string): string {
  return status === 'active' ? 'فعال' : status
}

function StoreTrail({ name, onOpen }: { name: string; onOpen: (target: PanelTarget) => void }) {
  return (
    <div onClick={(event) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (link?.getAttribute('href') !== panelPaths.stores) return
      event.preventDefault()
      onOpen({ page: 'stores' })
    }}>
      <Breadcrumbs
        label="مسیر فروشگاه"
        items={[
          { label: 'فروشگاه‌ها', href: panelPaths.stores },
          { label: name, current: true },
        ]}
        classNames={{ list: 'pp-store-crumbs', item: 'pp-store-crumb' }}
      />
    </div>
  )
}

function storeMark(name: string): string {
  const trimmed = name.trim()
  if (trimmed === '') return storeEmpty
  return Array.from(trimmed)[0] ?? storeEmpty
}

function StoreFact({ label, value, ltr = false }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div className="pp-store-fact">
      <dt>{label}</dt>
      <dd className={ltr ? 'pp-num' : undefined} dir={ltr ? 'ltr' : undefined}>{value}</dd>
    </div>
  )
}

const storeMissing = 'اطلاعات موجود نیست'
const storeBlocked = {
  edit: 'ویرایش فروشگاه API Required است. درخواستی فرستاده نشد.',
  suspend: 'تعلیق فروشگاه API Required است. وضعیت عوض نشد و درخواستی فرستاده نشد.',
  assign: 'تخصیص ماژول API Required است. منبع target_membership_id در قرارداد نیست و درخواستی فرستاده نشد.',
} as const

function slot(value: string | null | undefined, present: boolean): string {
  if (!present) return storeMissing
  return blank(value)
}

function StoreSummary({ onOpen, storeId, storeTypeCode }: PanelBodyProps & { storeId: string; storeTypeCode: string }) {
  const [blocked, setBlocked] = useState<string | null>(null)
  const signedIn = currentStoredPanelSession() !== null
  const query = useQuery({
    queryKey: ['platformStoresGet', 'detail', storeId, storeTypeCode],
    enabled: signedIn,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    queryFn: async () => {
      const result = await StoresApi.get({ target_store_id: storeId, store_type_code: storeTypeCode })
      if (!result.ok) throw new Error('catalog-request-failed')
      if (!('store' in result.body.data)) throw new Error('catalog-request-failed')
      return result.body.data.store
    },
  })
  const store = query.data
  const listed = store && isListItem(store) ? store : null
  const modules = listed?.active_modules ?? []
  const showSkeleton = useRequestSkeleton(query.isLoading && !query.isError)
  return (
    <div className="pp-stores pp-store-detail">
      <PageHeader
        className="pp-head pp-store-detail-head"
        title={store ? blank(store.name) : 'فروشگاه'}
        subtitle={store ? <StoreTrail name={blank(store.name)} onOpen={onOpen} /> : undefined}
        classNames={{ subtitle: 'pp-sub', actions: 'pp-actions pp-store-detail-actions' }}
        actions={(
          <>
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setBlocked(storeBlocked.edit)}>ویرایش</Button>
            <Button weight="secondary" type="button" className="pp-btn pp-store-suspend" onClick={() => setBlocked(storeBlocked.suspend)}>تعلیق فروشگاه</Button>
          </>
        )}
      />
      {showSkeleton ? <StoreDetailSkeleton /> : null}
      {query.isError ? (
        <div className="pp-actions">
          <p className="pp-note">دریافت فروشگاه انجام نشد.</p>
          <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => { void query.refetch() }}>تلاش دوباره</Button>
        </div>
      ) : null}
      {!query.isLoading && !query.isError && !store ? <EmptyState className="pp-empty" title="این فروشگاه وجود ندارد" /> : null}
      {store ? (
        <div className="pp-store-detail-grid">
          <div className="pp-store-side">
            <Card className="pp-card pp-store-info">
              <div className="pp-store-info-top">
                <span className="pp-store-mark" aria-hidden="true">{storeMark(store.name)}</span>
                <div>
                  <h2>{blank(store.name)}</h2>
                  {store.status.trim() === '' ? <span>{storeEmpty}</span> : <Badge status={store.status} label={shownStoreStatus(store.status)} />}
                </div>
              </div>
              <dl className="pp-store-facts">
                <StoreFact label="مالک" value={slot(listed?.owner_name, listed !== null)} />
                <StoreFact label="نوع فروشگاه" value={blank(store.store_type_code)} ltr />
                <StoreFact label="دامنه پلتفرم" value={slot(listed?.domain, listed !== null)} ltr />
                <StoreFact label="دامنه اختصاصی" value={storeMissing} ltr />
                <StoreFact label="شهر" value={storeMissing} />
                <StoreFact label="تلفن" value={storeMissing} ltr />
                <StoreFact label="تاریخ راه‌اندازی" value={shownTime(store.created_at)} />
              </dl>
              <div className="pp-store-stats">
                <div className="pp-store-stat">
                  <span>سفارش‌ها</span>
                  <strong>{storeEmpty}</strong>
                </div>
                <div className="pp-store-stat">
                  <span>فروش تجمعی</span>
                  <strong>{storeEmpty}</strong>
                </div>
              </div>
            </Card>
            <Card className="pp-card pp-store-subscription">
              <h2>اشتراک</h2>
              <dl className="pp-store-facts">
                <StoreFact label="نوع اشتراک" value={storeMissing} />
                <StoreFact label="وضعیت" value={storeMissing} />
                <StoreFact label="تمدید بعدی" value={storeMissing} />
              </dl>
            </Card>
          </div>
          <Card className="pp-card pp-store-modules-card">
            <div className="pp-store-modules-head">
              <h2 className="pp-store-modules-title">ماژول‌های این فروشگاه</h2>
              <Button weight="secondary" type="button" className="pp-btn pp-store-assign" onClick={() => setBlocked(storeBlocked.assign)}>تخصیص ماژول</Button>
            </div>
            <p className="pp-store-revoke-note">لغو در دسترس نیست: شناسهٔ عضویت در قرارداد نیست.</p>
            {modules.length === 0 ? <p className="pp-store-missing">{listed ? 'ماژولی نیست' : storeMissing}</p> : null}
            <div className="pp-table-wrap">
              <DataTable
                label="ماژول‌های این فروشگاه"
                rows={modules.map((item, index) => ({ id: `${item.module_code}:${index}`, item }))}
                columns={[
                  {
                    id: 'module',
                    header: 'ماژول',
                    cell: (row) => (
                      <span className="pp-store-module-cell">
                        <b>{blank(row.item.module_name)}</b>
                        <span className="pp-store-module-code" dir="ltr">{blank(row.item.module_code)}</span>
                      </span>
                    ),
                  },
                  { id: 'start', header: 'تاریخ شروع', cell: () => storeEmpty },
                  { id: 'end', header: 'تاریخ پایان', cell: () => storeEmpty },
                  { id: 'state', header: 'وضعیت', cell: () => storeEmpty },
                  {
                    id: 'action',
                    header: 'عملیات',
                    cell: () => (
                      <Button weight="tertiary" type="button" className="pp-btn pp-store-revoke" disabled>لغو</Button>
                    ),
                  },
                ]}
              />
            </div>
          </Card>
        </div>
      ) : null}
      {blocked ? (
        <div className="pp-modal">
          <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={() => setBlocked(null)} />
          <Dialog
            open
            title="API Required"
            onDismiss={() => setBlocked(null)}
            className="pp-dialog"
            classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
          >
            <p>{blocked}</p>
          </Dialog>
        </div>
      ) : null}
    </div>
  )
}

function StoreDetailSkeleton() {
  return (
    <div className="pp-store-detail-grid" aria-busy="true">
      <Card className="pp-card pp-store-info">
        <p className="pp-store-cue" role="status">در حال دریافت</p>
        <Skeleton className="pp-store-skel pp-store-skel-name" />
        {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="pp-store-skel" />)}
      </Card>
      <Card className="pp-card pp-store-modules-card">
        <Skeleton className="pp-store-skel" />
        {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="pp-store-skel" />)}
      </Card>
    </div>
  )
}

function Users({ db, onOpen, onChange, onToast }: PanelBodyProps) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [role, setRole] = useState('')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)
  const filtered = db.users.filter((user) => {
    const text = query.trim()
    const matches = text === '' || user.name.includes(text) || user.mobile.includes(text) || user.email.includes(text) || user.company.includes(text)
    return matches && (status === '' || user.status === status) && (role === '' || user.role === role)
  })
  const rows = filtered.slice((page - 1) * 10, page * 10)
  return (
    <div>
      <Head title="کاربران" sub={`${fa(db.users.length)} کاربر پلتفرم`}>
        <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={() => setCreating(true)}>+ افزودن کاربر</Button>
      </Head>
      {creating ? (
        <UserRecordDialog
          key="new-user"
          db={db}
          editingId={null}
          onClose={() => setCreating(false)}
          onSaved={onToast}
          onChange={(next) => {
            onChange(next)
            setQuery('')
            setStatus('')
            setRole('')
            setPage(Math.max(1, Math.ceil(next.users.length / 10)))
          }}
        />
      ) : null}
      <Card className="pp-card">
        <TableToolbar
          label="فیلتر کاربران"
          classNames={{ filters: 'pp-filters' }}
          filters={(
            <>
              <SearchField classNames={{ input: 'pp-input pp-wide' }} label="نام، موبایل، ایمیل یا شرکت" id="pp-users-search" placeholder="نام، موبایل، ایمیل یا شرکت…" value={query} onChange={(value) => { setQuery(value); setPage(1) }} />
              <Select className="pp-input pp-mid" aria-label="وضعیت کاربر" value={status} onChange={(value) => { setStatus(value); setPage(1) }} options={choices('همهٔ وضعیت‌ها', [['active', 'فعال'], ['pending', 'در انتظار'], ['suspended', 'معلق']])} />
              <Select className="pp-input pp-mid" aria-label="نقش کاربر" value={role} onChange={(value) => { setRole(value); setPage(1) }} options={choices('همهٔ نقش‌ها', Object.entries(roleLabel))} />
            </>
          )}
        />
        <div className="pp-table-wrap">
          <DataTable
            label="کاربران"
            rows={rows.map((user) => ({ id: String(user.id), user }))}
            onRowClick={(row) => onOpen({ page: 'user', id: row.user.id })}
            columns={[
              { id: 'name', header: 'کاربر', cell: (row) => <><b>{row.user.name}</b><div className="pp-faint" dir="ltr">{row.user.email}</div></> },
              { id: 'mobile', header: 'موبایل', cell: (row) => <span className="pp-num">{fa(row.user.mobile)}</span> },
              { id: 'role', header: 'نقش', cell: (row) => roleLabel[row.user.role] },
              { id: 'city', header: 'شهر', cell: (row) => row.user.city },
              { id: 'balance', header: 'موجودی', cell: (row) => <span className="pp-num">{toman(walletBalance(db, row.user.id))}</span> },
              { id: 'status', header: 'وضعیت', cell: (row) => <Badge status={row.user.status} label={userStatusLabel[row.user.status]} /> },
            ]}
          />
        </div>
        <Pager total={filtered.length} page={page} per={10} onPage={setPage} />
      </Card>
    </div>
  )
}

function UserDetail({ db, id, onOpen, onChange, onToast }: PanelBodyProps & { id: number }) {
  const [editing, setEditing] = useState(false)
  const [money, setMoney] = useState<'charge' | 'debit' | null>(null)
  const user = db.users.find((item) => item.id === id)
  if (!user) return <div><Head title="کاربر پیدا نشد" /><EmptyState className="pp-empty" title="این کاربر وجود ندارد" /></div>
  const txs = db.transactions.filter((item) => item.userId === user.id).slice(0, 12)
  const stores = db.stores.filter((item) => item.ownerId === user.id)
  return (
    <div>
      <Head title={user.name} sub={`${user.company} · عضو از ${jdl(user.joined)}`}>
        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setEditing(true)}>ویرایش</Button>
        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setMoney('charge')}>+ شارژ کیف پول</Button>
        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setMoney('debit')}>برداشت / بدهکار</Button>
        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => onOpen({ page: 'users' })}>کاربران</Button>
        {money ? (
          <WalletMoveDialog
            key={money}
            mode={money}
            userId={user.id}
            userName={user.name}
            db={db}
            onClose={() => setMoney(null)}
            onChange={onChange}
            onSaved={onToast}
          />
        ) : null}
        {editing ? (
          <UserRecordDialog
            key={user.id}
            db={db}
            editingId={user.id}
            onClose={() => setEditing(false)}
            onChange={onChange}
            onSaved={onToast}
          />
        ) : null}
      </Head>
      <Card className="pp-card pp-pad">
        <Badge status={user.status} label={userStatusLabel[user.status]} />
        <p>نقش: {roleLabel[user.role]}</p>
        <p>موجودی کیف پول: <b className="pp-num">{toman(walletBalance(db, user.id))}</b></p>
        <p>موبایل: <span className="pp-num" dir="ltr">{fa(user.mobile)}</span></p>
        <p>ایمیل: <span dir="ltr">{user.email}</span></p>
        <p>شهر: {user.city}</p>
        <p>آخرین ورود: {jdt(user.last)}</p>
      </Card>
      <Card className="pp-card pp-pad pp-gap">
        <b>فروشگاه‌ها</b>
        <div className="pp-stack" style={{ marginTop: 12 }}>
          {stores.length === 0 ? <p className="pp-note">فروشگاهی ثبت نشده.</p> : stores.map((store) => (
            <Button key={store.id} weight="tertiary" type="button" className="pp-rowline" onClick={() => onOpen({ page: 'store', id: store.id })}>
              <span>{store.icon}</span><span style={{ flex: 1 }}>{store.name}</span>
              <Badge status={store.status} label={storeStatusLabel[store.status]} />
            </Button>
          ))}
        </div>
      </Card>
      <Card className="pp-card pp-gap">
        <div className="pp-pad"><b>گردش کیف پول</b></div>
        <div className="pp-table-wrap">
          <table>
            <thead><tr><th className="pp-th">تاریخ</th><th className="pp-th">شرح</th><th className="pp-th">مبلغ</th><th className="pp-th">نوع</th></tr></thead>
            <tbody>
              {txs.length === 0 ? <tr><td className="pp-td" colSpan={4}>تراکنشی نیست</td></tr> : txs.map((tx) => (
                <tr key={tx.id}>
                  <td className="pp-td pp-num">{jdt(tx.date)}</td>
                  <td className="pp-td">{tx.desc}</td>
                  <td className={`pp-td pp-num ${txSign(tx.type) > 0 ? 'is-pos' : 'is-neg'}`}>{toman(tx.amount)}</td>
                  <td className="pp-td"><Badge status={tx.type} label={txLabel[tx.type]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function Accounting({ db, onOpen }: PanelBodyProps) {
  const total = db.wallets.reduce((sum, wallet) => sum + wallet.balance, 0)
  const month = db.transactions.filter((tx) => Date.now() - tx.date < 30 * day)
  const incoming = month.filter((tx) => txSign(tx.type) > 0).reduce((sum, tx) => sum + tx.amount, 0)
  const outgoing = month.filter((tx) => txSign(tx.type) < 0).reduce((sum, tx) => sum + tx.amount, 0)
  const openInvoices = db.invoices.filter((invoice) => invoice.status === 'overdue' || invoice.status === 'unpaid')
  return (
    <div>
      <Head title="حسابداری کاربران" sub="موجودی‌ها، گردش مالی و فاکتورهای پلتفرم" />
      <div className="pp-grid pp-kpis">
        <MetricCard className="pp-card pp-pad" classNames={{ label: 'pp-note', value: 'pp-num' }} label="مجموع موجودی کیف پول‌ها" value={toman(total)} />
        <MetricCard className="pp-card pp-pad" classNames={{ label: 'pp-note', value: 'pp-num' }} label="ورودی ۳۰ روز" value={toman(incoming)} />
        <MetricCard className="pp-card pp-pad" classNames={{ label: 'pp-note', value: 'pp-num' }} label="خروجی ۳۰ روز" value={toman(outgoing)} />
        <MetricCard className="pp-card pp-pad" classNames={{ label: 'pp-note', value: 'pp-num' }} label="فاکتور باز" value={`${fa(openInvoices.length)} مورد`} />
      </div>
      <Card className="pp-card pp-gap">
        <div className="pp-pad"><b>کیف پول کاربران</b></div>
        <div className="pp-table-wrap">
          <DataTable
            label="کیف پول کاربران"
            rows={db.users.map((user) => ({ id: String(user.id), user }))}
            onRowClick={(row) => onOpen({ page: 'user', id: row.user.id })}
            columns={[
              { id: 'name', header: 'کاربر', cell: (row) => row.user.name },
              { id: 'role', header: 'نقش', cell: (row) => roleLabel[row.user.role] },
              { id: 'balance', header: 'موجودی', cell: (row) => <span className="pp-num">{toman(walletBalance(db, row.user.id))}</span> },
            ]}
          />
        </div>
      </Card>
      <Card className="pp-card pp-pad pp-gap">
        <b>فاکتورهای باز</b>
        {openInvoices.length === 0 ? <p className="pp-note">فاکتور بازی نیست.</p> : openInvoices.slice(0, 8).map((invoice) => (
          <Button key={invoice.id} weight="tertiary" type="button" className="pp-rowline" onClick={() => onOpen({ page: 'user', id: invoice.userId })}>
            <b>{invoice.number}</b>
            <span className="pp-note">{userName(db, invoice.userId)} · {toman(invoice.amount)}</span>
            <Badge status={invoice.status} label={invoiceStatusLabel[invoice.status]} />
          </Button>
        ))}
      </Card>
    </div>
  )
}

const moduleNeeded = {
  edit: 'ویرایش ماژول API Required است. moduleEdit وصل نشد و درخواستی فرستاده نشد.',
  deactivate: 'غیرفعال‌سازی ماژول API Required است. وضعیت عوض نشد و درخواستی فرستاده نشد.',
  remove: 'حذف ماژول API Required است. درخواستی فرستاده نشد.',
} as const

const moduleDisplayPageSize = 10

async function loadModuleCatalog(status: ModuleListState['status'], signal: AbortSignal) {
  const pages: ModuleCatalogGetResponse['data'][] = []
  const cursors = new Set<string>()
  let after: string | null = null
  for (;;) {
    const result = await ModulesApi.get({
      ...(status === '' ? {} : { status }),
      ...(after ? { after_id: after } : {}),
    }, { signal })
    if (signal.aborted) throw new DOMException('The operation was aborted.', 'AbortError')
    if (!result.ok) throw new Error('catalog-request-failed')
    const data = result.body.data
    pages.push(data)
    const next = data.has_more ? data.next_after_id : null
    if (!next || cursors.has(next)) return pages
    cursors.add(next)
    after = next
  }
}

function chainModules(pages: ModuleCatalogGetResponse['data'][]) {
  const seen = new Set<string>()
  const items: ModuleCatalogGetResponse['data']['modules'] = []
  for (const page of pages) {
    for (const item of page.modules) {
      if (seen.has(item.module_id)) continue
      seen.add(item.module_id)
      items.push(item)
    }
  }
  return items
}

function shownModuleTotal(pages: ModuleCatalogGetResponse['data'][], loaded: number): number {
  const raw = pages[0]?.total_count ?? ''
  if (/^(0|[1-9][0-9]*)$/.test(raw)) {
    const count = Number(raw)
    if (Number.isSafeInteger(count) && count === loaded) return count
  }
  return loaded
}

function shownModuleCategory(category: string): string {
  if (category === 'common') return 'مشترک'
  if (category === 'specific') return 'اختصاصی'
  return category
}

function shownModuleStatus(status: string): string {
  if (status === 'active') return 'فعال'
  if (status === 'inactive') return 'غیرفعال'
  return status.trim() === '' ? '—' : status
}

function Modules(props: PanelBodyProps) {
  const [localAfterId, setLocalAfterId] = useState<string | null>(null)
  const [localStatus, setLocalStatus] = useState<ModuleListState['status']>('')
  const [localClient] = useState(catalogClient)
  const list = props.moduleList
  const afterId = list ? list.afterId : localAfterId
  const onAfterId = list ? list.onAfterId : setLocalAfterId
  const status = list ? list.status : localStatus
  const onStatus = list ? list.onStatus : setLocalStatus
  const client = list ? list.client : localClient
  return (
    <QueryClientProvider client={client}>
      <ModulesCatalog afterId={afterId} onAfterId={onAfterId} status={status} onStatus={onStatus} />
    </QueryClientProvider>
  )
}

function ModulesCatalog({
  afterId,
  onAfterId,
  status,
  onStatus,
}: {
  afterId: string | null
  onAfterId: (afterId: string | null) => void
  status: ModuleListState['status']
  onStatus: (status: ModuleListState['status']) => void
}) {
  const [notice, setNotice] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const [reading, setReading] = useState<string | null | undefined>(undefined)
  const listClient = useQueryClient()
  const [nameQuery, setNameQuery] = useState('')
  const [displayPage, setDisplayPage] = useState(1)
  const signedIn = currentStoredPanelSession() !== null
  useEffect(() => {
    setDisplayPage(1)
  }, [status])
  const query = useQuery({
    queryKey: ['ModulesApi.get', status],
    enabled: signedIn,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    queryFn: ({ signal }) => loadModuleCatalog(status, signal),
  })
  const showSkeleton = useRequestSkeleton(query.isLoading && !query.isError)
  const pages = query.data ?? null
  const loaded = pages ? chainModules(pages) : []
  const displayTotal = pages ? shownModuleTotal(pages, loaded.length) : 0
  const pageCount = displayTotal === 0 ? 0 : Math.ceil(displayTotal / moduleDisplayPageSize)
  const safePage = pageCount === 0 ? 1 : Math.min(displayPage, pageCount)
  const visible = loaded.slice((safePage - 1) * moduleDisplayPageSize, safePage * moduleDisplayPageSize)
  void afterId
  return (
    <div className="pp-modules">
      <Head title="مدیریت ماژول‌ها" sub={pages ? `${fa(displayTotal)} ماژول` : 'ماژول‌ها'}>
        <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={() => { setAdded(false); setAdding(true) }}>+ افزودن ماژول</Button>
      </Head>
      {added ? <p className="pp-note">ماژول ثبت شد.</p> : null}
      {adding ? (
        <ModuleAddDialog
          onClose={() => setAdding(false)}
          onCreated={() => {
            setAdded(true)
            setAdding(false)
            void listClient.invalidateQueries({ queryKey: ['ModulesApi.get', status] })
          }}
        />
      ) : null}
      {notice ? (
        <div className="pp-modal">
          <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={() => setNotice(null)} />
          <Dialog
            open
            title="API Required"
            onDismiss={() => setNotice(null)}
            className="pp-dialog"
            classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
          >
            <p>{notice}</p>
          </Dialog>
        </div>
      ) : null}
      {reading !== undefined ? (
        <div className="pp-modal">
          <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={() => setReading(undefined)} />
          <Dialog
            open
            title="توضیحات"
            onDismiss={() => setReading(undefined)}
            className="pp-dialog"
            classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
          >
            {reading && reading.trim() !== '' ? <p>{reading}</p> : <EmptyState className="pp-empty-inline" title="توضیحی نیست" />}
          </Dialog>
        </div>
      ) : null}
      <Card className="pp-card">
        <div className="pp-module-filters" dir="rtl">
          <SearchField
            className="pp-module-search"
            classNames={{ input: 'pp-module-search-input' }}
            label="جست‌وجوی نام ماژول"
            id="pp-modules-search"
            placeholder="جست‌وجوی نام ماژول..."
            value={nameQuery}
            onChange={setNameQuery}
          />
          <div className="pp-module-filter">
            <Select
              className="pp-module-filter-input"
              aria-label="وضعیت ماژول"
              value={status}
              onChange={(value) => {
                onStatus(value === 'active' || value === 'inactive' ? value : '')
                onAfterId(null)
              }}
              options={choices('همه وضعیت‌ها', [['active', 'فعال'], ['inactive', 'غیرفعال']])}
            />
          </div>
        </div>
        {showSkeleton ? <ModuleTableSkeleton /> : null}
        {query.isError ? (
          <div className="pp-actions">
            <p className="pp-note">دریافت ماژول‌ها انجام نشد.</p>
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => { void query.refetch() }}>تلاش دوباره</Button>
          </div>
        ) : null}
        {pages && loaded.length === 0 ? <EmptyState className="pp-empty-inline" title="ماژولی نیست" /> : null}
        {visible.length > 0 ? (
          <div className="pp-table-wrap">
            <DataTable
              label="ماژول‌ها"
              rows={visible.map((item, index) => ({ id: item.module_id, item, number: (safePage - 1) * moduleDisplayPageSize + index + 1 }))}
              columns={[
                { id: 'row', header: 'ردیف', cell: (row) => fa(row.number) },
                { id: 'name', header: 'ماژول', cell: (row) => <b>{row.item.module_name}</b> },
                { id: 'code', header: 'کد', cell: (row) => <span dir="ltr">{row.item.module_code}</span> },
                { id: 'category', header: 'دسته', cell: (row) => shownModuleCategory(row.item.category) },
                { id: 'parent', header: 'والد', cell: (row) => row.item.parent_module_name ?? '' },
                { id: 'status', header: 'وضعیت', cell: (row) => <Badge status={row.item.status} label={shownModuleStatus(row.item.status)} /> },
                { id: 'assignments', header: 'تخصیص فعال', cell: () => '-' },
                {
                  id: 'actions',
                  header: 'عملیات',
                  cell: (row) => (
                    <div className="pp-module-actions">
                      <Button weight="tertiary" type="button" className="pp-module-action" onClick={() => setNotice(moduleNeeded.edit)}>ویرایش</Button>
                      <Button weight="tertiary" type="button" className="pp-module-action pp-module-deactivate" onClick={() => setNotice(moduleNeeded.deactivate)}>غیرفعال</Button>
                      <Button weight="tertiary" type="button" className="pp-module-action pp-module-delete" onClick={() => setNotice(moduleNeeded.remove)}>حذف</Button>
                      <Button weight="tertiary" type="button" className="pp-module-action" onClick={() => setReading(row.item.description)}>توضیحات</Button>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        ) : null}
        {pageCount > 0 ? (
          <div className="pp-module-pager">
            <Button weight="secondary" type="button" className="pp-module-page-step" disabled={safePage <= 1} onClick={() => setDisplayPage(safePage - 1)}>قبلی</Button>
            <Pagination label="صفحه‌های نمایش" page={safePage} pageCount={pageCount} onPageChange={setDisplayPage} formatPage={fa} classNames={{ list: 'pp-pages' }} />
            <Button weight="secondary" type="button" className="pp-module-page-step" disabled={safePage >= pageCount} onClick={() => setDisplayPage(safePage + 1)}>بعدی</Button>
          </div>
        ) : null}
      </Card>
    </div>
  )
}

function Assignments({ db, onOpen, onChange, onToast }: PanelBodyProps) {
  const [tab, setTab] = useState<'user' | 'module'>('user')
  const [userId, setUserId] = useState(102)
  const [moduleId, setModuleId] = useState(2)
  const [creating, setCreating] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [cancelId, setCancelId] = useState<number | null>(null)
  const people = db.users.filter((user) => user.role !== 'partner')
  const selectedUser = people.find((user) => user.id === userId) ?? people[0]
  const selectedModule = db.modules.find((item) => item.id === moduleId) ?? db.modules[0]
  const rows = tab === 'user'
    ? db.assignments.filter((item) => item.userId === selectedUser?.id)
    : db.assignments.filter((item) => item.moduleId === selectedModule?.id)
  return (
    <div>
      <Head title="تخصیص ماژول به کاربر" sub={`${fa(db.assignments.filter((item) => item.status === 'active').length)} تخصیص فعال`}>
        <Tabs
          label="نمای تخصیص"
          value={tab}
          onValueChange={setTab}
          classNames={{ tablist: 'pp-tabs' }}
          tabs={[{ id: 'user', label: 'بر اساس کاربر' }, { id: 'module', label: 'بر اساس ماژول' }]}
        />
      </Head>
      <div className="pp-grid pp-split-3">
        <Card className="pp-card pp-pad pp-stack">
          {tab === 'user' ? people.map((user) => (
            <Button key={user.id} weight="tertiary" type="button" className="pp-rowline" onClick={() => setUserId(user.id)}>
              <b>{user.name}</b><span className="pp-faint">{user.company}</span>
            </Button>
          )) : db.modules.map((item) => (
            <Button key={item.id} weight="tertiary" type="button" className="pp-rowline" onClick={() => setModuleId(item.id)}>
              <span>{item.icon}</span><b>{item.name}</b>
            </Button>
          ))}
        </Card>
        <Card className="pp-card">
          <div className="pp-pad">
            <b>{tab === 'user' ? selectedUser?.name : selectedModule?.name}</b>
            {selectedUser && tab === 'user' ? <Button weight="tertiary" type="button" className="pp-note" onClick={() => onOpen({ page: 'user', id: selectedUser.id })}>پرونده کاربر</Button> : null}
            <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={() => setCreating(true)}>{tab === 'user' ? '+ تخصیص ماژول' : '+ تخصیص به کاربر'}</Button>
          </div>
          {creating ? (
            <AssignmentRecordDialog
              key={tab === 'user' ? `user-${selectedUser?.id ?? 0}` : `module-${selectedModule?.id ?? 0}`}
              db={db}
              editingId={null}
              presetUserId={tab === 'user' ? selectedUser?.id : undefined}
              presetModuleId={tab === 'module' ? selectedModule?.id : undefined}
              onClose={() => setCreating(false)}
              onSaved={onToast}
              onChange={(next) => {
                onChange(next)
                const created = next.assignments.find((item) => !db.assignments.some((old) => old.id === item.id))
                if (!created) return
                setTab('user')
                setUserId(created.userId)
                setModuleId(created.moduleId)
              }}
            />
          ) : null}
          {editingId !== null ? (
            <AssignmentRecordDialog
              key={editingId}
              db={db}
              editingId={editingId}
              onClose={() => setEditingId(null)}
              onSaved={onToast}
              onChange={(next) => {
                onChange(next)
                const edited = next.assignments.find((item) => item.id === editingId)
                if (!edited) return
                setUserId(edited.userId)
                setModuleId(edited.moduleId)
              }}
            />
          ) : null}
          <div className="pp-table-wrap">
            <table>
              <thead><tr><th className="pp-th">{tab === 'user' ? 'ماژول' : 'کاربر'}</th><th className="pp-th">فروشگاه</th><th className="pp-th">انقضا</th><th className="pp-th">وضعیت</th><th className="pp-th"></th></tr></thead>
              <tbody>
                {rows.length === 0 ? <tr><td className="pp-td" colSpan={5}><EmptyState className="pp-empty-inline" title="موردی نیست" /></td></tr> : rows.map((item) => (
                  <tr key={item.id}>
                    <td className="pp-td">{tab === 'user' ? moduleName(db, item.moduleId) : userName(db, item.userId)}</td>
                    <td className="pp-td">{storeName(db, item.storeId)}</td>
                    <td className="pp-td pp-num">{jd(item.expiry)}</td>
                    <td className="pp-td"><Badge status={item.status} label={assignmentStatusLabel[item.status]} /></td>
                    <td className="pp-td">{item.status === 'active' ? (
                      <div className="pp-actions">
                        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setEditingId(item.id)}>ویرایش</Button>
                        <Button weight="secondary" intent="destructive" type="button" className="pp-btn pp-btn-d" onClick={() => setCancelId(item.id)}>لغو تخصیص</Button>
                      </div>
                    ) : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      {cancelId !== null ? (
        <SampleConfirm
          title="تخصیص لغو شود؟"
          confirmLabel="لغو در نمونه"
          onDismiss={() => setCancelId(null)}
          onConfirm={() => {
            onChange({
              ...db,
              assignments: db.assignments.map((item) => item.id === cancelId ? { ...item, status: 'cancelled' } : item),
            })
            onToast(sampleSaved)
            setCancelId(null)
          }}
        />
      ) : null}
    </div>
  )
}

function Attributes({ onToast }: { onToast: PanelBodyProps['onToast'] }) {
  const [afterId, setAfterId] = useState<string | null>(null)
  const [history, setHistory] = useState<(string | null)[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [client] = useState(catalogClient)
  return (
    <QueryClientProvider client={client}>
      <AttributesCatalog
        onToast={onToast}
        afterId={afterId}
        history={history}
        selectedId={selectedId}
        onSelectedId={setSelectedId}
        onNext={(next) => {
          setHistory((previous) => [...previous, afterId])
          setAfterId(next)
          setSelectedId(null)
        }}
        onPrevious={() => {
          setAfterId(history[history.length - 1] ?? null)
          setHistory((previous) => previous.slice(0, -1))
          setSelectedId(null)
        }}
      />
    </QueryClientProvider>
  )
}

function schemaObject(value: unknown): Record<string, unknown> | null {
  if (typeof value === 'string') {
    try { return schemaObject(JSON.parse(value)) } catch { return null }
  }
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown> : null
}

function schemaValue(value: unknown): string {
  return typeof value === 'string' ? value : JSON.stringify(value) ?? '—'
}

const attributeUnitLabels: Record<string, string> = { hour: 'ساعت', day: 'روز', month: 'ماه', year: 'سال' }

function AttributeSchemaView({ value }: { value: unknown }) {
  const schema = schemaObject(value)
  const properties = schemaObject(schema?.properties)
  const required = Array.isArray(schema?.required) ? schema.required : []
  const fields = properties ? Object.entries(properties) : schema ? [['مقدار', schema] as const] : []
  return (
    <div className="pp-attribute-schema">
      <h3>ساختار مقدار</h3>
      {fields.length > 0 ? <div className="pp-attribute-fields">
        {fields.map(([name, raw]) => {
          const field = schemaObject(raw)
          const options = Array.isArray(field?.enum) ? field.enum : null
          return <div className="pp-attribute-field" key={name}>
            <div className="pp-attribute-field-head"><b>{name === 'unit' ? 'واحد' : name === 'value' ? 'مقدار' : name}</b><span dir="ltr">{name}</span>{required.includes(name) ? <span>الزامی</span> : null}</div>
            {options ? <div className="pp-attribute-options">{options.map((option, index) => <span className="pp-attribute-option" key={index}><small>{fa(index + 1)}</small><span dir="auto">{name === 'unit' && typeof option === 'string' && attributeUnitLabels[option] ? `${attributeUnitLabels[option]} (${option})` : schemaValue(option)}</span></span>)}</div> : null}
            {!options ? <p className="pp-note">{typeof field?.type === 'string' ? `نوع: ${field.type}` : 'مقدار آزاد'}{typeof field?.minLength === 'number' ? ` · حداقل ${fa(field.minLength)} نویسه` : ''}{typeof field?.minimum === 'number' ? ` · حداقل ${fa(field.minimum)}` : ''}{typeof field?.maximum === 'number' ? ` · حداکثر ${fa(field.maximum)}` : ''}</p> : null}
          </div>
        })}
      </div> : <p className="pp-note">قالب مشخصی برای مقدار ثبت نشده است.</p>}
      <details className="pp-attribute-raw"><summary>نمایش قالب فنی</summary><pre dir="ltr">{typeof value === 'string' ? value : JSON.stringify(value, null, 2) ?? '—'}</pre></details>
    </div>
  )
}

function AttributesCatalog({
  afterId, history, selectedId, onSelectedId, onNext, onPrevious, onToast,
}: {
  afterId: string | null
  history: (string | null)[]
  selectedId: string | null
  onSelectedId: (id: string) => void
  onNext: (id: string) => void
  onPrevious: () => void
  onToast: PanelBodyProps['onToast']
}) {
  const [notice, setNotice] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const listClient = useQueryClient()
  const query = useQuery({
    queryKey: ['AttributesApi.get', afterId],
    enabled: currentStoredPanelSession() !== null,
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await AttributesApi.get({ after_id: afterId, limit: 50 }, { signal })
      if (!result.ok) throw new Error('attributes-request-failed')
      return result.body.data
    },
  })
  const items = query.data?.items ?? []
  const selected = items.find((item) => item.id === selectedId) ?? items[0] ?? null
  const pagination = query.data?.pagination
  return (
    <div className="pp-attributes">
      <Head title="مدیریت اتریبیوت‌ها" sub="تعریف ویژگی‌های قابل اعمال روی فروشگاه، کاربر، ماژول یا کالا">
        <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={() => setAdding(true)}>+ اتریبیوت جدید</Button>
      </Head>
      <div className="pp-attributes-layout">
        <Card className="pp-card pp-pad pp-attribute-detail">
          {query.isPending ? <p className="pp-note">در حال دریافت اتریبیوت‌ها...</p> : null}
          {query.isError ? (
            <div className="pp-actions"><p className="pp-note">دریافت اتریبیوت‌ها انجام نشد.</p>
              <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => { void query.refetch() }}>تلاش دوباره</Button>
            </div>
          ) : null}
          {query.isSuccess && !selected ? <EmptyState className="pp-empty-inline" title="اتریبیوتی نیست" /> : null}
          {selected ? (
            <>
              <div className="pp-attribute-detail-head">
                <div><h2>{selected.persian_name || selected.title}</h2>
                  <p className="pp-note">نوع: {selected.type} · وضعیت: {selected.isDeactive ? 'غیرفعال' : 'فعال'} · شناسه: <span dir="ltr">{selected.id}</span></p>
                </div>
                <div className="pp-actions">
                  <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setNotice('ویرایش اتریبیوت هنوز به API متصل نشده است.')}>ویرایش</Button>
                  <Button weight="secondary" type="button" className="pp-btn pp-btn-d" onClick={() => setNotice('حذف اتریبیوت در قرارداد فعلی این صفحه پیاده‌سازی نشده است.')}>حذف</Button>
                </div>
              </div>
              <div className="pp-attribute-info">
                <h3>تعریف اتریبیوت</h3>
                <p>{selected.definition_meaning || 'توضیحی برای این اتریبیوت ثبت نشده است.'}</p>
                <div className="pp-attribute-facts">
                  <div><span>عنوان</span><strong dir="ltr">{selected.title}</strong></div>
                  <div><span>نوع مقدار</span><strong dir="ltr">{selected.type}</strong></div>
                  <div><span>شناسهٔ قالب</span><strong dir="ltr">{selected.schema_id}</strong></div>
                  <div><span>منبع</span><strong>{selected.is_system ? 'سیستمی' : 'غیرسیستمی'}</strong></div>
                </div>
              </div>
              <AttributeSchemaView value={selected.value_schema} />
            </>
          ) : null}
        </Card>
        <Card className="pp-card pp-attribute-list">
          <div className="pp-attribute-list-items">
            {items.map((item) => (
              <Button key={item.id} weight="tertiary" type="button" className={`pp-attribute-item${selected?.id === item.id ? ' is-selected' : ''}`} onClick={() => onSelectedId(item.id)}>
                <span className="pp-attribute-icon">{item.type === 'color' ? '🎨' : item.type === 'number' ? '#' : item.type === 'text' ? 'Aa' : '☰'}</span>
                <span className="pp-attr-name"><b>{item.persian_name || item.title}</b><span className="pp-faint">{item.title} · {item.type} · {item.isDeactive ? 'غیرفعال' : 'فعال'}</span></span>
              </Button>
            ))}
          </div>
          {query.isSuccess ? <div className="pp-attribute-pagination">
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" disabled={history.length === 0} onClick={onPrevious}>قبلی</Button>
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" disabled={!pagination?.has_more || !pagination.next_after_id} onClick={() => { if (pagination?.next_after_id) onNext(pagination.next_after_id) }}>بعدی</Button>
          </div> : null}
        </Card>
      </div>
      {adding ? <AttributeAddDialog onClose={() => setAdding(false)} onCreated={(id) => {
        setAdding(false)
        onToast(`اتریبیوت ثبت شد. شناسه: ${id}`)
        void listClient.invalidateQueries({ queryKey: ['AttributesApi.get'] })
      }} /> : null}
      {notice ? <div className="pp-modal"><button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={() => setNotice(null)} /><Dialog open title="نیاز به اتصال API" onDismiss={() => setNotice(null)} className="pp-dialog" classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}><p>{notice}</p></Dialog></div> : null}
    </div>
  )
}

function Notifications({ db, onOpen, onChange }: PanelBodyProps) {
  const icons = { store: '🏬', pay: '💳', module: '🧩', user: '👤' }
  return (
    <div>
      <Head title="اعلان‌ها" sub={`${fa(db.notifications.filter((item) => !item.read).length)} اعلان خوانده‌نشده`}>
        <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => onChange({ ...db, notifications: db.notifications.map((item) => ({ ...item, read: true })) })}>همه خوانده شد</Button>
      </Head>
      <Card className="pp-card">
        {db.notifications.map((item) => (
          <Button key={item.id} weight="tertiary" type="button" className={item.read ? 'pp-rowline pp-read' : 'pp-rowline pp-unread'} onClick={() => onOpen(item.target)}>
            <span>{icons[item.kind]}</span>
            <span style={{ flex: 1, textAlign: 'right' }}>{item.text}<span className="pp-faint" style={{ display: 'block' }}>{jdt(item.at)}</span></span>
          </Button>
        ))}
      </Card>
    </div>
  )
}

function Settings({ db, onChange, onToast }: PanelBodyProps) {
  const [form, setForm] = useState(db.settings)
  const [confirmReset, setConfirmReset] = useState(false)
  return (
    <form onSubmit={(event) => { event.preventDefault(); onChange({ ...db, settings: form }); onToast(sampleSaved) }}>
      <Head title="تنظیمات پلتفرم" sub="پیکربندی کلی جوروب">
        <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={(event) => event.currentTarget.form?.requestSubmit()}>ذخیرهٔ تنظیمات</Button>
      </Head>
      <Card className="pp-card pp-pad pp-form">
        <b>مشخصات حقوقی</b>
        <FormField label="نام پلتفرم" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" value={form.name} onChange={(value) => setForm({ ...form, name: value })} />} />
        <FormField label="نام حقوقی" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" value={form.legal} onChange={(value) => setForm({ ...form, legal: value })} />} />
        <FormField label="تلفن پشتیبانی" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" dir="ltr" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />} />
        <FormField label="ایمیل" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" dir="ltr" value={form.email} onChange={(value) => setForm({ ...form, email: value })} />} />
        <FormField label="آدرس" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" value={form.address} onChange={(value) => setForm({ ...form, address: value })} />} />
        <FormField label="خط پیامک" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" dir="ltr" value={form.smsLine} onChange={(value) => setForm({ ...form, smsLine: value })} />} />
      </Card>
      <Card className="pp-card pp-pad pp-gap">
        <b>نگهداری داده</b>
        <p className="pp-note">بازنشانی، داده‌های نمونهٔ همین نمایش را به حالت اول برمی‌گرداند و در مرورگر ذخیره نمی‌شود.</p>
        {confirmReset ? (
          <div className="pp-actions" style={{ marginTop: 12 }}>
            <Button weight="secondary" intent="destructive" type="button" className="pp-btn pp-btn-d" onClick={() => { const fresh = createDemoDb(); onChange(fresh); setForm(fresh.settings); setConfirmReset(false); onToast('داده‌ها بازنشانی شد') }}>بازنشانی داده‌های نمونه</Button>
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => setConfirmReset(false)}>انصراف</Button>
          </div>
        ) : <div style={{ marginTop: 12 }}><Button weight="secondary" intent="destructive" type="button" className="pp-btn pp-btn-d" onClick={() => setConfirmReset(true)}>بازنشانی</Button></div>}
      </Card>
    </form>
  )
}
