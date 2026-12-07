import type { PanelTarget } from './sourcePages.ts'

export type DemoModule = {
  id: number
  name: string
  slug: string
  icon: string
  description: string
  price: number
  plan: 'free' | 'basic' | 'pro' | 'org' | 'addon'
  status: 'active' | 'inactive'
  version: string
}

export type DemoUser = {
  id: number
  name: string
  mobile: string
  email: string
  city: string
  role: 'admin' | 'merchant' | 'partner'
  status: 'active' | 'pending' | 'suspended'
  joined: number
  last: number
  company: string
  nid: string
}

export type DemoStore = {
  id: number
  name: string
  slug: string
  domain: string
  customDomain: string
  ownerId: number
  plan: 'basic' | 'pro' | 'org'
  status: 'active' | 'pending' | 'suspended'
  created: number
  city: string
  icon: string
  phone: string
  orders: number
  revenue: number
}

export type DemoAssignment = {
  id: number
  userId: number
  moduleId: number
  status: 'active' | 'pending' | 'expired' | 'cancelled'
  start: number
  expiry: number
  storeId: number
  note: string
}

export type DemoSubscription = {
  id: number
  userId: number
  storeId: number
  plan: 'basic' | 'pro' | 'org'
  price: number
  start: number
  renew: number
  status: 'active' | 'past_due' | 'cancelled'
}

export type DemoInvoice = {
  id: number
  userId: number
  storeId: number
  number: string
  date: number
  due: number
  amount: number
  status: 'paid' | 'unpaid' | 'overdue' | 'cancelled'
  items: { name: string; amount: number }[]
}

export type DemoTransaction = {
  id: number
  userId: number
  type: 'charge' | 'refund' | 'debit' | 'subscription' | 'module'
  amount: number
  date: number
  desc: string
  method: string
  ref: string
}

export type DemoAttribute = {
  id: number
  name: string
  slug: string
  type: 'text' | 'number' | 'select' | 'color'
  required: boolean
  entity: 'store' | 'user' | 'module' | 'product'
  values: { id: number; name: string; color?: string }[]
}

export type DemoNotification = {
  id: number
  text: string
  at: number
  kind: 'store' | 'pay' | 'module' | 'user'
  read: boolean
  target: PanelTarget
}

export type DemoSettings = {
  name: string
  legal: string
  phone: string
  email: string
  address: string
  smsLine: string
  vat: number
}

export type DemoDb = {
  modules: DemoModule[]
  users: DemoUser[]
  stores: DemoStore[]
  assignments: DemoAssignment[]
  subscriptions: DemoSubscription[]
  invoices: DemoInvoice[]
  transactions: DemoTransaction[]
  wallets: { userId: number; balance: number }[]
  attributes: DemoAttribute[]
  notifications: DemoNotification[]
  settings: DemoSettings
}

const day = 864e5
const planPrice = { basic: 490000, pro: 1290000, org: 3900000 } as const

