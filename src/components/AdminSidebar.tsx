import styled from '@emotion/styled'
import { NavLink, useNavigate } from 'react-router-dom'
import { IconLayoutGrid, IconUser, IconShieldLock, IconLogout } from '@tabler/icons-react'
import { supabase } from '../lib/supabase'
import { InktopusLogo } from './InktopusLogo'

const SIDEBAR_WIDTH = 240

const Sidebar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: ${SIDEBAR_WIDTH}px;
  background: #17182b;
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
`

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 8px;
  margin-bottom: 8px;
`

const NavSection = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #a3a4b5;
  transition: all 0.15s;

  svg {
    font-size: 1.15rem;
    flex-shrink: 0;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
  }

  &.active {
    background: rgba(113, 48, 201, 0.3);
    color: #e9ddfb;
  }
`

const LogoutBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #a3a4b5;
  background: transparent;
  transition: all 0.15s;

  svg {
    font-size: 1.15rem;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
  }
`

export { SIDEBAR_WIDTH }

export default function AdminSidebar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <Sidebar>
      <LogoRow>
        <InktopusLogo variant="secondary" />
      </LogoRow>

      <NavSection>
        <StyledNavLink to="/" end>
          <IconLayoutGrid size="1em" /> Dashboard
        </StyledNavLink>
        <StyledNavLink to="/users">
          <IconUser size="1em" /> Users
        </StyledNavLink>
        <StyledNavLink to="/admins">
          <IconShieldLock size="1em" /> Admins
        </StyledNavLink>
      </NavSection>

      <LogoutBtn onClick={handleLogout}>
        <IconLogout size="1em" /> Log out
      </LogoutBtn>
    </Sidebar>
  )
}
