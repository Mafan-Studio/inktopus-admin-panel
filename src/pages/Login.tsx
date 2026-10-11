import styled from '@emotion/styled'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { IconMail, IconLock, IconLoader2 } from '@tabler/icons-react'
import { keyframes } from '@emotion/react'
import { InktopusLogo } from '../components/InktopusLogo'

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  background: #f9f8fc;
`

const LeftPanel = styled.div`
  flex: 1;
  background: linear-gradient(135deg, #17182b 0%, #2b1f52 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 48px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    display: none;
  }

  &::before {
    content: '';
    position: absolute;
    top: -100px;
    right: -100px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(113, 48, 201, 0.15) 0%, transparent 70%);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -100px;
    left: -100px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(113, 48, 201, 0.08) 0%, transparent 70%);
  }
`

const PanelContent = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 360px;
`

const PanelTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 800;
  color: #fff;
  margin-bottom: 12px;
  letter-spacing: -0.5px;

  span {
    color: #bc9cf0;
  }
`

const PanelSub = styled.p`
  font-size: 0.95rem;
  color: #a3a4b5;
  line-height: 1.7;
`

const RightPanel = styled.div`
  width: 480px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 48px 40px;
  background: #fff;

  @media (max-width: 768px) {
    width: 100%;
    min-height: 100vh;
  }
`

const LogoWrapper = styled.div`
  margin-bottom: 48px;
  align-self: flex-start;
`

const FormCard = styled.div`
  width: 100%;
  max-width: 380px;
`

const FormTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 800;
  color: #17182b;
  letter-spacing: -0.5px;
  margin-bottom: 6px;
`

const FormSub = styled.p`
  font-size: 0.9rem;
  color: #6f7080;
  margin-bottom: 32px;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 600;
  color: #444;
`

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`

const InputIcon = styled.div`
  position: absolute;
  left: 14px;
  color: #bbb;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
`

const Input = styled.input`
  width: 100%;
  padding: 12px 14px 12px 42px;
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  font-size: 0.95rem;
  color: #17182b;
  background: #f9f8fc;
  transition: all 0.2s;

  &:focus {
    border-color: #7130c9;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(113, 48, 201, 0.1);
  }

  &::placeholder {
    color: #bbb;
  }
`

const SubmitButton = styled.button<{ loading?: boolean }>`
  width: 100%;
  padding: 13px;
  background: linear-gradient(135deg, #7130c9, #5e24ad);
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  border-radius: 10px;
  transition: all 0.2s;
  cursor: ${({ loading }) => (loading ? 'not-allowed' : 'pointer')};
  opacity: ${({ loading }) => (loading ? 0.8 : 1)};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
  box-shadow: 0 4px 16px rgba(113, 48, 201, 0.35);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(113, 48, 201, 0.45);
  }
`

const SpinIcon = styled.span`
  display: inline-flex;
  animation: ${spin} 0.8s linear infinite;
`

const ErrorMsg = styled.div`
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #dc2626;
  font-size: 0.85rem;
  padding: 10px 14px;
  border-radius: 8px;
`

export default function Login() {
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // signInWithPassword only accepts an email, never a username - resolve
    // it first. Always fall through to signInWithPassword with *some*
    // email (real or a dummy placeholder) so a bad username can't be
    // distinguished from a wrong password via a different error path.
    let email = identifier
    if (!identifier.includes('@')) {
      const { data } = await supabase.rpc('resolve_username_to_email', {
        p_username: identifier,
      })
      email = data || 'no-such-user@invalid.inktopus.app'
    }

    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })

    if (authError) {
      setError(authError.message)
      setLoading(false)
    } else {
      navigate('/')
    }
  }

  return (
    <PageWrapper>
      <LeftPanel>
        <PanelContent>
          <PanelTitle>
            Inktopus <span>Admin</span>
          </PanelTitle>
          <PanelSub>Sign in to manage users, subscriptions, and usage.</PanelSub>
        </PanelContent>
      </LeftPanel>

      <RightPanel>
        <LogoWrapper>
          <InktopusLogo />
        </LogoWrapper>

        <FormCard>
          <FormTitle>Sign in</FormTitle>
          <FormSub>Admin access only</FormSub>

          <Form onSubmit={handleSubmit}>
            {error && <ErrorMsg>{error}</ErrorMsg>}

            <FieldWrapper>
              <Label htmlFor="identifier">Username or email</Label>
              <InputWrapper>
                <InputIcon>
                  <IconMail size="1em" />
                </InputIcon>
                <Input
                  id="identifier"
                  type="text"
                  placeholder="Username or email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  autoComplete="username"
                />
              </InputWrapper>
            </FieldWrapper>

            <FieldWrapper>
              <Label htmlFor="password">Password</Label>
              <InputWrapper>
                <InputIcon>
                  <IconLock size="1em" />
                </InputIcon>
                <Input
                  id="password"
                  type="password"
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </InputWrapper>
            </FieldWrapper>

            <SubmitButton type="submit" disabled={loading} loading={loading}>
              {loading ? (
                <>
                  <SpinIcon>
                    <IconLoader2 size="1em" />
                  </SpinIcon>
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </SubmitButton>
          </Form>
        </FormCard>
      </RightPanel>
    </PageWrapper>
  )
}
