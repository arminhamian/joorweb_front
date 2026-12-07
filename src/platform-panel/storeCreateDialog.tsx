import { useState, type FormEvent } from 'react'
import { Button, Checkbox, Dialog, FormField, NumberInput, Select, TextInput, ValidationMessage } from '@joorweb/shared-ui'
import { StoresApi, type StoreCreateInput, type StoreTypeCode } from '../api/storesApi.ts'

const uniqueName = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/
const areaCode = /^[a-z][a-z0-9_]*$/
const positive = /^[1-9][0-9]*$/

type Errors = {
  parent?: string
  owner?: string
  name?: string
  unique?: string
  username?: string
  password?: string
  product?: string
  packageCode?: string
  grant?: string
  area?: string
}

function integer(value: string): number | null {
  if (!positive.test(value)) return null
  const parsed = Number(value)
  if (!Number.isSafeInteger(parsed) || parsed < 1) return null
  return parsed
}

function lengthOk(value: string, max: number): boolean {
  return value.length >= 1 && value.length <= max
}

export function StoreCreateDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void
  onCreated: (storeId: string, storeTypeCode: string) => void
}) {
  const [parent, setParent] = useState('')
  const [owner, setOwner] = useState('')
  const [name, setName] = useState('')
  const [unique, setUnique] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [product, setProduct] = useState('')
  const [packageCode, setPackageCode] = useState('')
  const [grant, setGrant] = useState(true)
  const [delegate, setDelegate] = useState(false)
  const [area, setArea] = useState('')
  const [storeType, setStoreType] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [failed, setFailed] = useState<'request' | 'id' | null>(null)
  const [pending, setPending] = useState(false)

  function collect(): { input: StoreCreateInput } | { errors: Errors } {
    const next: Errors = {}
    const parentId = integer(parent)
    const ownerId = integer(owner)
    if (parentId === null) next.parent = 'شناسهٔ فروشگاه والد یک عدد بزرگ‌تر از صفر است'
    if (ownerId === null) next.owner = 'شناسهٔ مشتری مالک یک عدد بزرگ‌تر از صفر است'
    if (!lengthOk(name, 191)) next.name = 'نام فروشگاه الزامی است'
    if (!lengthOk(unique, 63) || !uniqueName.test(unique)) next.unique = 'نام یکتا با الگوی قرارداد جور نیست'
    if (!lengthOk(username, 191)) next.username = 'نام کاربری مدیریت الزامی است'
    if (!lengthOk(password, 1024)) next.password = 'رمز مدیریت الزامی است'
    if (!lengthOk(product, 64)) next.product = 'کد محصول پلتفرم الزامی است'
    if (packageCode !== '' && !lengthOk(packageCode, 64)) next.packageCode = 'کد پکیج ماژول بلندتر از حد قرارداد است'
    if (!grant && packageCode === '') next.grant = 'بدون اعطا از محصول، کد پکیج لازم است'
    if (area !== '' && (area.length > 64 || !areaCode.test(area))) next.area = 'کد ناحیه با الگوی قرارداد جور نیست'
    if (parentId === null || ownerId === null || Object.keys(next).length > 0) return { errors: next }
    const input: StoreCreateInput = {
      parent_store_id: parentId,
      owner_customer_id: ownerId,
      name,
      unique_name: unique,
      owner_username: username,
      owner_password: password,
      platform_product_code: product,
      module_package_code: packageCode === '' ? null : packageCode,
      grant_from_platform_product: grant,
      owner_can_delegate: delegate,
    }
    if (area !== '') input.context_area_code = area
    if (storeType !== '') input.store_type_code = storeType as StoreTypeCode
    return { input }
  }

  async function submit() {
    const collected = collect()
    if ('errors' in collected) {
      setErrors(collected.errors)
      setFailed(null)
      return
    }
    setErrors({})
    setFailed(null)
    setPending(true)
    const result = await StoresApi.create(collected.input)
    setPending(false)
    if (!result.ok || result.status !== 201) {
      setFailed('request')
      return
    }
    let storeId: string
    try {
      storeId = StoresApi.listId(result.body.data.store.store_id)
    } catch {
      setFailed('id')
      return
    }
    onCreated(storeId, result.body.data.store.store_type_code)
    onClose()
  }

  return (
    <div className="pp-modal">
      <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={onClose} />
      <Dialog
        open
        title="فروشگاه جدید"
        onDismiss={onClose}
        className="pp-dialog"
        classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
      >
        <form
          className="pp-form"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            void submit()
          }}
          onReset={(event) => {
            event.preventDefault()
            onClose()
          }}
        >
          <FormField
            label="شناسهٔ فروشگاه والد"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<NumberInput className="pp-input" label="شناسهٔ فروشگاه والد" value={parent} onChange={setParent} />}
            validationMessage={errors.parent ? <ValidationMessage state="error" message={errors.parent} /> : undefined}
          />
          <FormField
            label="شناسهٔ مشتری مالک"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<NumberInput className="pp-input" label="شناسهٔ مشتری مالک" value={owner} onChange={setOwner} />}
            validationMessage={errors.owner ? <ValidationMessage state="error" message={errors.owner} /> : undefined}
          />
          <FormField
            label="نام فروشگاه"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" value={name} onChange={setName} aria-invalid={errors.name ? true : undefined} />}
            validationMessage={errors.name ? <ValidationMessage state="error" message={errors.name} /> : undefined}
          />
          <FormField
            label="نام یکتا"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" dir="ltr" value={unique} onChange={setUnique} aria-invalid={errors.unique ? true : undefined} />}
            validationMessage={errors.unique ? <ValidationMessage state="error" message={errors.unique} /> : undefined}
          />
          <FormField
            label="نام کاربری مدیریت"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" dir="ltr" value={username} onChange={setUsername} aria-invalid={errors.username ? true : undefined} />}
            validationMessage={errors.username ? <ValidationMessage state="error" message={errors.username} /> : undefined}
          />
          <FormField
            label="رمز مدیریت"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" dir="ltr" autoComplete="new-password" value={password} onChange={setPassword} aria-invalid={errors.password ? true : undefined} />}
            validationMessage={errors.password ? <ValidationMessage state="error" message={errors.password} /> : undefined}
          />
          <FormField
            label="کد محصول پلتفرم"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" dir="ltr" value={product} onChange={setProduct} aria-invalid={errors.product ? true : undefined} />}
            validationMessage={errors.product ? <ValidationMessage state="error" message={errors.product} /> : undefined}
          />
          <FormField
            label="کد پکیج ماژول"
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            helperText="خالی یعنی null"
            control={<TextInput className="pp-input" dir="ltr" value={packageCode} onChange={setPackageCode} aria-invalid={errors.packageCode ? true : undefined} />}
            validationMessage={errors.packageCode ? <ValidationMessage state="error" message={errors.packageCode} /> : undefined}
          />
          <FormField
            label="اعطای ماژول از محصول"
            required
            className="pp-field pp-check"
            classNames={{ label: 'pp-label' }}
            control={<Checkbox checked={grant} onCheckedChange={setGrant} aria-invalid={errors.grant ? true : undefined} />}
            validationMessage={errors.grant ? <ValidationMessage state="error" message={errors.grant} /> : undefined}
          />
          <FormField
            label="مالک می‌تواند واگذار کند"
            required
            className="pp-field pp-check"
            classNames={{ label: 'pp-label' }}
            control={<Checkbox checked={delegate} onCheckedChange={setDelegate} />}
          />
          <FormField
            label="کد ناحیه"
            optional
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" dir="ltr" value={area} onChange={setArea} aria-invalid={errors.area ? true : undefined} />}
            validationMessage={errors.area ? <ValidationMessage state="error" message={errors.area} /> : undefined}
          />
          <FormField
            label="نوع فروشگاه"
            optional
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            helperText="نبود آن در درخواست یعنی STORE_SHOP"
            control={
              <Select
                className="pp-input"
                value={storeType}
                onChange={setStoreType}
                options={[
                  { value: '', label: 'ارسال نشود' },
                  { value: 'STORE_SHOP', label: 'STORE_SHOP' },
                  { value: 'DIRECT_RESELLER', label: 'DIRECT_RESELLER' },
                  { value: 'RESELLER', label: 'RESELLER' },
                ]}
              />
            }
          />
          {failed === 'request' ? <p className="pp-note">ساخت فروشگاه انجام نشد.</p> : null}
          {failed === 'id' ? <p className="pp-note">شناسهٔ پاسخ با شناسهٔ فهرست جور نشد.</p> : null}
          <div className="pp-actions">
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={onClose}>انصراف</Button>
            <Button weight="primary" type="button" className="pp-btn pp-btn-p" disabled={pending} onClick={(event) => event.currentTarget.form?.requestSubmit()}>ثبت</Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
}
