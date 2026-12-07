const persianDigits = '۰۱۲۳۴۵۶۷۸۹'

export function fa(value: unknown): string {
  return String(value ?? '').replace(/\d/g, (digit) => persianDigits[Number(digit)] ?? digit)
}

export function money(value: number): string {
  return fa(Math.round(value).toLocaleString('en-US')).replace(/,/g, '٬')
}

export function toman(value: number): string {
  return `${money(value)} تومان`
}

export function jd(value: number, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', options ?? {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(value))
}

export function jdl(value: number): string {
  return jd(value, { year: 'numeric', month: 'long', day: 'numeric' })
}

export function jdt(value: number): string {
  const time = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit' }).format(new Date(value))
  return `${jd(value)} · ${time}`
}

export const plans = {
  basic: { name: 'پایه', price: 490000 },
  pro: { name: 'حرفه‌ای', price: 1290000 },
  org: { name: 'سازمانی', price: 3900000 },
} as const

export const roleLabel = {
  admin: 'مدیر پلتفرم',
  merchant: 'فروشنده',
  partner: 'همکار فروش',
} as const

export const userStatusLabel = {
  active: 'فعال',
  pending: 'در انتظار تأیید',
  suspended: 'معلق',
} as const

export const storeStatusLabel = {
  active: 'فعال',
  pending: 'در انتظار راه‌اندازی',
  suspended: 'تعلیق‌شده',
} as const

export const moduleStatusLabel = {
  active: 'فعال',
  inactive: 'غیرفعال',
} as const

export const assignmentStatusLabel = {
  active: 'فعال',
  pending: 'در انتظار',
  expired: 'منقضی',
  cancelled: 'لغو شده',
} as const

export const invoiceStatusLabel = {
  paid: 'پرداخت‌شده',
  unpaid: 'پرداخت‌نشده',
  overdue: 'سررسید گذشته',
  cancelled: 'لغو شده',
} as const

export const txLabel = {
  charge: 'شارژ کیف پول',
  refund: 'استرداد',
  debit: 'برداشت / بدهکار',
  subscription: 'اشتراک',
  module: 'خرید ماژول',
} as const

export const subscriptionStatusLabel = {
  active: 'فعال',
  past_due: 'بدهی معوق',
  cancelled: 'لغو شده',
} as const

export const attributeTypeLabel = {
  text: 'متن',
  number: 'عدد',
  select: 'لیست انتخابی',
  color: 'رنگ',
} as const

export const entityLabel = {
  store: 'فروشگاه',
  user: 'کاربر',
  module: 'ماژول',
  product: 'کالا',
} as const

export const modulePlanLabel = {
  free: 'رایگان',
  basic: 'پایه',
  pro: 'حرفه‌ای',
  org: 'سازمانی',
  addon: 'افزودنی',
} as const

export function txSign(type: string): number {
  return type === 'charge' || type === 'refund' ? 1 : -1
}

export function toneFor(status: string): string {
  if (status === 'active' || status === 'paid') return 'emerald'
  if (status === 'pending' || status === 'unpaid') return 'amber'
  if (status === 'suspended' || status === 'expired' || status === 'overdue' || status === 'past_due') return 'rose'
  if (status === 'refund') return 'sky'
  if (status === 'subscription') return 'indigo'
  if (status === 'module') return 'violet'
  return 'slate'
}
