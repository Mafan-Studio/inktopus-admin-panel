import styled from '@emotion/styled'
import { useEffect, useState, useCallback } from 'react'
import { keyframes } from '@emotion/react'
import { BiLoaderAlt, BiTrash, BiUserPlus } from 'react-icons/bi'
import { supabase } from '../lib/supabase'

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`

const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 32px;
  border: 1px solid #eee;
`

const Title = styled.h1`
  font-size: 1.4rem;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 4px;
`

const Sub = styled.p`
  font-size: 0.9rem;
  color: #888;
  margin-bottom: 28px;
`

const AddForm = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 28px;
`

const Input = styled.input`
  flex: 1;
  padding: 11px 14px;
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #1a1a2e;
  background: #fafafa;
  transition: all 0.2s;

  &:focus {
    border-color: #f28cb7;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(242, 140, 183, 0.1);
  }

  &::placeholder {
    color: #bbb;
  }
`

const AddButton = styled.button<{ loading?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  background: linear-gradient(135deg, #f28cb7, #e06fa0);
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
  border-radius: 10px;
  white-space: nowrap;
  cursor: ${({ loading }) => (loading ? 'not-allowed' : 'pointer')};
  opacity: ${({ loading }) => (loading ? 0.7 : 1)};
  box-shadow: 0 4px 16px rgba(242, 140, 183, 0.35);
  transition: all 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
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
  margin-bottom: 20px;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`

const Th = styled.th`
  text-align: left;
  padding: 10px 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  border-bottom: 2px solid #f0f0f0;
`

const Td = styled.td`
  padding: 14px 12px;
  font-size: 0.9rem;
  color: #444;
  border-bottom: 1px solid #f8f8f8;
`

const RemoveBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #dc2626;
  background: rgba(239, 68, 68, 0.06);
  border: 1px solid rgba(239, 68, 68, 0.15);
  border-radius: 8px;
  transition: all 0.15s;

  &:hover:not(:disabled) {
    background: rgba(239, 68, 68, 0.12);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const EmptyState = styled.p`
  text-align: center;
  color: #aaa;
  font-size: 0.9rem;
  padding: 32px 0;
`

interface Admin {
  id: string
  email: string
  username: string | null
  is_admin: boolean
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([])
  const [loadingList, setLoadingList] = useState(true)
  const [email, setEmail] = useState('')
  const [adding, setAdding] = useState(false)
  const [removingId, setRemovingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const loadAdmins = useCallback(async () => {
    setLoadingList(true)
    const { data, error } = await supabase.rpc('admin_list_admins')
    if (!error && data) setAdmins(data as Admin[])
    setLoadingList(false)
  }, [])

  useEffect(() => {
    loadAdmins()
  }, [loadAdmins])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setAdding(true)

    const { error: rpcError } = await supabase.rpc('admin_grant_admin', {
      p_email: email.trim(),
    })

    setAdding(false)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    setEmail('')
    loadAdmins()
  }

  const handleRemove = async (id: string) => {
    setError('')
    setRemovingId(id)

    const { error: rpcError } = await supabase.rpc('admin_revoke_admin', {
      p_user_id: id,
    })

    setRemovingId(null)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    loadAdmins()
  }

  return (
    <Card>
      <Title>Admins</Title>
      <Sub>Grant or remove admin access. Only existing accounts can be promoted.</Sub>

      {error && <ErrorMsg>{error}</ErrorMsg>}

      <AddForm onSubmit={handleAdd}>
        <Input
          type="email"
          placeholder="user@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <AddButton type="submit" disabled={adding} loading={adding}>
          {adding ? (
            <SpinIcon>
              <BiLoaderAlt />
            </SpinIcon>
          ) : (
            <BiUserPlus />
          )}
          Add admin
        </AddButton>
      </AddForm>

      {loadingList ? (
        <EmptyState>Loading...</EmptyState>
      ) : admins.length === 0 ? (
        <EmptyState>No admins found.</EmptyState>
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Email</Th>
              <Th>Username</Th>
              <Th></Th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id}>
                <Td>{admin.email}</Td>
                <Td>{admin.username ?? '—'}</Td>
                <Td>
                  <RemoveBtn
                    onClick={() => handleRemove(admin.id)}
                    disabled={removingId === admin.id}
                  >
                    <BiTrash /> Remove
                  </RemoveBtn>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Card>
  )
}
