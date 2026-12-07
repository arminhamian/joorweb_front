import { useState, type FormEvent, type ReactNode } from 'react'
import {
  Button,
  Checkbox,
  DatePicker,
  FormField,
  NumberInput,
  Radio,
  Select,
  Textarea,
  TextInput,
  CurrencyInput,
  ValidationMessage,
  AlertDialog,
  Dialog,
  type SelectOption,
  type TextInputType,
} from '@joorweb/shared-ui'
import type { DemoAssignment, DemoAttribute, DemoDb, DemoModule, DemoStore, DemoTransaction, DemoUser } from './demoDb.ts'
import {
  assignmentStatusLabel,
  attributeTypeLabel,
  entityLabel,
  fa,
  modulePlanLabel,
  moduleStatusLabel,
  plans,
  roleLabel,
  storeStatusLabel,
} from './format.ts'

/**
 * Save and cancel use Button onClick. A type="button" asks the form to submit once.
 * Text Input has no number or multiline type, so price uses Number Input and the module
 * description uses Textarea. Textarea has no placeholder. Number Input does not forward
 * aria-describedby or aria-invalid. Date Picker has no month controls and no id, so the
 * page chooses the year and month with Text Input and Select. Form Field labels one
 * control, so the attribute type radios sit in one group. Alert Dialog confirms a
 * delete. Number Input still does not forward aria-describedby or aria-invalid,
 * and it has no placeholder, so the charge example is helper text.
 */

const sampleNotice = 'این تغییر فقط در دادهٔ نمونهٔ همین صفحه می‌ماند و به سرور فرستاده نمی‌شود.'
export const sampleSaved = 'در دادهٔ نمونهٔ این صفحه ماند و به سرور فرستاده نشد.'

const day = 864e5

type FieldError = string | undefined

function nextId(ids: readonly number[]): number {
  return ids.length === 0 ? 1 : Math.max(...ids) + 1
}

function slugOf(value: string, fallback: string): string {
  const text = value.trim() || fallback
  return text.toLowerCase().replace(/\s+/g, '-')
}

function plainSlug(value: string, fallback: string): string {
  return value.trim() || fallback
}

function digits(value: string): string {
  return value.replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))).replace(/[^\d]/g, '')
}

