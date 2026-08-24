import styled from '@emotion/styled'
import { useOutletContext } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'

const PlaceholderCard = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 40px;
  border: 1px solid #eee;
  text-align: center;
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

export default function AdminDashboard() {
  const session = useOutletContext<Session>()

  return (
    <PlaceholderCard>
      <Title>Welcome, {session.user.email}</Title>
      <Sub>Stats, user list, and subscription management land in the next step.</Sub>
    </PlaceholderCard>
  )
}
