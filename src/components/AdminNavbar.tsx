import styled from '@emotion/styled'
import { useNavigate } from 'react-router-dom'
import { BiLogOut } from 'react-icons/bi'
import { supabase } from '../lib/supabase'
import { InktopusLogo } from './InktopusLogo'

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(242, 140, 183, 0.15);
`

const NavInner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

const AdminBadge = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #f28cb7;
  background: rgba(242, 140, 183, 0.1);
  padding: 3px 10px;
  border-radius: 20px;
`

const LogoutBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #888;
  background: #fff;
  border: 1.5px solid #eee;
  transition: all 0.2s;

  &:hover {
    color: #e06fa0;
    border-color: rgba(242, 140, 183, 0.3);
    background: rgba(242, 140, 183, 0.04);
  }
`

export default function AdminNavbar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <Nav>
      <NavInner>
        <LeftGroup>
          <InktopusLogo />
          <AdminBadge>Admin</AdminBadge>
        </LeftGroup>
        <LogoutBtn onClick={handleLogout}>
          <BiLogOut /> Log out
        </LogoutBtn>
      </NavInner>
    </Nav>
  )
}