export function createDemoDb(now = Date.now()): DemoDb {
  let state = 42
  const rnd = () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
  const pick = <T,>(items: readonly T[]): T => items[Math.floor(rnd() * items.length)] ?? items[0]
  const ri = (min: number, max: number) => min + Math.floor(rnd() * (max - min + 1))

  const modules: DemoModule[] = [
    { id: 1, name: 'فروشگاه‌ساز', slug: 'store-builder', icon: '🏪', description: 'هستهٔ ساخت فروشگاه، قالب‌ها، صفحه‌ساز و مدیریت کالا و سفارش.', price: 0, plan: 'free', status: 'active', version: '۳.۲.۱' },
    { id: 2, name: 'درگاه پرداخت', slug: 'payment-gateway', icon: '💳', description: 'اتصال به زرین‌پال، آیدی‌پی، ملت و کارت‌به‌کارت با تسویه خودکار.', price: 190000, plan: 'basic', status: 'active', version: '۲.۸.۰' },
    { id: 3, name: 'پیامک و اعلان', slug: 'sms-notify', icon: '📱', description: 'ارسال پیامک سفارش، کد تأیید و اعلان‌های درون‌برنامه‌ای.', price: 140000, plan: 'basic', status: 'active', version: '۱.۹.۴' },
    { id: 4, name: 'انبارداری پیشرفته', slug: 'advanced-inventory', icon: '🏬', description: 'انبار چندمکانه، ورود و خروج کالا، هشدار موجودی و بارکد.', price: 240000, plan: 'pro', status: 'active', version: '۲.۱.۰' },
    { id: 5, name: 'باشگاه مشتریان', slug: 'loyalty', icon: '⭐', description: 'امتیاز، سطح مشتریان، کوپن اختصاصی و کمپین بازگشت.', price: 290000, plan: 'pro', status: 'active', version: '۱.۶.۲' },
    { id: 6, name: 'چندفروشگاهی', slug: 'multistore', icon: '🕸️', description: 'مدیریت چند فروشگاه از یک حساب با موجودی و دامنهٔ جدا.', price: 390000, plan: 'org', status: 'active', version: '۱.۳.۰' },
    { id: 7, name: 'سئو و بازاریابی', slug: 'seo-marketing', icon: '📈', description: 'نقشهٔ سایت، اسنیپت، کمپین تخفیف و اتصال به گوگل آنالیتیکس.', price: 220000, plan: 'pro', status: 'active', version: '۲.۰.۵' },
    { id: 8, name: 'حسابداری و مالیات', slug: 'accounting-tax', icon: '📒', description: 'فاکتور رسمی، ارزش افزوده، گزارش فصلی و خروجی حسابداری.', price: 320000, plan: 'org', status: 'active', version: '۱.۴.۱' },
    { id: 9, name: 'اپلیکیشن موبایل', slug: 'mobile-app', icon: '📲', description: 'خروجی اپ اندروید و Progressive Web App با پوش‌نوتیفیکیشن.', price: 490000, plan: 'addon', status: 'active', version: '۱.۱.۸' },
    { id: 10, name: 'دستیار هوشمند', slug: 'ai-assistant', icon: '✨', description: 'پاسخگویی به مشتری، پیشنهاد کالا و تولید توضیح محصول با هوش مصنوعی.', price: 350000, plan: 'addon', status: 'active', version: '۰.۹.۳' },
    { id: 11, name: 'حمل‌ونقل هوشمند', slug: 'smart-shipping', icon: '🚚', description: 'اتصال به تیپاکس، پست، الوپیک و محاسبهٔ خودکار هزینهٔ ارسال.', price: 180000, plan: 'basic', status: 'active', version: '۲.۳.۲' },
    { id: 12, name: 'نظرات و پرسش', slug: 'reviews-qa', icon: '💬', description: 'نظرات تأییدشده، پرسش و پاسخ کالا و امتیاز ستاره‌ای.', price: 90000, plan: 'addon', status: 'inactive', version: '۱.۰.۰' },
  ]

  const users: DemoUser[] = [
    { id: 101, name: 'آرمین حامیان', mobile: '09121112333', email: 'armin@joorweb.ir', city: 'تهران', role: 'admin', status: 'active', joined: now - 400 * day, last: now - 2 * 36e5, company: 'جوروب', nid: '0071234561' },
    { id: 102, name: 'نگار سلطانی', mobile: '09351234567', email: 'negar@digistyle.ir', city: 'تهران', role: 'merchant', status: 'active', joined: now - 320 * day, last: now - 5 * 36e5, company: 'دیجی‌استایل', nid: '0087654321' },
    { id: 103, name: 'بهروز کاظمی', mobile: '09191234567', email: 'behrooz@mobilekade.ir', city: 'کرج', role: 'merchant', status: 'active', joined: now - 280 * day, last: now - 12 * 36e5, company: 'موبایل‌کده', nid: '0059988776' },
    { id: 104, name: 'ترانه مرادی', mobile: '09901234567', email: 'taraneh@golbaran.ir', city: 'شیراز', role: 'merchant', status: 'active', joined: now - 210 * day, last: now - 8 * 36e5, company: 'گل‌باران', nid: '0041122334' },
    { id: 105, name: 'کامران یزدی', mobile: '09211234567', email: 'kamran@parsehbook.ir', city: 'یزد', role: 'merchant', status: 'active', joined: now - 190 * day, last: now - 30 * 36e5, company: 'کتاب‌سرای پارسه', nid: '0065566778' },
    { id: 106, name: 'شیما کاظمی', mobile: '09121119876', email: 'shima@homelife.ir', city: 'اصفهان', role: 'merchant', status: 'active', joined: now - 150 * day, last: now - 3 * 36e5, company: 'خانه و زندگی', nid: '0032211445' },
    { id: 107, name: 'کیان قاسمی', mobile: '09131112233', email: 'kian@fitline.ir', city: 'تبریز', role: 'merchant', status: 'active', joined: now - 120 * day, last: now - 18 * 36e5, company: 'فیت‌لاین', nid: '0023344556' },
    { id: 108, name: 'حسین صادقی', mobile: '09141115566', email: 'hosein@khorakland.ir', city: 'مشهد', role: 'merchant', status: 'active', joined: now - 95 * day, last: now - 6 * 36e5, company: 'خوراک‌لند', nid: '0019988776' },
    { id: 109, name: 'آرش رحیمی', mobile: '09151117788', email: 'arash@charmkashan.ir', city: 'کاشان', role: 'merchant', status: 'active', joined: now - 80 * day, last: now - 40 * 36e5, company: 'چرم دست‌دوز کاشان', nid: '0091122334' },
    { id: 110, name: 'مریم نوری', mobile: '09161119900', email: 'maryam@greenhouse.ir', city: 'رشت', role: 'merchant', status: 'active', joined: now - 60 * day, last: now - 1 * day, company: 'گلخانه‌آنلاین', nid: '0078899001' },
    { id: 111, name: 'سارا احمدی', mobile: '09171110011', email: 'sara@electropars.ir', city: 'اهواز', role: 'merchant', status: 'pending', joined: now - 4 * day, last: now - 4 * day, company: 'الکتروشاپ پارس', nid: '0080011223' },
    { id: 112, name: 'نیما کرمی', mobile: '09181112233', email: 'nima@ateliernoor.ir', city: 'تهران', role: 'merchant', status: 'suspended', joined: now - 200 * day, last: now - 40 * day, company: 'آتلیه نور', nid: '0067788990' },
    { id: 113, name: 'لیلا فرهادی', mobile: '09191113344', email: 'leila@ninishop.ir', city: 'قم', role: 'merchant', status: 'active', joined: now - 45 * day, last: now - 10 * 36e5, company: 'کودک‌شاپ نی‌نی', nid: '0054433221' },
    { id: 114, name: 'مهدی جعفری', mobile: '09201114455', email: 'mahdi@partner.ir', city: 'تهران', role: 'partner', status: 'active', joined: now - 260 * day, last: now - 20 * 36e5, company: 'نمایندگی فروش جوروب', nid: '0012233445' },
  ]

  const stores: DemoStore[] = [
    { id: 201, name: 'دیجی‌استایل', slug: 'digistyle', domain: 'digistyle.joorweb.ir', customDomain: 'digistyle.ir', ownerId: 102, plan: 'org', status: 'active', created: now - 318 * day, city: 'تهران', icon: '👗', phone: '021-88771122', orders: 4860, revenue: 1850000000 },
    { id: 202, name: 'خانه و زندگی', slug: 'homelife', domain: 'homelife.joorweb.ir', customDomain: 'home-life.ir', ownerId: 106, plan: 'pro', status: 'active', created: now - 148 * day, city: 'اصفهان', icon: '🏠', phone: '031-36221100', orders: 1920, revenue: 640000000 },
    { id: 203, name: 'موبایل‌کده', slug: 'mobilekade', domain: 'mobilekade.joorweb.ir', customDomain: 'mobilekade.ir', ownerId: 103, plan: 'pro', status: 'active', created: now - 276 * day, city: 'کرج', icon: '📱', phone: '026-32214567', orders: 2540, revenue: 980000000 },
    { id: 204, name: 'عطر و زیبایی گل‌باران', slug: 'golbaran', domain: 'golbaran.joorweb.ir', customDomain: '', ownerId: 104, plan: 'pro', status: 'active', created: now - 208 * day, city: 'شیراز', icon: '🌸', phone: '071-36219800', orders: 870, revenue: 210000000 },
    { id: 205, name: 'کتاب‌سرای پارسه', slug: 'parsehbook', domain: 'parsehbook.joorweb.ir', customDomain: '', ownerId: 105, plan: 'basic', status: 'active', created: now - 188 * day, city: 'یزد', icon: '📚', phone: '035-35226677', orders: 640, revenue: 86000000 },
    { id: 206, name: 'ورزشی فیت‌لاین', slug: 'fitline', domain: 'fitline.joorweb.ir', customDomain: 'fitline.ir', ownerId: 107, plan: 'pro', status: 'active', created: now - 118 * day, city: 'تبریز', icon: '🏋️', phone: '041-33334455', orders: 710, revenue: 195000000 },
    { id: 207, name: 'خوراک‌لند', slug: 'khorakland', domain: 'khorakland.joorweb.ir', customDomain: '', ownerId: 108, plan: 'basic', status: 'active', created: now - 93 * day, city: 'مشهد', icon: '🛒', phone: '051-38445566', orders: 430, revenue: 74000000 },
    { id: 208, name: 'چرم دست‌دوز کاشان', slug: 'charmkashan', domain: 'charmkashan.joorweb.ir', customDomain: '', ownerId: 109, plan: 'basic', status: 'active', created: now - 78 * day, city: 'کاشان', icon: '👜', phone: '031-55443322', orders: 280, revenue: 92000000 },
    { id: 209, name: 'گلخانه‌آنلاین', slug: 'greenhouse', domain: 'greenhouse.joorweb.ir', customDomain: '', ownerId: 110, plan: 'basic', status: 'active', created: now - 58 * day, city: 'رشت', icon: '🌿', phone: '013-33221100', orders: 190, revenue: 41000000 },
    { id: 210, name: 'الکتروشاپ پارس', slug: 'electropars', domain: 'electropars.joorweb.ir', customDomain: '', ownerId: 111, plan: 'pro', status: 'pending', created: now - 4 * day, city: 'اهواز', icon: '🔌', phone: '061-33322110', orders: 0, revenue: 0 },
    { id: 211, name: 'آتلیه نور', slug: 'ateliernoor', domain: 'ateliernoor.joorweb.ir', customDomain: '', ownerId: 112, plan: 'basic', status: 'suspended', created: now - 198 * day, city: 'تهران', icon: '📷', phone: '021-22998877', orders: 155, revenue: 28000000 },
    { id: 212, name: 'کودک‌شاپ نی‌نی', slug: 'ninishop', domain: 'ninishop.joorweb.ir', customDomain: 'nini.shop', ownerId: 113, plan: 'pro', status: 'active', created: now - 43 * day, city: 'قم', icon: '🧸', phone: '025-37778899', orders: 260, revenue: 67000000 },
    { id: 213, name: 'فروشگاه نمونه جوروب', slug: 'demo', domain: 'demo.joorweb.ir', customDomain: '', ownerId: 101, plan: 'org', status: 'active', created: now - 390 * day, city: 'تهران', icon: '✨', phone: '021-88776655', orders: 120, revenue: 18000000 },
  ]

  const aspec: [number, number, DemoAssignment['status'], number, number, number][] = [
    [102, 1, 'active', 318, 400, 201], [102, 2, 'active', 318, 20, 201], [102, 3, 'active', 300, 20, 201], [102, 4, 'active', 280, 20, 201], [102, 5, 'active', 200, 20, 201], [102, 6, 'active', 180, 20, 201], [102, 8, 'active', 160, 20, 201], [102, 9, 'active', 90, 20, 201], [102, 10, 'active', 40, 12, 201],
    [106, 1, 'active', 148, 200, 202], [106, 2, 'active', 148, 25, 202], [106, 3, 'active', 140, 25, 202], [106, 4, 'active', 100, 25, 202], [106, 7, 'active', 80, 25, 202], [106, 11, 'active', 60, 25, 202],
    [103, 1, 'active', 276, 300, 203], [103, 2, 'active', 276, 18, 203], [103, 3, 'active', 250, 18, 203], [103, 4, 'active', 200, 18, 203], [103, 9, 'expired', 120, -15, 203], [103, 11, 'active', 90, 18, 203],
    [104, 1, 'active', 208, 220, 204], [104, 2, 'active', 208, 30, 204], [104, 3, 'active', 180, 30, 204], [104, 5, 'active', 100, 30, 204], [104, 7, 'pending', 8, 30, 204],
    [105, 1, 'active', 188, 200, 205], [105, 2, 'active', 188, 8, 205], [105, 3, 'expired', 100, -20, 205],
    [107, 1, 'active', 118, 200, 206], [107, 2, 'active', 118, 40, 206], [107, 5, 'active', 80, 40, 206], [107, 7, 'active', 70, 40, 206], [107, 11, 'active', 50, 40, 206],
    [108, 1, 'active', 93, 200, 207], [108, 2, 'active', 93, 22, 207], [108, 11, 'active', 40, 22, 207],
    [109, 1, 'active', 78, 200, 208], [109, 2, 'active', 60, 15, 208],
    [110, 1, 'active', 58, 200, 209], [110, 2, 'active', 50, 28, 209], [110, 3, 'active', 40, 28, 209],
    [111, 1, 'pending', 4, 365, 210],
    [112, 1, 'cancelled', 198, -30, 211], [112, 2, 'cancelled', 198, -30, 211],
    [113, 1, 'active', 43, 200, 212], [113, 2, 'active', 43, 35, 212], [113, 3, 'active', 30, 35, 212], [113, 5, 'active', 20, 35, 212], [113, 12, 'cancelled', 15, -2, 212],
    [101, 1, 'active', 390, 400, 213], [101, 2, 'active', 390, 400, 213], [101, 10, 'active', 60, 400, 213],
  ]
  const assignments: DemoAssignment[] = aspec.map((row, index) => ({
    id: 300 + index,
    userId: row[0],
    moduleId: row[1],
    status: row[2],
    start: now - row[3] * day,
    expiry: now + row[4] * day,
    storeId: row[5],
    note: '',
  }))

  const subscriptions: DemoSubscription[] = stores.filter((store) => store.status !== 'pending').map((store, index) => ({
    id: 400 + index,
    userId: store.ownerId,
    storeId: store.id,
    plan: store.plan,
    price: planPrice[store.plan],
    start: store.created,
    renew: store.status === 'suspended' ? now - 10 * day : now + ri(8, 28) * day,
    status: store.status === 'suspended' ? 'cancelled' : store.id === 205 ? 'past_due' : 'active',
  }))

  const invoices: DemoInvoice[] = []
  const transactions: DemoTransaction[] = []
  let invoiceId = 14051000
  let txId = 5000
  const methods = ['زرین‌پال', 'کارت‌به‌کارت', 'آیدی‌پی', 'اعتبار کیف پول']
  const addTx = (
    userId: number,
    type: DemoTransaction['type'],
    amount: number,
    date: number,
    desc: string,
    method: string,
    ref: string,
  ): DemoTransaction => ({ id: ++txId, userId, type, amount, date, desc, method, ref })

  for (const user of users) {
    if (user.status === 'pending') continue
    const amount = ri(3, 18) * 1000000
    transactions.push(addTx(user.id, 'charge', amount, user.joined + day, 'شارژ اولیه کیف پول', pick(methods), `CH-${user.id}`))
  }

  for (const sub of subscriptions) {
    const months = Math.min(12, Math.max(1, Math.floor((now - sub.start) / (30 * day))))
    for (let month = 0; month < months; month += 1) {
      const date = sub.start + (month * 30 + 2) * day
      if (date > now) break
      const paid = !(sub.status === 'past_due' && month === months - 1)
      const id = ++invoiceId
      const number = `۱۴۰۵-${String(id).slice(-4)}`
      invoices.push({
        id,
        userId: sub.userId,
        storeId: sub.storeId,
        number,
        date,
        due: date + 7 * day,
        amount: sub.price,
        status: paid ? 'paid' : date + 7 * day < now ? 'overdue' : 'unpaid',
        items: [{ name: `اشتراک طرح ${planPriceLabel(sub.plan)}`, amount: sub.price }],
      })
      if (paid) {
        transactions.push(addTx(sub.userId, 'subscription', sub.price, date + ri(0, 3) * day, `پرداخت اشتراک طرح ${planPriceLabel(sub.plan)} — فاکتور ${number}`, 'اعتبار کیف پول', number))
      }
    }
  }

  for (const assignment of assignments) {
    if (assignment.moduleId === 1 || assignment.status === 'pending') continue
    const moduleItem = modules.find((item) => item.id === assignment.moduleId)
    if (!moduleItem || moduleItem.price === 0) continue
    const paid = assignment.status !== 'cancelled'
    const id = ++invoiceId
    const number = `۱۴۰۵-${String(id).slice(-4)}`
    invoices.push({
      id,
      userId: assignment.userId,
      storeId: assignment.storeId,
      number,
      date: assignment.start,
      due: assignment.start + 5 * day,
      amount: moduleItem.price,
      status: paid ? 'paid' : 'cancelled',
      items: [{ name: `ماژول ${moduleItem.name}`, amount: moduleItem.price }],
    })
    if (paid) {
      transactions.push(addTx(assignment.userId, 'module', moduleItem.price, assignment.start + day, `خرید ماژول «${moduleItem.name}»`, 'اعتبار کیف پول', number))
    }
  }

  transactions.push(addTx(102, 'refund', 350000, now - 12 * day, 'استرداد ماژول آزمایشی', 'زرین‌پال', 'RF-102'))
  transactions.push(addTx(103, 'debit', 180000, now - 9 * day, 'بدهکار بابت پیامک مازاد آبان', 'تعدیل دستی', 'DB-103'))
  transactions.push(addTx(106, 'debit', 90000, now - 6 * day, 'هزینه دامنه اختصاصی', 'تعدیل دستی', 'DB-106'))
  transactions.push(addTx(108, 'charge', 2500000, now - 3 * day, 'شارژ کیف پول از درگاه زرین‌پال', 'زرین‌پال', 'CH-108-2'))
  transactions.push(addTx(110, 'charge', 1200000, now - 1 * day, 'شارژ کیف پول — کارت‌به‌کارت', 'کارت‌به‌کارت', 'CH-110-2'))

  const wallets = users.map((user) => ({ userId: user.id, balance: 0 }))
  const signOf = (type: DemoTransaction['type']) => (type === 'charge' || type === 'refund' ? 1 : -1)
  for (const tx of transactions) {
    const wallet = wallets.find((item) => item.userId === tx.userId)
    if (wallet) wallet.balance += signOf(tx.type) * tx.amount
  }
  for (const wallet of wallets) {
    if (wallet.balance >= 0) continue
    const add = Math.ceil((-wallet.balance + ri(2, 8) * 100000) / 100000) * 100000
    transactions.push(addTx(wallet.userId, 'charge', add, now - ri(20, 80) * day, 'شارژ اصلاحی حساب', pick(methods), `ADJ-${wallet.userId}`))
    wallet.balance += add
  }
  transactions.sort((a, b) => b.date - a.date)
  invoices.sort((a, b) => b.date - a.date)

  const attributes: DemoAttribute[] = [
    { id: 1, name: 'صنعت فروشگاه', slug: 'industry', type: 'select', required: true, entity: 'store', values: [{ id: 1, name: 'پوشاک و مد' }, { id: 2, name: 'کالای دیجیتال' }, { id: 3, name: 'خانه و آشپزخانه' }, { id: 4, name: 'زیبایی و سلامت' }, { id: 5, name: 'مواد غذایی' }, { id: 6, name: 'کتاب و نوشت‌افزار' }, { id: 7, name: 'ورزش و سفر' }, { id: 8, name: 'کودک و اسباب‌بازی' }] },
    { id: 2, name: 'رنگ برند', slug: 'brand-color', type: 'color', required: false, entity: 'store', values: [{ id: 1, name: 'نیلی', color: '#4f46e5' }, { id: 2, name: 'سرخابی', color: '#db2777' }, { id: 3, name: 'زمردی', color: '#059669' }, { id: 4, name: 'کهربایی', color: '#d97706' }, { id: 5, name: 'مشکی', color: '#111827' }, { id: 6, name: 'آبی نفتی', color: '#1e3a5f' }] },
    { id: 3, name: 'سطح پشتیبانی', slug: 'support-level', type: 'select', required: true, entity: 'user', values: [{ id: 1, name: 'پایه' }, { id: 2, name: 'نقره‌ای' }, { id: 3, name: 'طلایی' }, { id: 4, name: 'سازمانی' }] },
    { id: 4, name: 'شماره ثبت شرکت', slug: 'reg-no', type: 'text', required: false, entity: 'user', values: [] },
    { id: 5, name: 'سقف سفارش ماهانه', slug: 'order-cap', type: 'number', required: false, entity: 'store', values: [] },
    { id: 6, name: 'منطقه فعالیت', slug: 'region', type: 'select', required: false, entity: 'store', values: [{ id: 1, name: 'سراسر کشور' }, { id: 2, name: 'تهران و البرز' }, { id: 3, name: 'استان محل فروشگاه' }, { id: 4, name: 'فقط ارسال درون‌شهری' }] },
    { id: 7, name: 'نوع مجوز ماژول', slug: 'license-type', type: 'select', required: true, entity: 'module', values: [{ id: 1, name: 'داخلی' }, { id: 2, name: 'شخص ثالث' }, { id: 3, name: 'آزمایشی' }] },
    { id: 8, name: 'جنس کالا', slug: 'material', type: 'select', required: false, entity: 'product', values: [{ id: 1, name: 'پنبه' }, { id: 2, name: 'چرم طبیعی' }, { id: 3, name: 'فلز' }, { id: 4, name: 'پلاستیک' }, { id: 5, name: 'چوب' }] },
  ]

  const notifications: DemoNotification[] = [
    { id: 1, text: 'فروشگاه جدید «الکتروشاپ پارس» در انتظار تأیید است', at: now - 4 * day, kind: 'store', read: false, target: { page: 'store', id: 210 } },
    { id: 2, text: 'اشتراک کتاب‌سرای پارسه سررسید گذشته است', at: now - 2 * day, kind: 'pay', read: false, target: { page: 'user', id: 105 } },
    { id: 3, text: 'ماژول «درگاه پرداخت» فروشگاه کتاب‌سرای پارسه ۸ روز دیگر منقضی می‌شود', at: now - 20 * 36e5, kind: 'module', read: false, target: { page: 'assignments' } },
    { id: 4, text: 'شارژ ۱٬۲۰۰٬۰۰۰ تومانی مریم نوری ثبت شد', at: now - 1 * day, kind: 'pay', read: true, target: { page: 'user', id: 110 } },
    { id: 5, text: 'حساب «آتلیه نور» به‌دلیل بدهی معلق شد', at: now - 10 * day, kind: 'user', read: true, target: { page: 'store', id: 211 } },
    { id: 6, text: 'درخواست ماژول «سئو و بازاریابی» برای گل‌باران ثبت شد', at: now - 8 * day, kind: 'module', read: true, target: { page: 'assignments' } },
  ]

  const settings: DemoSettings = {
    name: 'جوروب',
    legal: 'شرکت تجارت الکترونیک جوروب (سهامی خاص)',
    phone: '021-91001234',
    email: 'support@joorweb.ir',
    address: 'تهران، خیابان ولیعصر، برج آسمان، طبقه ۱۲',
    smsLine: '30001234',
    vat: 10,
  }

  return { modules, users, stores, assignments, subscriptions, invoices, transactions, wallets, attributes, notifications, settings }
}

function planPriceLabel(plan: 'basic' | 'pro' | 'org'): string {
  if (plan === 'basic') return 'پایه'
  if (plan === 'pro') return 'حرفه‌ای'
  return 'سازمانی'
}

export function userName(db: DemoDb, id: number): string {
  return db.users.find((user) => user.id === id)?.name ?? '—'
}

export function moduleName(db: DemoDb, id: number): string {
  return db.modules.find((item) => item.id === id)?.name ?? '—'
}

export function storeName(db: DemoDb, id: number): string {
  return db.stores.find((store) => store.id === id)?.name ?? '—'
}

export function walletBalance(db: DemoDb, userId: number): number {
  return db.wallets.find((wallet) => wallet.userId === userId)?.balance ?? 0
}
