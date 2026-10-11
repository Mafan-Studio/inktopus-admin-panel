import styled from '@emotion/styled'
import { Outlet } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import AdminSidebar, { SIDEBAR_WIDTH } from './AdminSidebar'

const PageWrapper = styled.div`
  min-height: 100vh;
  background: #f9f8fc;
`

const Main = styled.main`
  margin-left: ${SIDEBAR_WIDTH}px;
  padding: 40px 32px 80px;
  max-width: 1000px;
`

interface AdminLayoutProps {
  session: Session
}

export default function AdminLayout({ session }: AdminLayoutProps) {
  return (
    <PageWrapper>
      <AdminSidebar />
      <Main>
        <Outlet context={session} />
      </Main>
    </PageWrapper>
  )
}
