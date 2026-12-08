import { useEffect, useState, type ReactNode } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { PanelLogin } from '../components/PanelLogin/PanelLogin.tsx'
import { LoginUnavailable } from '../login/LoginUnavailable.tsx'
import { readAppRoute } from '../login/route.ts'
import {
  clearStoredPanelSession,
  currentStoredPanelSession,
  enforceStoredPanelSession,
  subscribeStoredPanelSession,
} from '../panel-login/storedSession.ts'
import { returnPath } from './panelPaths.ts'
import { PlatformPanel, RoutedPanelPage } from './PlatformPanel.tsx'

let sessionBooted = false

function bootSession() {
  if (sessionBooted) return currentStoredPanelSession()
  sessionBooted = true
  return enforceStoredPanelSession()
}

function usePanelSession() {
  const [session, setSession] = useState(bootSession)
  useEffect(() => subscribeStoredPanelSession(() => setSession(currentStoredPanelSession())), [])
  return session
}

function LoginRoute() {
  const location = useLocation()
  const session = usePanelSession()
  const route = readAppRoute()
  if (session) return <Navigate to={returnPath(location.state) ?? '/dashboard'} replace />
  if (route.view !== 'login') return <LoginUnavailable message={route.message ?? 'این نشانی ورود نیست.'} />
  return <PanelLogin />
}

function DashboardRoute() {
  const location = useLocation()
  const navigate = useNavigate()
  const session = usePanelSession()
  if (!session) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />
  }
  return (
    <PlatformPanel
      area={session.area}
      username={session.username}
      user={session.user}
      onLogout={() => {
        clearStoredPanelSession()
        navigate('/login', { replace: true })
      }}
    />
  )
}

function PublicRoute({ landing }: { landing: ReactNode }) {
  const location = useLocation()
  const session = usePanelSession()
  const route = readAppRoute()
  if (route.view === 'login') {
    if (session) return <Navigate to={returnPath(location.state) ?? '/dashboard'} replace />
    return <PanelLogin />
  }
  if (route.view === 'unavailable') return <LoginUnavailable message={route.message ?? 'این نشانی ورود نیست.'} />
  return landing
}

export function PanelRoutes({ landing }: { landing: ReactNode }) {
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/dashboard" element={<DashboardRoute />}>
        <Route index element={<RoutedPanelPage />} />
        <Route path="stores" element={<RoutedPanelPage />} />
        <Route path="stores/:storeId" element={<RoutedPanelPage />} />
        <Route path="modules" element={<RoutedPanelPage />} />
        <Route path="users" element={<RoutedPanelPage />} />
        <Route path="users/:userId" element={<RoutedPanelPage />} />
        <Route path="accounting" element={<RoutedPanelPage />} />
        <Route path="assignments" element={<RoutedPanelPage />} />
        <Route path="attributes" element={<RoutedPanelPage />} />
        <Route path="notifications" element={<RoutedPanelPage />} />
        <Route path="settings" element={<RoutedPanelPage />} />
        <Route path="*" element={<RoutedPanelPage />} />
      </Route>
      <Route path="*" element={<PublicRoute landing={landing} />} />
    </Routes>
  )
}
