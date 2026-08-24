import styled from '@emotion/styled'
import { NavLink, useNavigate } from 'react-router-dom'
import { BiGridAlt, BiUser, BiShieldQuarter, BiLogOut } from 'react-icons/bi'
import { supabase } from '../lib/supabase'
import { InktopusLogo } from './InktopusLogo'

const SIDEBAR_WIDTH = 240

const Sidebar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: ${SIDEBAR_WIDTH}px;
  background: #1a1a2e;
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

const AdminBadge = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #f28cb7;
  background: rgba(242, 140, 183, 0.12);
  padding: 3px 9px;
  border-radius: 20px;
  margin-left: 24px;
  margin-bottom: 24px;
  width: fit-content;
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
  color: #aaa;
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
    background: rgba(242, 140, 183, 0.12);
    color: #f28cb7;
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
  color: #aaa;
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
      <AdminBadge>Admin</AdminBadge>

      <NavSection>
        <StyledNavLink to="/" end>
          <BiGridAlt /> Dashboard
        </StyledNavLink>
        <StyledNavLink to="/users">
          <BiUser /> Users
        </StyledNavLink>
        <StyledNavLink to="/admins">
          <BiShieldQuarter /> Admins
        </StyledNavLink>
      </NavSection>

      <LogoutBtn onClick={handleLogout}>
        <BiLogOut /> Log out
      </LogoutBtn>
    </Sidebar>
  )
}
