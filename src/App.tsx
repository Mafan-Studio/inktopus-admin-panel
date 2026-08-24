import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Unauthorized from './pages/Unauthorized'
import AdminDashboard from './pages/AdminDashboard'
import AdminsPage from './pages/AdminsPage'
import UsersPage from './pages/UsersPage'
import AdminLayout from './components/AdminLayout'

function AuthGuard({
  session,
  isAdmin,
  children,
}: {
  session: Session | null
  isAdmin: boolean | null
  children: React.ReactNode
}) {
  if (!session) return <Navigate to="/login" replace />
  if (isAdmin === null) return null // still checking
  if (!isAdmin) return <Navigate to="/unauthorized" replace />
  return <>{children}</>
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setIsAdmin(null) // re-check on every auth change (login/logout)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) {
      setIsAdmin(null)
      return
    }

    supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', session.user.id)
      .single()
      .then(({ data }) => setIsAdmin(!!data?.is_admin))
  }, [session])

  if (loading) {
    return null
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route
          path="/"
          element={
            <AuthGuard session={session} isAdmin={isAdmin}>
              <AdminLayout session={session!} />
            </AuthGuard>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="admins" element={<AdminsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
