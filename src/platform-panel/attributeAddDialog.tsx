import { useRef, useState, type FormEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button, Dialog, FormField, Select, Textarea, TextInput } from '@joorweb/shared-ui'
import { AttributesApi, type AttributeValueSchema } from '../api/attributesApi.ts'

async function loadSchemas(signal: AbortSignal): Promise<AttributeValueSchema[]> {
  const items: AttributeValueSchema[] = []
  const seen = new Set<string>()
  const cursors = new Set<string>()
  let after: string | null = null
  for (;;) {
    const result = await AttributesApi.valueSchemas({ after_id: after, limit: 100 }, { signal })
    if (!result.ok) throw new Error('schema-list-failed')
    for (const item of result.body.data.items) {
      if (!seen.has(item.id)) { seen.add(item.id); items.push(item) }
    }
    const next = result.body.data.pagination.has_more ? result.body.data.pagination.next_after_id : null
    if (!next) return items
    if (cursors.has(next)) throw new Error('schema-pagination-failed')
    cursors.add(next)
    after = next
  }
}

export function AttributeAddDialog({ onClose, onCreated }: { onClose: () => void; onCreated: (id: string) => void }) {
  const sending = useRef(false)
  const [title, setTitle] = useState('')
  const [persianName, setPersianName] = useState('')
  const [meaning, setMeaning] = useState('')
  const [schemaId, setSchemaId] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const schemas = useQuery({ queryKey: ['AttributesApi.valueSchemas'], queryFn: ({ signal }) => loadSchemas(signal), retry: false })
  const options = [{ value: '', label: 'قالب مقدار را انتخاب کنید' }, ...(schemas.data ?? []).map((item) => ({ value: item.id, label: `${item.persian_name} (${item.name})` }))]
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const input = { title: title.trim(), persian_name: persianName.trim(), definition_meaning: meaning.trim(), schema_id: schemaId }
    if (!input.title || input.title.length > 191 || !input.persian_name || input.persian_name.length > 191 ||
      !input.definition_meaning || input.definition_meaning.length > 1000 || !schemaId || !schemas.data?.some((item) => item.id === schemaId)) {
      setError('فیلدهای فرم را کامل و قالب معتبر را انتخاب کنید.')
      return
    }
    sending.current = true
    setPending(true)
    setError('')
    try {
      const result = await AttributesApi.add(input)
      if (result.ok) { onCreated(result.body.data.id); return }
      setError(result.error.status === 409 ? 'عنوان فنی تکراری است.' : 'ثبت اتریبیوت انجام نشد.')
    } catch { setError('ثبت اتریبیوت انجام نشد.') }
    finally { sending.current = false; setPending(false) }
  }
  return <div className="pp-modal">
    <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={onClose} />
    <Dialog open title="افزودن اتریبیوت" onDismiss={onClose} className="pp-dialog pp-attribute-add-dialog" classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}>
      <form className="pp-form" onSubmit={(event) => { void submit(event) }}>
        <FormField label="عنوان فنی" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" value={title} onChange={setTitle} maxLength={191} dir="ltr" placeholder="fabric_material" />} />
        <FormField label="نام فارسی" classNames={{ label: 'pp-label' }} control={<TextInput className="pp-input" value={persianName} onChange={setPersianName} maxLength={191} />} />
        <FormField label="معنای تعریف" classNames={{ label: 'pp-label' }} control={<Textarea className="pp-input" value={meaning} onChange={setMeaning} />} />
        <FormField label="قالب مقدار" classNames={{ label: 'pp-label' }} control={<Select className="pp-input" value={schemaId} onChange={setSchemaId} options={options} disabled={schemas.isPending || schemas.isError} />} />
        {schemas.isPending ? <p className="pp-note">در حال دریافت قالب‌ها...</p> : null}
        {schemas.isError ? <div className="pp-actions"><p className="pp-note">دریافت قالب‌ها انجام نشد.</p><Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={() => { void schemas.refetch() }}>تلاش دوباره</Button></div> : null}
        {schemas.isSuccess && options.length === 1 ? <p className="pp-note">قالب مقداری برای انتخاب وجود ندارد.</p> : null}
        {error ? <p role="alert" className="pp-note">{error}</p> : null}
        <div className="pp-actions"><Button weight="primary" type="submit" className="pp-btn pp-btn-p" disabled={pending || schemas.isPending || schemas.isError || options.length === 1}>{pending ? 'در حال ثبت...' : 'ثبت اتریبیوت'}</Button><Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={onClose}>انصراف</Button></div>
      </form>
    </Dialog>
  </div>
}
