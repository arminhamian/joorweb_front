import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useQuery } from '@tanstack/react-query'
import { Button, Checkbox, Dialog, FormField, Select, Textarea, TextInput, ValidationMessage } from '@joorweb/shared-ui'
import type { ModuleCatalogItem } from '../api/moduleCatalogGet.ts'
import {
  ModulesApi,
  type ModuleAddCategory,
  type ModuleAddGrantMode,
  type ModuleAddInput,
  type ModuleFormOption,
} from '../api/modulesApi.ts'
import { currentStoredPanelSession } from '../panel-login/storedSession.ts'

const descriptionBytes = 65535

type Errors = {
  code?: string
  name?: string
  category?: string
  areas?: string
  products?: string
  parent?: string
  description?: string
  grants?: string
}

function lengthOk(value: string, min: number, max: number): boolean {
  return value.length >= min && value.length <= max
}

function utf8Size(value: string): number {
  return new TextEncoder().encode(value).length
}

async function loadParents(signal: AbortSignal): Promise<ModuleCatalogItem[]> {
  const seen = new Set<string>()
  const items: ModuleCatalogItem[] = []
  const cursors = new Set<string>()
  let after: string | null = null
  for (;;) {
    const result = await ModulesApi.get(after ? { after_id: after } : {}, { signal })
    if (signal.aborted) throw new DOMException('The operation was aborted.', 'AbortError')
    if (!result.ok) throw new Error('catalog-request-failed')
    for (const item of result.body.data.modules) {
      if (seen.has(item.module_id)) continue
      seen.add(item.module_id)
      items.push(item)
    }
    const next = result.body.data.has_more ? result.body.data.next_after_id : null
    if (!next || cursors.has(next)) return items
    cursors.add(next)
    after = next
  }
}

async function loadOptions(signal: AbortSignal) {
  const result = await ModulesApi.formOptions({}, { signal })
  if (signal.aborted) throw new DOMException('The operation was aborted.', 'AbortError')
  if (!result.ok) throw new Error('form-options-failed')
  return result.body.data
}

function selectedCodes(options: ModuleFormOption[], selected: ReadonlySet<string>): string[] {
  const codes: string[] = []
  const seen = new Set<string>()
  for (const option of options) {
    if (!selected.has(option.code) || seen.has(option.code)) continue
    seen.add(option.code)
    codes.push(option.code)
  }
  return codes
}

