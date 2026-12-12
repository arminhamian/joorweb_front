import { useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { Button, Dialog, FormField, Select, TextInput } from '@joorweb/shared-ui'
import { ManagementApi } from '../api/managementApi.ts'
import { currentStoredPanelSession } from '../panel-login/storedSession.ts'

export function MemberAddDialog({ onClose, onCreated }: { onClose: () => void; onCreated: (id: number) => void }) {
  const superAdmin = currentStoredPanelSession()?.username === 'super_admin'
  const sending = useRef(false)
  const [storeId, setStoreId] = useState('')
  const [area, setArea] = useState('admin_panel')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [modules, setModules] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const target = Number(storeId)
    if (!username.trim() || !password || (superAdmin && (!Number.isSafeInteger(target) || target < 1))) {
      setError('نام کاربری، رمز و مقصد معتبر را وارد کنید.')
      return
    }
    const input = {
      target_store_id: superAdmin ? target : null,
      area_code: superAdmin ? area as 'admin_panel' | 'reseller_panel' : null,
      username: username.trim(), password,
      first_name: firstName.trim() || null, last_name: lastName.trim() || null,
      module_codes: modules.split(',').map((code) => code.trim()).filter(Boolean),
    }
    sending.current = true
    setPending(true)
    setError('')
    try {
      const result = await ManagementApi.create(input)
      if (result.ok) { onCreated(result.body.data.member.users_stores_id); return }
      setError(result.error.status === 409 ? 'نام کاربری در این فروشگاه تکراری است.' : 'ثبت کاربر انجام نشد.')
    } catch { setError('ثبت کاربر انجام نشد.') }
    finally { sending.current = false; setPending(false) }
  }
  const layer = <div className="pp-modal pp-member-add-modal">
    <button type="button" className="pp-modal-backdrop" aria-label="بستن" onClick={onClose} />
    <Dialog open title="افزودن کاربر" onDismiss={onClose} className="pp-dialog pp-member-add-dialog" classNames={{ title: 'pp-dialog-title', body: 'pp-dialog-body' }}>
      <form className="pp-form" onSubmit={(event) => { void submit(event) }}>
        <p className="pp-note">نقش کاربر جدید: همکار مدیریتی</p>
        {superAdmin ? <>
          <FormField label="شناسهٔ فروشگاه مقصد" classNames={{ label: 'pp-label' }} control={<TextInput value={storeId} onChange={setStoreId} className="pp-input" inputMode="numeric" dir="ltr" />} />
          <FormField label="پنل اولیه" classNames={{ label: 'pp-label' }} control={<Select value={area} onChange={setArea} className="pp-input" options={[{ value: 'admin_panel', label: 'پنل مدیریت' }, { value: 'reseller_panel', label: 'پنل نمایندگی' }]} />} />
        </> : null}
        <FormField label="نام کاربری تازه" classNames={{ label: 'pp-label' }} control={<TextInput value={username} onChange={setUsername} className="pp-input" maxLength={191} dir="ltr" />} />
        <label className="pp-label" htmlFor="pp-new-member-password">رمز کاربر تازه</label>
        <input id="pp-new-member-password" type="password" className="pp-input" value={password} maxLength={1024} autoComplete="new-password" onChange={(event) => setPassword(event.target.value)} />
        <FormField label="نام (اختیاری)" classNames={{ label: 'pp-label' }} control={<TextInput value={firstName} onChange={setFirstName} className="pp-input" maxLength={191} />} />
        <FormField label="نام خانوادگی (اختیاری)" classNames={{ label: 'pp-label' }} control={<TextInput value={lastName} onChange={setLastName} className="pp-input" maxLength={191} />} />
        <FormField label="کد ماژول‌های اولیه (با ویرگول جدا کنید)" classNames={{ label: 'pp-label' }} control={<TextInput value={modules} onChange={setModules} className="pp-input" dir="ltr" />} />
        <p className="pp-note">فهرست خالی، فقط حق ورود می‌دهد و ماژول کاری اعطا نمی‌کند.</p>
        {error ? <p role="alert" className="pp-note">{error}</p> : null}
        <div className="pp-actions"><Button weight="primary" type="submit" className="pp-btn pp-btn-p" disabled={pending}>{pending ? 'در حال ثبت...' : 'ثبت کاربر'}</Button><Button weight="secondary" type="button" className="pp-btn pp-btn-g" onClick={onClose}>انصراف</Button></div>
      </form>
    </Dialog>
  </div>
  const root = typeof document === 'undefined' ? null : document.querySelector('.platform-panel')
  return root ? createPortal(layer, root) : layer
}
