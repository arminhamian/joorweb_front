import { PreferencesProvider } from '../features/preferences/PreferencesProvider.tsx'
import { AdminLayout } from '../layouts/AdminLayout.tsx'

export function App() {
  return (
    <PreferencesProvider>
      <AdminLayout />
    </PreferencesProvider>
  )
}
