import styled from '@emotion/styled'
import type { Session } from '@supabase/supabase-js'
import AdminNavbar from '../components/AdminNavbar'

const PageWrapper = styled.div`
  min-height: 100vh;
  background: #fafafa;
`

const PlaceholderCard = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 40px;
  border: 1px solid #eee;
  text-align: center;
`

const Main = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 48px 24px 80px;
`

const Title = styled.h1`
  font-size: 1.4rem;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 8px;
`

const Sub = styled.p`
  font-size: 0.9rem;
  color: #888;
`

interface AdminDashboardProps {
  session: Session
}

export default function AdminDashboard({ session }: AdminDashboardProps) {
  return (
    <PageWrapper>
      <AdminNavbar />
      <Main>
        <PlaceholderCard>
          <Title>Welcome, {session.user.email}</Title>
          <Sub>Stats, user list, and subscription management land in the next step.</Sub>
        </PlaceholderCard>
      </Main>
    </PageWrapper>
  )
}