function isoDay(time: number): string {
  const date = new Date(time)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const dayOfMonth = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${dayOfMonth}`
}

function timeFromIso(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const time = new Date(`${value}T12:00:00`).getTime()
  return Number.isNaN(time) ? null : time
}

function choiceOptions(labels: Record<string, string>): SelectOption[] {
  return Object.entries(labels).map(([value, label]) => ({ value, label }))
}

function SampleDialog({
  open,
  title,
  onClose,
  onSubmit,
  children,
}: {
  open: boolean
  title: string
  onClose: () => void
  onSubmit: () => void
  children: ReactNode
}) {
  if (!open) return null
  return (
    <div className="pp-modal">
      <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={onClose} />
      <Dialog
        open={open}
        title={title}
        onDismiss={onClose}
        className="pp-dialog"
        classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
      >
        <p className="pp-note" data-sample="memory">{sampleNotice}</p>
        <form
          className="pp-form"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            onSubmit()
          }}
          onReset={(event) => {
            event.preventDefault()
            onClose()
          }}
        >
          {children}
          <div className="pp-actions">
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={onClose}>انصراف</Button>
            <Button weight="primary" type="button" className="pp-btn pp-btn-p" onClick={(event) => event.currentTarget.form?.requestSubmit()}>ثبت در نمونه</Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
}

function TextField({
  label,
  value,
  onChange,
  error,
  type = 'text',
  dir,
  required,
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  error?: FieldError
  type?: TextInputType
  dir?: 'ltr' | 'rtl'
  required?: boolean
  placeholder?: string
}) {
  return (
    <FormField
      label={label}
      required={required}
      className="pp-field"
      classNames={{ label: 'pp-label' }}
      control={<TextInput className="pp-input" type={type} dir={dir} placeholder={placeholder} value={value} onChange={onChange} aria-invalid={error ? true : undefined} />}
      validationMessage={error ? <ValidationMessage state="error" message={error} /> : undefined}
    />
  )
}

function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  required,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly SelectOption[]
  error?: FieldError
  required?: boolean
}) {
  return (
    <FormField
      label={label}
      required={required}
      className="pp-field"
      classNames={{ label: 'pp-label' }}
      control={<Select className="pp-input" value={value} onChange={onChange} options={options} aria-invalid={error ? true : undefined} />}
      validationMessage={error ? <ValidationMessage state="error" message={error} /> : undefined}
    />
  )
}

type RecordProps = {
  db: DemoDb
  editingId: number | null
  onClose: () => void
  onChange: (db: DemoDb) => void
  onSaved: (message: string) => void
}

export function StoreRecordDialog({ db, editingId, onClose, onChange, onSaved }: RecordProps) {
  const current = editingId === null ? undefined : db.stores.find((item) => item.id === editingId)
  const [name, setName] = useState(current?.name ?? '')
  const [slug, setSlug] = useState(current?.slug ?? '')
  const [ownerId, setOwnerId] = useState(String(current?.ownerId ?? db.users[0]?.id ?? ''))
  const [plan, setPlan] = useState<DemoStore['plan']>(current?.plan ?? 'basic')
  const [domain, setDomain] = useState(current?.domain ?? '')
  const [customDomain, setCustomDomain] = useState(current?.customDomain ?? '')
  const [city, setCity] = useState(current?.city ?? 'تهران')
  const [phone, setPhone] = useState(current?.phone ?? '')
  const [icon, setIcon] = useState(current?.icon ?? '🏬')
  const [status, setStatus] = useState<DemoStore['status']>(current?.status ?? 'pending')
  const [nameError, setNameError] = useState<FieldError>()
  const owners = db.users.map((user) => ({ value: String(user.id), label: user.name }))
  function submit() {
    const trimmed = name.trim()
    if (trimmed === '') {
      setNameError('نام فروشگاه الزامی است')
      return
    }
    if (owners.length === 0 || ownerId === '') {
      setNameError('مالکی در دادهٔ نمونه نیست')
      return
    }
    setNameError(undefined)
    const nextSlug = slugOf(slug, trimmed)
    const next: Omit<DemoStore, 'id' | 'created' | 'orders' | 'revenue' | 'status'> & { status?: DemoStore['status'] } = {
      name: trimmed,
      slug: nextSlug,
      ownerId: Number(ownerId),
      plan,
      domain: domain.trim() || `${nextSlug}.joorweb.ir`,
      customDomain: customDomain.trim(),
      city: city.trim(),
      phone: phone.trim(),
      icon: icon.trim() || '🏬',
    }
    if (current) {
      onChange({
        ...db,
        stores: db.stores.map((item) => item.id === current.id ? { ...item, ...next, status } : item),
      })
    } else {
      const id = nextId(db.stores.map((item) => item.id))
      const created: DemoStore = { id, status: 'pending', created: Date.now(), orders: 0, revenue: 0, ...next }
      const builder = db.modules.find((item) => item.id === 1)
      const assignments = builder
        ? [...db.assignments, {
            id: nextId(db.assignments.map((item) => item.id)),
            userId: created.ownerId,
            moduleId: builder.id,
            storeId: id,
            status: 'pending' as const,
            start: Date.now(),
            expiry: Date.now() + 365 * day,
            note: 'تخصیص خودکار فروشگاه‌ساز',
          }]
        : db.assignments
      onChange({ ...db, stores: [...db.stores, created], assignments })
    }
    onSaved(sampleSaved)
    onClose()
  }
  return (
    <SampleDialog open title={current ? 'ویرایش فروشگاه' : 'فروشگاه جدید'} onClose={onClose} onSubmit={submit}>
      <div className="pp-form-grid">
        <TextField label="نام فروشگاه" value={name} onChange={setName} error={nameError} required />
        <TextField label="نامک" value={slug} onChange={setSlug} dir="ltr" />
        <SelectField label="مالک" value={ownerId} onChange={setOwnerId} options={owners} required />
        <SelectField label="طرح" value={plan} onChange={(value) => setPlan(value as DemoStore['plan'])} options={Object.entries(plans).map(([value, item]) => ({ value, label: item.name }))} />
        <TextField label="دامنهٔ پلتفرم" value={domain} onChange={setDomain} dir="ltr" />
        <TextField label="دامنهٔ اختصاصی" value={customDomain} onChange={setCustomDomain} dir="ltr" />
        <TextField label="شهر" value={city} onChange={setCity} />
        <TextField label="تلفن" value={phone} onChange={setPhone} type="tel" dir="ltr" />
        <TextField label="آیکون" value={icon} onChange={setIcon} />
        {current ? <SelectField label="وضعیت" value={status} onChange={(value) => setStatus(value as DemoStore['status'])} options={choiceOptions(storeStatusLabel)} /> : null}
      </div>
    </SampleDialog>
  )
}

export function UserRecordDialog({ db, editingId, onClose, onChange, onSaved }: RecordProps) {
  const current = editingId === null ? undefined : db.users.find((item) => item.id === editingId)
  const [name, setName] = useState(current?.name ?? '')
  const [company, setCompany] = useState(current?.company ?? '')
  const [mobile, setMobile] = useState(current?.mobile ?? '')
  const [email, setEmail] = useState(current?.email ?? '')
  const [city, setCity] = useState(current?.city ?? 'تهران')
  const [role, setRole] = useState<DemoUser['role']>(current?.role ?? 'merchant')
  const [nid, setNid] = useState(current?.nid ?? '')
  const [errors, setErrors] = useState<{ name?: string; mobile?: string }>({})
  function submit() {
    const trimmed = name.trim()
    const phone = digits(mobile.trim())
    const nextErrors: { name?: string; mobile?: string } = {}
    if (trimmed === '') nextErrors.name = 'نام الزامی است'
    if (!/^09\d{9}$/.test(phone)) nextErrors.mobile = 'موبایل معتبر نیست'
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.mobile) return
    const next = {
      name: trimmed,
      company: company.trim(),
      mobile: phone,
      email: email.trim() || '-',
      city: city.trim() || '—',
      role,
      nid: nid.trim(),
    }
    if (current) {
      onChange({ ...db, users: db.users.map((item) => item.id === current.id ? { ...item, ...next } : item) })
    } else {
      const id = nextId(db.users.map((item) => item.id))
      const created: DemoUser = { id, status: 'active', joined: Date.now(), last: Date.now(), ...next }
      onChange({
        ...db,
        users: [...db.users, created],
        wallets: [...db.wallets, { userId: id, balance: 0 }],
      })
    }
    onSaved(sampleSaved)
    onClose()
  }
  return (
    <SampleDialog open title={current ? 'ویرایش کاربر' : 'کاربر جدید'} onClose={onClose} onSubmit={submit}>
      <div className="pp-form-grid">
        <TextField label="نام و نام خانوادگی" value={name} onChange={setName} error={errors.name} required />
        <TextField label="شرکت / فروشنده" value={company} onChange={setCompany} />
        <TextField label="موبایل" value={mobile} onChange={setMobile} error={errors.mobile} type="tel" dir="ltr" required />
        <TextField label="ایمیل" value={email} onChange={setEmail} type="email" dir="ltr" />
        <TextField label="شهر" value={city} onChange={setCity} />
        <SelectField label="نقش" value={role} onChange={(value) => setRole(value as DemoUser['role'])} options={choiceOptions(roleLabel)} />
        <TextField label="کد ملی / شناسه" value={nid} onChange={setNid} dir="ltr" />
      </div>
    </SampleDialog>
  )
}

export function ModuleRecordDialog({ db, editingId, onClose, onChange, onSaved }: RecordProps) {
  const current = editingId === null ? undefined : db.modules.find((item) => item.id === editingId)
  const [name, setName] = useState(current?.name ?? '')
  const [slug, setSlug] = useState(current?.slug ?? '')
  const [description, setDescription] = useState(current?.description ?? '')
  const [price, setPrice] = useState(String(current?.price ?? 0))
  const [plan, setPlan] = useState<DemoModule['plan']>(current?.plan ?? 'addon')
  const [version, setVersion] = useState(current?.version ?? '۱.۰.۰')
  const [icon, setIcon] = useState(current?.icon ?? '🧩')
  const [status, setStatus] = useState<DemoModule['status']>(current?.status ?? 'active')
  const [nameError, setNameError] = useState<FieldError>()
  function submit() {
    const trimmed = name.trim()
    if (trimmed === '') {
      setNameError('نام ماژول الزامی است')
      return
    }
    setNameError(undefined)
    const next: Omit<DemoModule, 'id'> = {
      name: trimmed,
      slug: slugOf(slug, 'module'),
      description: description.trim(),
      price: Number(digits(price)) || 0,
      plan,
      version: version.trim() || '۱.۰.۰',
      icon: icon.trim() || '🧩',
      status,
    }
    onChange({
      ...db,
      modules: current
        ? db.modules.map((item) => item.id === current.id ? { ...item, ...next } : item)
        : [...db.modules, { id: nextId(db.modules.map((item) => item.id)), ...next }],
    })
    onSaved(sampleSaved)
    onClose()
  }
  return (
    <SampleDialog open title={current ? 'ویرایش ماژول' : 'ماژول جدید'} onClose={onClose} onSubmit={submit}>
      <div className="pp-form-grid">
        <TextField label="نام ماژول" value={name} onChange={setName} error={nameError} required />
        <TextField label="نامک (کلید)" value={slug} onChange={setSlug} dir="ltr" />
      </div>
      <FormField
        label="توضیحات"
        className="pp-field"
        classNames={{ label: 'pp-label' }}
        control={<Textarea className="pp-input" value={description} onChange={setDescription} />}
      />
      <div className="pp-form-grid">
        <FormField
          label="قیمت ماهانه (تومان)"
          className="pp-field"
          classNames={{ label: 'pp-label' }}
          control={<CurrencyInput classNames={{ amount: 'pp-input' }} label="قیمت ماهانه (تومان)" amount={price} currency="تومان" showCode={false} onAmountChange={setPrice} parse={digits} />}
        />
        <SelectField label="طرح / نوع" value={plan} onChange={(value) => setPlan(value as DemoModule['plan'])} options={choiceOptions(modulePlanLabel)} />
        <TextField label="نسخه" value={version} onChange={setVersion} dir="ltr" />
        <TextField label="آیکون (ایموجی)" value={icon} onChange={setIcon} />
        <SelectField label="وضعیت" value={status} onChange={(value) => setStatus(value as DemoModule['status'])} options={choiceOptions(moduleStatusLabel)} />
      </div>
    </SampleDialog>
  )
}

export function AssignmentRecordDialog({
  db,
  editingId,
  presetUserId,
  presetModuleId,
  onClose,
  onChange,
  onSaved,
}: RecordProps & { presetUserId?: number; presetModuleId?: number }) {
  const current = editingId === null ? undefined : db.assignments.find((item) => item.id === editingId)
  const initialDay = isoDay(current?.expiry ?? Date.now() + 365 * day)
  const [userId, setUserId] = useState(String(current?.userId ?? presetUserId ?? db.users[0]?.id ?? ''))
  const [moduleId, setModuleId] = useState(String(current?.moduleId ?? presetModuleId ?? db.modules.find((item) => item.status === 'active')?.id ?? ''))
  const [storeId, setStoreId] = useState(String(current?.storeId ?? ''))
  const [expiry, setExpiry] = useState(initialDay)
  const [shown, setShown] = useState(() => {
    const date = new Date(current?.expiry ?? Date.now() + 365 * day)
    return { year: date.getFullYear(), month: date.getMonth() + 1 }
  })
  const [yearText, setYearText] = useState(() => String(shown.year))
  const [status, setStatus] = useState<DemoAssignment['status']>(current?.status ?? 'active')
  const [note, setNote] = useState(current?.note ?? '')
  const [errors, setErrors] = useState<{ choice?: string; store?: string; expiry?: string; duplicate?: string }>({})
  const owned = db.stores.filter((item) => item.ownerId === Number(userId))
  const storeOptions = owned.map((item) => ({ value: String(item.id), label: item.name }))
  const selectedStore = storeOptions.some((item) => item.value === storeId) ? storeId : (storeOptions[0]?.value ?? '')
  const modules = db.modules.filter((item) => item.status === 'active' || item.id === Number(moduleId))
  function submit() {
    const nextUser = Number(userId)
    const nextModule = Number(moduleId)
    const nextStore = Number(selectedStore)
    const nextExpiry = timeFromIso(expiry)
    const nextErrors: { choice?: string; store?: string; expiry?: string; duplicate?: string } = {}
    if (!nextUser || !nextModule) nextErrors.choice = 'کاربر و ماژول را انتخاب کنید'
    if (!nextStore) nextErrors.store = 'فروشگاهی برای این کاربر در نمونه نیست'
    if (nextExpiry === null) nextErrors.expiry = 'تاریخ انقضا لازم است'
    if (!current && nextUser && nextModule && nextStore && db.assignments.some((item) => item.userId === nextUser && item.moduleId === nextModule && item.storeId === nextStore && item.status === 'active')) {
      nextErrors.duplicate = 'این ماژول از قبل برای این فروشگاه فعال است'
    }
    setErrors(nextErrors)
    if (nextErrors.choice || nextErrors.store || nextErrors.expiry || nextErrors.duplicate) return
    const next = { userId: nextUser, moduleId: nextModule, storeId: nextStore, expiry: nextExpiry ?? Date.now(), status, note: note.trim() }
    onChange({
      ...db,
      assignments: current
        ? db.assignments.map((item) => item.id === current.id ? { ...item, ...next } : item)
        : [...db.assignments, { id: nextId(db.assignments.map((item) => item.id)), start: Date.now(), ...next }],
    })
    onSaved(sampleSaved)
    onClose()
  }
  return (
    <SampleDialog open title={current ? 'ویرایش تخصیص' : 'تخصیص ماژول'} onClose={onClose} onSubmit={submit}>
      <SelectField
        label="کاربر"
        value={userId}
        error={errors.choice}
        required
        options={db.users.map((user) => ({ value: String(user.id), label: user.company ? `${user.name} — ${user.company}` : user.name }))}
        onChange={(value) => {
          setUserId(value)
          const first = db.stores.find((item) => item.ownerId === Number(value))
          setStoreId(first ? String(first.id) : '')
        }}
      />
      <SelectField
        label="ماژول"
        value={moduleId}
        error={errors.choice}
        required
        options={modules.map((item) => ({ value: String(item.id), label: item.name }))}
        onChange={setModuleId}
      />
      <SelectField label="فروشگاه" value={selectedStore} onChange={setStoreId} options={storeOptions.length > 0 ? storeOptions : [{ value: '', label: 'فروشگاهی نیست', disabled: true }]} error={errors.store ?? errors.duplicate} required />
      <div className="pp-form-grid">
        <FormField
          label="تاریخ انقضا"
          required
          className="pp-field"
          classNames={{ label: 'pp-label' }}
          control={(
            <div className="pp-date">
              <div className="pp-form-grid">
                <FormField
                  label="سال"
                  className="pp-field"
                  classNames={{ label: 'pp-label' }}
                  control={<TextInput className="pp-input" dir="ltr" value={yearText} onChange={(value) => {
                    const next = digits(value).slice(0, 4)
                    setYearText(next)
                    const year = Number(next)
                    if (next.length === 4 && year >= 1300 && year <= 2100) setShown((current) => ({ ...current, year }))
                  }} />}
                />
                <FormField
                  label="ماه"
                  className="pp-field"
                  classNames={{ label: 'pp-label' }}
                  control={(
                    <Select
                      className="pp-input"
                      value={String(shown.month)}
                      onChange={(value) => setShown((current) => ({ ...current, month: Number(value) }))}
                      options={Array.from({ length: 12 }, (_, index) => ({ value: String(index + 1), label: fa(index + 1) }))}
                    />
                  )}
                />
              </div>
              <DatePicker
                year={shown.year}
                month={shown.month}
                value={expiry}
                label="تاریخ انقضا"
                format={(iso) => fa(Number(iso.slice(8, 10)))}
                onChange={setExpiry}
                classNames={{ control: 'pp-date-value', grid: 'pp-date-grid', day: 'pp-date-day' }}
              />
            </div>
          )}
          validationMessage={errors.expiry ? <ValidationMessage state="error" message={errors.expiry} /> : undefined}
        />
        <SelectField label="وضعیت" value={status} onChange={(value) => setStatus(value as DemoAssignment['status'])} options={choiceOptions(assignmentStatusLabel)} />
      </div>
      <TextField label="یادداشت" value={note} onChange={setNote} />
    </SampleDialog>
  )
}

export function AttributeRecordDialog({ db, editingId, onClose, onChange, onSaved }: RecordProps) {
  const current = editingId === null ? undefined : db.attributes.find((item) => item.id === editingId)
  const [name, setName] = useState(current?.name ?? '')
  const [slug, setSlug] = useState(current?.slug ?? '')
  const [type, setType] = useState<DemoAttribute['type']>(current?.type ?? 'select')
  const [entity, setEntity] = useState<DemoAttribute['entity']>(current?.entity ?? 'store')
  const [required, setRequired] = useState(current?.required ?? false)
  const [nameError, setNameError] = useState<FieldError>()
  function submit() {
    const trimmed = name.trim()
    if (trimmed === '') {
      setNameError('نام اتریبیوت الزامی است')
      return
    }
    setNameError(undefined)
    const next = { name: trimmed, slug: plainSlug(slug, 'attr'), type, entity, required }
    if (current) {
      onChange({ ...db, attributes: db.attributes.map((item) => item.id === current.id ? { ...item, ...next } : item) })
    } else {
      const id = nextId(db.attributes.map((item) => item.id))
      onChange({ ...db, attributes: [...db.attributes, { id, values: [], ...next }] })
    }
    onSaved(sampleSaved)
    onClose()
  }
  return (
    <SampleDialog open title={current ? 'ویرایش اتریبیوت' : 'اتریبیوت جدید'} onClose={onClose} onSubmit={submit}>
      <div className="pp-form-grid">
        <TextField label="نام" value={name} onChange={setName} error={nameError} required />
        <TextField label="نامک" value={slug} onChange={setSlug} dir="ltr" />
      </div>
      <FormField
        label="نوع"
        className="pp-field"
        classNames={{ label: 'pp-label' }}
        control={(
          <div className="pp-choices" role="radiogroup" aria-label="نوع">
            {Object.entries(attributeTypeLabel).map(([value, label]) => (
              <label key={value} className="pp-choice">
                <Radio name="attribute-type" value={value} checked={type === value} aria-label={label} onCheckedChange={(next) => setType(next as DemoAttribute['type'])} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        )}
      />
      <SelectField label="اعمال روی" value={entity} onChange={(value) => setEntity(value as DemoAttribute['entity'])} options={choiceOptions(entityLabel)} />
      <FormField
        label="مقدار این اتریبیوت الزامی است"
        className="pp-field pp-check"
        classNames={{ label: 'pp-label' }}
        control={<Checkbox checked={required} onCheckedChange={setRequired} aria-label="مقدار این اتریبیوت الزامی است" />}
      />
    </SampleDialog>
  )
}

const chargeMethods = ['زرین‌پال', 'کارت‌به‌کارت', 'آیدی‌پی', 'چک / واریز بانکی', 'اعتبار هدیه'] as const
const debitMethods = ['تعدیل دستی', 'تسویه', 'جریمه / پیامک مازاد'] as const

function sourceAmount(value: string): number {
  const latin = value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
  return Number(latin)
}

export function WalletMoveDialog({
  mode,
  userId,
  userName,
  db,
  onClose,
  onChange,
  onSaved,
}: {
  mode: 'charge' | 'debit'
  userId: number
  userName: string
  db: DemoDb
  onClose: () => void
  onChange: (db: DemoDb) => void
  onSaved: (message: string) => void
}) {
  const methods = mode === 'charge' ? chargeMethods : debitMethods
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState<string>(methods[0])
  const [description, setDescription] = useState('')
  const [error, setError] = useState<FieldError>()
  function submit() {
    const value = sourceAmount(amount)
    if (!Number.isFinite(value) || value <= 0) {
      setError('مبلغ معتبر نیست')
      return
    }
    const wallet = db.wallets.find((item) => item.userId === userId)
    const balance = wallet?.balance ?? 0
    if (mode === 'debit' && balance < value) {
      setError('موجودی کافی نیست')
      return
    }
    setError(undefined)
    const nextBalance = balance + (mode === 'charge' ? value : -value)
    const wallets = wallet
      ? db.wallets.map((item) => item.userId === userId ? { ...item, balance: nextBalance } : item)
      : [...db.wallets, { userId, balance: nextBalance }]
    const transaction: DemoTransaction = {
      id: nextId(db.transactions.map((item) => item.id)),
      userId,
      type: mode === 'charge' ? 'charge' : 'debit',
      amount: value,
      date: Date.now(),
      desc: description.trim() || (mode === 'charge' ? 'شارژ دستی کیف پول' : 'برداشت دستی'),
      method,
      ref: `${mode === 'charge' ? 'CH-' : 'DB-'}${Date.now()}`,
    }
    onChange({ ...db, wallets, transactions: [transaction, ...db.transactions] })
    onSaved(sampleSaved)
    onClose()
  }
  return (
    <SampleDialog
      open
      title={mode === 'charge' ? `شارژ کیف پول — ${userName}` : `برداشت / بدهکار — ${userName}`}
      onClose={onClose}
      onSubmit={submit}
    >
      <FormField
        label="مبلغ (تومان)"
        required
        className="pp-field"
        classNames={{ label: 'pp-label', helper: 'pp-note' }}
        helperText={mode === 'charge' ? 'مثلاً 2000000' : undefined}
        control={<NumberInput className="pp-input" label="مبلغ (تومان)" value={amount} onChange={setAmount} />}
        validationMessage={error ? <ValidationMessage state="error" message={error} /> : undefined}
      />
      <SelectField label="روش" value={method} onChange={setMethod} options={methods.map((item) => ({ value: item, label: item }))} />
      <TextField
        label="شرح"
        value={description}
        onChange={setDescription}
        placeholder={mode === 'charge' ? 'شارژ دستی کیف پول' : 'دلیل برداشت'}
      />
    </SampleDialog>
  )
}

export function SampleConfirm({
  title,
  confirmLabel,
  onConfirm,
  onDismiss,
}: {
  title: string
  confirmLabel: string
  onConfirm: () => void
  onDismiss: () => void
}) {
  return (
    <div className="pp-modal">
      <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={onDismiss} />
      <AlertDialog
        open
        title={title}
        confirmLabel={confirmLabel}
        dismissLabel="انصراف"
        onConfirm={onConfirm}
        onDismiss={onDismiss}
        className="pp-dialog pp-alert"
        classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body', confirm: 'pp-alert-confirm', dismiss: 'pp-alert-dismiss' }}
      >
        <p className="pp-note" data-sample="memory">{sampleNotice}</p>
      </AlertDialog>
    </div>
  )
}

export function moduleDeleteBlocked(db: DemoDb, moduleId: number): boolean {
  return db.assignments.some((item) => item.moduleId === moduleId && item.status === 'active')
}