export function ModuleAddDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void
  onCreated: () => void
}) {
  const signedIn = currentStoredPanelSession() !== null
  const sending = useRef(false)
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [areas, setAreas] = useState<string[]>([])
  const [products, setProducts] = useState<string[]>([])
  const [parent, setParent] = useState('')
  const [title, setTitle] = useState(false)
  const [resellerGrant, setResellerGrant] = useState('')
  const [storeGrant, setStoreGrant] = useState('')
  const [withParent, setWithParent] = useState(false)
  const [description, setDescription] = useState('')
  const [contextArea, setContextArea] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [failed, setFailed] = useState(false)
  const [pending, setPending] = useState(false)
  const parents = useQuery({
    queryKey: ['ModulesApi.get', 'add-parents'],
    enabled: signedIn,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    queryFn: ({ signal }) => loadParents(signal),
  })
  const options = useQuery({
    queryKey: ['ModulesApi.formOptions'],
    enabled: signedIn,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    queryFn: ({ signal }) => loadOptions(signal),
  })
  const areaOptions = options.data?.areas ?? []
  const productOptions = options.data?.platform_products ?? []
  const parentOptions = (parents.data ?? []).filter((item) => lengthOk(item.module_code, 1, 191))
  const waiting = pending || options.isFetching || parents.isFetching

  function collect(): { input: ModuleAddInput } | { errors: Errors } {
    const next: Errors = {}
    if (!lengthOk(code, 1, 64)) next.code = 'کد ماژول از ۱ تا ۶۴ نویسه است'
    if (!lengthOk(name, 1, 191)) next.name = 'نام ماژول از ۱ تا ۱۹۱ نویسه است'
    if (category !== 'common' && category !== 'specific') next.category = 'دسته common یا specific است'
    const areaCodes = selectedCodes(areaOptions, new Set(areas))
    const productCodes = selectedCodes(productOptions, new Set(products))
    if (areaCodes.length < 1 || areaCodes.some((item) => !lengthOk(item, 1, 64))) next.areas = 'حداقل یک کد پنل از ۱ تا ۶۴ نویسه لازم است'
    if (productCodes.some((item) => !lengthOk(item, 1, 64))) next.products = 'کد محصول پلتفرم از ۱ تا ۶۴ نویسه است'
    if (parent !== '' && !parentOptions.some((item) => item.module_code === parent)) next.parent = 'والد باید کد یک ماژول فهرست یا null باشد'
    if (resellerGrant !== 'manual' && resellerGrant !== 'auto') next.grants = 'نحوهٔ واگذاری نمایندگی manual یا auto است'
    if (storeGrant !== 'manual' && storeGrant !== 'auto') next.grants = 'نحوهٔ واگذاری فروشگاه manual یا auto است'
    if (description !== '' && utf8Size(description) > descriptionBytes) next.description = 'توضیح بیش از ۶۵۵۳۵ بایت UTF-8 است'
    if (Object.keys(next).length > 0) return { errors: next }
    const input: ModuleAddInput = {
      code,
      name,
      category: category as ModuleAddCategory,
      area_codes: areaCodes,
      platform_product_codes: productCodes,
      parent_ref: parent === '' ? null : parent,
      is_title: title,
      reseller_grant_mode: resellerGrant as ModuleAddGrantMode,
      store_grant_mode: storeGrant as ModuleAddGrantMode,
      auto_grant_with_parent: withParent,
    }
    if (description !== '') input.description = description
    if (contextArea) input.context_area_code = 'platform_panel'
    return { input }
  }

  async function submit() {
    if (sending.current) return
    const collected = collect()
    if ('errors' in collected) {
      setErrors(collected.errors)
      setFailed(false)
      return
    }
    sending.current = true
    setErrors({})
    setFailed(false)
    setPending(true)
    try {
      const result = await ModulesApi.add(collected.input)
      if (!result.ok || result.status !== 201) {
        setFailed(true)
        return
      }
      onCreated()
    } finally {
      sending.current = false
      setPending(false)
    }
  }

  function toggle(list: string[], value: string, setList: (next: string[]) => void) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])
  }

  const layer = (
    <div className="pp-modules pp-module-modal">
      <button type="button" className="pp-module-modal-backdrop" aria-label="بستن" onClick={onClose} />
      <Dialog
        open
        title="افزودن ماژول"
        onDismiss={onClose}
        className="pp-dialog pp-module-dialog"
        classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}
      >
        <form
          className="pp-module-form"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            void submit()
          }}
        >
          <FormField
            label="کد یکتای ماژول"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" dir="ltr" value={code} onChange={setCode} aria-invalid={errors.code ? true : undefined} />}
            validationMessage={errors.code ? <ValidationMessage state="error" message={errors.code} /> : undefined}
          />
          <FormField
            label="نام ماژول"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={<TextInput className="pp-input" value={name} onChange={setName} aria-invalid={errors.name ? true : undefined} />}
            validationMessage={errors.name ? <ValidationMessage state="error" message={errors.name} /> : undefined}
          />
          <FormField
            label="دسته‌بندی"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={
              <Select
                className="pp-input"
                value={category}
                onChange={setCategory}
                aria-invalid={errors.category ? true : undefined}
                options={[
                  { value: '', label: 'انتخاب کنید' },
                  { value: 'common', label: 'مشترک' },
                  { value: 'specific', label: 'اختصاصی' },
                ]}
              />
            }
            validationMessage={errors.category ? <ValidationMessage state="error" message={errors.category} /> : undefined}
          />
          <FormField
            label="پنل‌های مجاز"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={
              <div className="pp-module-choices">
                {areaOptions.map((option) => (
                  <label key={option.id} className="pp-module-choice">
                    <Checkbox checked={areas.includes(option.code)} onCheckedChange={() => toggle(areas, option.code, setAreas)} aria-label={option.code} />
                    <span>{option.name}</span>
                  </label>
                ))}
              </div>
            }
            validationMessage={errors.areas ? <ValidationMessage state="error" message={errors.areas} /> : undefined}
          />
          <FormField
            label="محصولات پلتفرم مرتبط"
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={
              <div className="pp-module-choices">
                {productOptions.map((option) => (
                  <label key={option.id} className="pp-module-choice">
                    <Checkbox checked={products.includes(option.code)} onCheckedChange={() => toggle(products, option.code, setProducts)} aria-label={option.code} />
                    <span>{option.name}</span>
                  </label>
                ))}
              </div>
            }
            validationMessage={errors.products ? <ValidationMessage state="error" message={errors.products} /> : undefined}
          />
          <FormField
            label="والد"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            helperText="بدون والد یعنی null"
            control={
              <Select
                className="pp-input"
                value={parent}
                onChange={setParent}
                aria-invalid={errors.parent ? true : undefined}
                options={[
                  { value: '', label: 'بدون والد' },
                  ...parentOptions.map((item) => ({ value: item.module_code, label: item.module_name })),
                ]}
              />
            }
            validationMessage={errors.parent ? <ValidationMessage state="error" message={errors.parent} /> : undefined}
          />
          <FormField
            label="عنوان بودن"
            required
            className="pp-field pp-check"
            classNames={{ label: 'pp-label' }}
            control={<Checkbox checked={title} onCheckedChange={setTitle} aria-label="is_title" />}
          />
          <FormField
            label="نحوهٔ واگذاری نمایندگی"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={
              <Select
                className="pp-input"
                value={resellerGrant}
                onChange={setResellerGrant}
                aria-invalid={errors.grants ? true : undefined}
                options={[
                  { value: '', label: 'انتخاب کنید' },
                  { value: 'manual', label: 'manual' },
                  { value: 'auto', label: 'auto' },
                ]}
              />
            }
            validationMessage={errors.grants ? <ValidationMessage state="error" message={errors.grants} /> : undefined}
          />
          <FormField
            label="نحوهٔ واگذاری فروشگاه"
            required
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            control={
              <Select
                className="pp-input"
                value={storeGrant}
                onChange={setStoreGrant}
                options={[
                  { value: '', label: 'انتخاب کنید' },
                  { value: 'manual', label: 'manual' },
                  { value: 'auto', label: 'auto' },
                ]}
              />
            }
          />
          <FormField
            label="همراهی با والد"
            required
            className="pp-field pp-check"
            classNames={{ label: 'pp-label' }}
            control={<Checkbox checked={withParent} onCheckedChange={setWithParent} aria-label="auto_grant_with_parent" />}
          />
          <FormField
            label="توضیحات"
            optional
            className="pp-field"
            classNames={{ label: 'pp-label' }}
            helperText="خالی ارسال نمی‌شود. حداکثر ۶۵۵۳۵ بایت UTF-8"
            control={<Textarea className="pp-input" value={description} onChange={setDescription} aria-invalid={errors.description ? true : undefined} />}
            validationMessage={errors.description ? <ValidationMessage state="error" message={errors.description} /> : undefined}
          />
          <FormField
            label="context_area_code"
            optional
            className="pp-field pp-check"
            classNames={{ label: 'pp-label' }}
            control={<Checkbox checked={contextArea} onCheckedChange={setContextArea} aria-label="platform_panel" />}
          />
          {options.isError ? <p className="pp-note">دریافت گزینه‌های فرم انجام نشد.</p> : null}
          {parents.isError ? <p className="pp-note">دریافت فهرست والد انجام نشد.</p> : null}
          {failed ? <p className="pp-note">ثبت ماژول انجام نشد.</p> : null}
          <div className="pp-actions">
            <Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={onClose}>انصراف</Button>
            <Button weight="primary" type="submit" className="pp-btn pp-btn-p" disabled={waiting}>ثبت</Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
  return placeModuleDialog(layer)
}

function placeModuleDialog(layer: ReactNode) {
  if (typeof document === 'undefined') return layer
  const root = document.querySelector('.platform-panel')
  if (!root) return layer
  return createPortal(layer, root)
}
