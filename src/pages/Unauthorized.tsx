import styled from '@emotion/styled'
import { useNavigate } from 'react-router-dom'
import { BiLockAlt } from 'react-icons/bi'
import { supabase } from '../lib/supabase'
import { InktopusLogo } from '../components/InktopusLogo'

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  background: #fafafa;
  padding: 24px;
`

const Icon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(242, 140, 183, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  color: #f28cb7;
`

const Title = styled.h1`
  font-size: 1.4rem;
  font-weight: 800;
  color: #1a1a2e;
  letter-spacing: -0.5px;
`

const Sub = styled.p`
  font-size: 0.95rem;
  color: #888;
  text-align: center;
  max-width: 320px;
  line-height: 1.6;
`

const LogoutBtn = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #888;
  background: #fff;
  border: 1.5px solid #e0e0e0;
  transition:
    border-color 0.15s,
    color 0.15s;

  &:hover {
    border-color: #f28cb7;
    color: #f28cb7;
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
        <BiLockAlt />
      </Icon>
      <Title>Access restricted</Title>
      <Sub>You're logged in, but this account doesn't have admin access.</Sub>
      <LogoutBtn onClick={handleLogout}>Log out</LogoutBtn>
    </PageWrapper>
  )
}
