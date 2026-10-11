import styled from '@emotion/styled'
import { useNavigate } from 'react-router-dom'
import { IconLock } from '@tabler/icons-react'
import { supabase } from '../lib/supabase'
import { InktopusLogo } from '../components/InktopusLogo'

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  background: #f9f8fc;
  padding: 24px;
`

const Icon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(113, 48, 201, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  color: #7130c9;
`

const Title = styled.h1`
  font-size: 1.4rem;
  font-weight: 800;
  color: #17182b;
  letter-spacing: -0.5px;
`

const Sub = styled.p`
  font-size: 0.95rem;
  color: #6f7080;
  text-align: center;
  max-width: 320px;
  line-height: 1.6;
`

const LogoutBtn = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #6f7080;
  background: #fff;
  border: 1.5px solid #e0e0e0;
  transition:
    border-color 0.15s,
    color 0.15s;

  &:hover {
    border-color: #7130c9;
    color: #7130c9;
  }
`

export default function Unauthorized() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <PageWrapper>
      <InktopusLogo />
      <Icon>
        <IconLock size="1em" />
      </Icon>
      <Title>Access restricted</Title>
      <Sub>You're logged in, but this account doesn't have admin access.</Sub>
      <LogoutBtn onClick={handleLogout}>Log out</LogoutBtn>
    </PageWrapper>
  )
}
